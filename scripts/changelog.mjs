#!/usr/bin/env node
/**
 * Rebuilds CHANGELOG.md from the git history.
 *
 * The changelog exists because "what changed since I last looked?" is the
 * question every new person on a project asks first, and the honest answer —
 * `git log` — is unreadable to most of the people who need it. So this turns
 * the log into dated, grouped, plain-English entries and keeps doing it, on
 * every push, without anyone remembering to.
 *
 * Nothing above the AUTO marker is ever touched: that half is hand-written and
 * explains the file. Everything below it is generated, which is why the file
 * says not to edit there — an edit would survive exactly until the next push.
 *
 * Zero dependencies on purpose. It runs in a fresh clone, in CI, and inside a
 * generated project that has not had `npm install` run yet.
 *
 *   node scripts/changelog.mjs              rewrite the generated half
 *   node scripts/changelog.mjs --check      exit 1 if it is out of date (CI)
 *   node scripts/changelog.mjs --since REF  print only what landed after REF
 *   node scripts/changelog.mjs --root DIR   treat DIR as the repo, not ../
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * The repo this changelog belongs to.
 *
 * Normally the parent of `scripts/`, which is the project. A mobile project
 * puts this script inside `backend/` while the repo — and the CHANGELOG.md the
 * README links to — is one level up, so `--root` says so explicitly. Without it
 * the workflow would faithfully rewrite `backend/CHANGELOG.md` and leave the
 * real one untouched.
 */
const ROOT = (() => {
  const i = process.argv.indexOf("--root");
  const given = i === -1 ? null : (process.argv[i + 1] ?? null);
  return given ? resolve(given) : dirname(dirname(fileURLToPath(import.meta.url)));
})();
const FILE = join(ROOT, "CHANGELOG.md");

/**
 * The line the generator owns everything below.
 *
 * Matched loosely (the marker word only) so the sentence beside it can be
 * reworded without orphaning every entry underneath.
 */
const MARKER = "<!-- CHANGELOG:AUTO";

/** Commits that are only about the changelog, which would otherwise list themselves. */
const SELF = /^(docs|chore)\(changelog\)|^update changelog\b/i;

/**
 * Commit subject → the heading it lands under.
 *
 * Two passes, and the second one is what makes this usable on a real repo.
 * Conventional prefixes (`feat:`, `fix:`) are matched first; when there is no
 * prefix — which is most commits in most repos — the first word of the message
 * is read instead, so "add the export button" and "fixed the broken link"
 * still sort themselves. Anything unrecognised is a change, never dropped.
 */
const TYPES = [
  { heading: "Added", prefixes: ["feat", "feature", "add"], words: /^(add|adds|added|new|introduce|create|creates|implement)\b/i },
  { heading: "Fixed", prefixes: ["fix", "bug", "bugfix", "hotfix"], words: /^(fix|fixes|fixed|correct|resolve|repair|patch)\b/i },
  { heading: "Removed", prefixes: ["remove", "revert"], words: /^(remove|removes|removed|delete|deletes|drop|revert)\b/i },
  { heading: "Documentation", prefixes: ["docs", "doc"], words: /^(document|documents|documented)\b/i },
  { heading: "Maintenance", prefixes: ["chore", "ci", "build", "test", "tests", "style", "deps", "release", "bump"], words: /^(bump|upgrade|upgrades|upgraded|rename|renames|renamed|cleanup|clean|tidy)\b/i },
  { heading: "Changed", prefixes: ["refactor", "perf", "change", "update", "improve"], words: /.*/ },
];

const HEADING_ORDER = ["Added", "Changed", "Fixed", "Removed", "Documentation", "Maintenance"];

function git(args, fallback = null) {
  try {
    // stderr is piped, not inherited: every call here has a fallback, and a
    // repo with no `origin` would otherwise print git's complaint about it in
    // the middle of an otherwise clean run.
    return execFileSync("git", args, {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    }).trim();
  } catch {
    return fallback;
  }
}

/** `https://github.com/owner/repo`, or null when the remote is not GitHub. */
function repoUrl() {
  const remote = git(["remote", "get-url", "origin"], "");
  if (!remote) return null;
  const ssh = remote.match(/^git@github\.com:(.+?)(?:\.git)?$/);
  if (ssh) return `https://github.com/${ssh[1]}`;
  const https = remote.match(/^https:\/\/github\.com\/(.+?)(?:\.git)?$/);
  if (https) return `https://github.com/${https[1]}`;
  return null;
}

/**
 * The history, newest first, as {date, short, subject, heading}.
 *
 * Merge commits are skipped: a pull-request merge says "Merge pull request
 * #12", which is a fact about GitHub rather than about the product, and the
 * commits it brought in are already listed individually.
 */
function commits({ since = null, limit = 500 } = {}) {
  const range = since ? [`${since}..HEAD`] : [];
  const raw = git(
    ["log", ...range, "--no-merges", `--max-count=${limit}`, "--date=short", "--pretty=format:%h%x1f%ad%x1f%s%x1e"],
    ""
  );
  if (!raw) return [];
  return raw
    .split("\x1e")
    .map((r) => r.trim())
    .filter(Boolean)
    .map((row) => {
      const [short, date, subject] = row.split("\x1f");
      return { short, date, subject: (subject ?? "").trim() };
    })
    .filter((c) => c.subject && !SELF.test(c.subject))
    .map((c) => ({ ...c, ...classify(c.subject) }));
}

/** Splits `fix(auth): stop the loop` into a heading and "Stop the loop". */
function classify(subject) {
  const conventional = subject.match(/^([a-zA-Z]+)(\([^)]*\))?!?:\s*(.+)$/);
  if (conventional) {
    const [, type, scope, rest] = conventional;
    const match = TYPES.find((t) => t.prefixes.includes(type.toLowerCase()));
    if (match) {
      const where = scope ? `**${scope.slice(1, -1)}** — ` : "";
      return { heading: match.heading, text: where + sentence(rest) };
    }
  }
  const match = TYPES.find((t) => t.words.test(subject)) ?? TYPES[TYPES.length - 1];
  return { heading: match.heading, text: sentence(subject) };
}

function sentence(text) {
  const trimmed = text.trim().replace(/\s+/g, " ");
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

/** One `## date` block per day, each heading in a fixed order so days look alike. */
function render(entries, url) {
  if (!entries.length) return "_Nothing yet. The first entry appears after the first commit._";

  const days = new Map();
  for (const entry of entries) {
    if (!days.has(entry.date)) days.set(entry.date, new Map());
    const groups = days.get(entry.date);
    if (!groups.has(entry.heading)) groups.set(entry.heading, []);
    groups.get(entry.heading).push(entry);
  }

  const out = [];
  for (const [date, groups] of days) {
    out.push(`## ${date}`);
    for (const heading of HEADING_ORDER) {
      const rows = groups.get(heading);
      if (!rows?.length) continue;
      out.push(`### ${heading}`);
      out.push(
        rows
          .map((r) => `- ${r.text} ${url ? `([${r.short}](${url}/commit/${r.short}))` : `(${r.short})`}`)
          .join("\n")
      );
    }
  }
  return out.join("\n\n");
}

/** The hand-written half, used the first time the file is created. */
function preamble() {
  return `# Changelog

Everything that changed in this project, newest first — so anyone joining can
read down the page instead of asking someone.

**You do not write this file by hand.** It is built from the commit history and
refreshed automatically every time work lands on \`main\`. To update it, run:

\`\`\`bash
npm run changelog
\`\`\`

### How your work shows up here

Whatever you write after \`git commit -m\` becomes the entry. One readable
sentence is all it takes — "add the export button", not "wip". Start it with a
word from this table and it files itself under the right heading:

| Start the message with | It appears under | Example |
|---|---|---|
| \`add\` / \`feat:\` | **Added** | \`add the CSV export button\` |
| \`fix\` | **Fixed** | \`fix the broken sign-in link\` |
| \`remove\` | **Removed** | \`remove the old pricing page\` |
| \`docs:\` | **Documentation** | \`docs: explain the staging branch\` |
| \`chore:\` / \`bump\` | **Maintenance** | \`bump next to 16.3\` |
| anything else | **Changed** | \`make the header sticky on mobile\` |

Each entry links to the exact commit, so "when did this change and what else
came with it" is one click away.

If git ever reports a conflict in this file, it is not worth reading: take
either side, run \`npm run changelog\`, and the file rebuilds itself correctly
from the history.

`;
}

function main() {
  const argv = process.argv.slice(2);
  const flag = (name) => argv.includes(`--${name}`);
  const value = (name) => {
    const i = argv.indexOf(`--${name}`);
    return i === -1 ? null : argv[i + 1] ?? null;
  };

  if (!git(["rev-parse", "--git-dir"])) {
    console.error("Not a git repository — nothing to build a changelog from.");
    process.exit(flag("check") ? 0 : 1);
  }

  const url = repoUrl();

  // --since prints and exits: it answers "what landed while I was away", which
  // is a different question from "what does the file say", and it must not
  // rewrite anything. `newapp update` uses this after a pull.
  const since = value("since");
  if (since) {
    const recent = commits({ since });
    if (recent.length) console.log(render(recent, url));
    process.exit(0);
  }

  const generated = render(commits({ limit: Number(value("limit") ?? 500) }), url);
  const existing = existsSync(FILE) ? readFileSync(FILE, "utf8") : "";
  const head = existing.includes(MARKER)
    ? existing.slice(0, existing.indexOf(MARKER))
    : existing.trim()
      ? existing.trimEnd() + "\n\n"
      : preamble();

  const next =
    head.trimEnd() +
    "\n\n" +
    MARKER +
    " — everything below this line is generated from the commits. Edit the commit messages, not this. -->\n\n" +
    generated.trimEnd() +
    "\n";

  if (flag("stdout")) {
    process.stdout.write(next);
    return;
  }

  if (flag("check")) {
    if (existing !== next) {
      console.error("CHANGELOG.md is out of date. Run: npm run changelog");
      process.exit(1);
    }
    console.log("CHANGELOG.md is up to date.");
    return;
  }

  if (existing === next) {
    console.log("CHANGELOG.md already up to date.");
    return;
  }
  writeFileSync(FILE, next);
  console.log(`CHANGELOG.md updated (${commits({ limit: 500 }).length} commits).`);
}

main();

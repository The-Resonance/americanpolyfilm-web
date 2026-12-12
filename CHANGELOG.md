# americanpolyfilm-web — changelog

Everything that changed in this project, newest first — so anyone joining
can read down the page instead of asking someone.

**You do not write this file by hand.** It is built from the commit history and
refreshed automatically every time work lands on `main`. To rebuild it yourself
at any point:

```bash
npm run changelog
```

### How your work shows up here

Whatever you write after `git commit -m` becomes the entry. One readable
sentence is all it takes — "add the export button", not "wip". Start it with a
word from this table and it files itself under the right heading:

| Start the message with | It appears under | Example |
|---|---|---|
| `add` / `feat:` | **Added** | `add the CSV export button` |
| `fix` | **Fixed** | `fix the broken sign-in link` |
| `remove` | **Removed** | `remove the old pricing page` |
| `docs:` | **Documentation** | `docs: explain the staging branch` |
| `chore:` / `bump` | **Maintenance** | `bump next to 16.3` |
| anything else | **Changed** | `make the header sticky on mobile` |

Each entry links to the exact commit, so "when did this change, and what else
came with it" is one click away.

If git ever reports a conflict in this file, it is not worth reading: take
either side, run `npm run changelog`, and the file rebuilds itself correctly
from the history.

## Day one — 2026-12-12

What the setup tool built, before anyone touched it. This part is permanent:
the commits cannot tell you any of it.

- Created from the Resonance boilerplate with a public landing page.

<!-- CHANGELOG:AUTO — everything below this line is generated from the commits. Edit the commit messages, not this. -->

_The entries below are written by the changelog job, which runs on every push.
The first ones appear a minute after this project's first push finishes._

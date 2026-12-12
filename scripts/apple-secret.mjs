#!/usr/bin/env node
/**
 * Generates the Apple client secret for Sign in with Apple.
 *
 * Apple is the only provider whose "secret" is not something you are given. It
 * is a JWT you sign yourself with a downloaded key, and **it expires** — six
 * months at most. So this is a command rather than a value in a setup guide:
 * when sign-in stops working around month six, the fix is to run it again.
 *
 * Everything it needs comes from one place, the Apple Developer portal, and
 * docs/APPLE-SIGN-IN.md walks through getting each one.
 *
 *   npm run apple:secret
 *   npm run apple:secret -- --team-id ABCDE12345 --key-id XYZ9876543 \
 *                           --client-id com.acme.app.service --key ./AuthKey.p8
 *
 * Zero dependencies, deliberately: it has to run in a fresh clone before
 * anyone has installed anything.
 */
import { createPrivateKey, createSign } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

/** Apple's ceiling. Anything longer is rejected when the token is first used. */
const SIX_MONTHS_SECONDS = 15777000;

const ENV_NAME = "APPLE_CLIENT_SECRET";

const base64url = (input) => Buffer.from(input).toString("base64url");

function flag(name) {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? null : (process.argv[i + 1] ?? null);
}

/**
 * Apple names these four things differently in four places, so each prompt
 * says where to look rather than just what it is called.
 */
const FIELDS = [
  {
    key: "team-id",
    label: "Team ID",
    hint: "top right of developer.apple.com, or Membership details. 10 characters.",
    validate: (v) => (/^[A-Z0-9]{10}$/i.test(v) ? null : "Should be 10 letters and digits."),
  },
  {
    key: "key-id",
    label: "Key ID",
    hint: "Certificates, Identifiers & Profiles -> Keys -> the key you made. 10 characters.",
    validate: (v) => (/^[A-Z0-9]{10}$/i.test(v) ? null : "Should be 10 letters and digits."),
  },
  {
    key: "client-id",
    label: "Services ID",
    hint: "the identifier you made under Identifiers -> Services IDs, e.g. com.acme.app.service.",
    validate: (v) => (v.includes(".") ? null : "Should look like com.acme.app.service."),
  },
  {
    key: "key",
    label: "Path to the .p8 key file",
    hint: "the AuthKey file Apple let you download exactly once.",
    validate: (v) =>
      existsSync(v.replace(/^~/, process.env.HOME ?? "~")) ? null : "No file at that path.",
  },
];

async function collect() {
  const values = {};
  const missing = [];
  for (const field of FIELDS) {
    const given = flag(field.key);
    if (given) values[field.key] = given;
    else missing.push(field);
  }
  if (!missing.length) return values;

  if (!stdin.isTTY) {
    console.error(
      `\nMissing: ${missing.map((f) => `--${f.key}`).join(", ")}\n` +
        `Run it without arguments to be asked for them one at a time.\n`
    );
    process.exit(1);
  }

  console.log(
    "\nSign in with Apple needs four things from the Apple Developer portal.\n" +
      "docs/APPLE-SIGN-IN.md shows where each one is.\n"
  );
  const rl = createInterface({ input: stdin, output: stdout });
  try {
    for (const field of missing) {
      for (;;) {
        console.log(`\n  ${field.hint}`);
        const answer = (await rl.question(`  ${field.label}: `)).trim();
        const problem = field.validate(answer);
        if (!problem) {
          values[field.key] = answer;
          break;
        }
        console.log(`  ${problem}`);
      }
    }
  } finally {
    rl.close();
  }
  return values;
}

const values = await collect();
const keyPath = values.key.replace(/^~/, process.env.HOME ?? "~");

let privateKey;
try {
  privateKey = createPrivateKey(readFileSync(keyPath, "utf8"));
} catch (e) {
  console.error(
    `\nCould not read ${keyPath} as a private key.\n` +
      `Apple's file begins with a PEM header. If you renamed it, or opened it in\n` +
      `an editor that changed the line endings, download a fresh one.\n\n` +
      `  ${e.message}\n`
  );
  process.exit(1);
}

const now = Math.floor(Date.now() / 1000);
const expires = now + SIX_MONTHS_SECONDS;

const signingInput =
  base64url(JSON.stringify({ alg: "ES256", kid: values["key-id"] })) +
  "." +
  base64url(
    JSON.stringify({
      iss: values["team-id"],
      iat: now,
      exp: expires,
      aud: "https://appleid.apple.com",
      sub: values["client-id"],
    })
  );

// ieee-p1363, not the DER default. A JWS signature is the raw r||s pair; Node
// signs to DER unless told otherwise, and Apple rejects that with an error
// about an invalid client — which sends people back to re-check their Team ID.
const signature = createSign("SHA256")
  .update(signingInput)
  .sign({ key: privateKey, dsaEncoding: "ieee-p1363" });

const token = `${signingInput}.${base64url(signature)}`;
const lapses = new Date(expires * 1000).toDateString();

console.log(
  "\n" +
    [ENV_NAME, JSON.stringify(token)].join("=") +
    "\n\n" +
    "Copy that line into .env.local, .env.staging and .env.prod, and add it to\n" +
    "Vercel for every environment.\n\n" +
    `It stops working on ${lapses}. Run this again before then — sign-in fails\n` +
    'with "invalid_client" the moment it lapses, which reads like a configuration\n' +
    "mistake rather than an expiry.\n"
);

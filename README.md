# Americanpolyfilm Web

A website with a public landing page.

## Where everything lives

|  |  |
|---|---|
| **What changed lately** | [CHANGELOG.md](./CHANGELOG.md) — updates itself on every push |

## Run it on your Mac

```bash
npm run dev
```

Then open <http://localhost:3000>. Leave it running — the page reloads itself as you edit. `Ctrl+C` in the terminal stops it.

**Starting from a fresh copy of the code?** Do this once first:

```bash
npm install
npm run dev
```

The env files are not in GitHub (see [Settings and passwords](#settings-and-passwords)). On another Mac, get them from whoever set up the project and put them in this folder first.

## Already done for you

- Everything the project needs is installed.

## What's left to do

1. **Put it online** — see [Putting it online](#putting-it-online).

## Putting it online

Nothing is hosted yet. Once:

```bash
npm i -g vercel
vercel login
vercel        # answer the questions
vercel --prod
```

This project has no settings to carry over — after that, every push to `main` deploys on its own.

## Changing something

Open this folder in **Claude Code** and describe what you want in plain English:

```
"Change the headline on the home page to …"
"Make this page look better on a phone"
```

It already knows this project's layout and rules — they are written down in [CLAUDE.md](./CLAUDE.md), which it reads automatically. You do not have to explain the setup each time.

When you like the result, commit and push it to GitHub.

## Keeping up with what changed

**[CHANGELOG.md](./CHANGELOG.md)** lists every change to this project, newest first, with the date and a link to the exact edit. Read it top-down to catch up on anything you missed.

Nobody maintains it by hand. It is built from the commit messages and rebuilt automatically every time work reaches GitHub, so it cannot fall behind. Your part is one line: write a commit message a person could read.

```bash
git commit -m "add the CSV export button"
```

That becomes the entry. `CHANGELOG.md` explains the few words that sort entries into **Added**, **Fixed** and **Changed** — and `npm run changelog` rebuilds the file on your machine if you want to see it before pushing.

## Reference

### Pages

`/` is the public landing page. It works for visitors who are not signed in.

### Where the code is

```
app/page.tsx    the landing page
components/ui/  buttons, forms, dialogs — the building blocks
```

### Every command

| Command | What it does |
|---|---|
| `npm run dev` | **Start the site on your machine.** This is the one you want. |
| `npm run dev:local` | The same command as `npm run dev`. |
| `npm run build` | Build the site the way Vercel does. Good for catching errors early. |
| `npm run start` | Serve a finished build locally. |
| `npm run lint` | Check the code for mistakes. |
| `npm run changelog` | Rebuild [CHANGELOG.md](./CHANGELOG.md) from the commit history. Runs by itself on every push — this is for seeing it early. |

import { NextRequest, NextResponse } from "next/server";
import { get, list, put } from "@vercel/blob";

/*
 * Review comments for the wireframes, one private JSON file per page in the
 * project's Blob store. Small and low traffic: read, change, write back.
 */

export type Comment = {
  hint?: string;
  id: string;
  path: string;
  anchor: string;
  ax: number;
  ay: number;
  px: number;
  py: number;
  vw: number;
  name: string;
  text: string;
  at: string;
  resolved?: boolean;
  replies?: { name: string; text: string; at: string }[];
};

const key = (path: string) => `comments/${(path.replace(/^\/+|\/+$/g, "") || "home").replace(/[^a-z0-9/-]/gi, "-")}.json`;

async function read(path: string): Promise<Comment[]> {
  const res = await get(key(path), { access: "private", useCache: false });
  if (!res || res.statusCode !== 200) return [];
  try {
    return JSON.parse(await new Response(res.stream).text()) as Comment[];
  } catch {
    return [];
  }
}

async function write(path: string, list: Comment[]) {
  await put(key(path), JSON.stringify(list), { access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json" });
}

const BATCH_TOKEN = "a2e5d854d5ba1a2f2130eb85";
const BATCH: Record<string, string> = {
  "4e509cb2-c2f9-4781-bc57-8d31319c937a": "Done in v113.",
  "e85af274-f373-41d4-8809-21c470821533": "Done in v113.",
  "d9c0c989-0f23-43eb-8911-280d90b5f339": "Done in v113.",
  "f76cfeff-5a1d-4a2d-be87-cccc73071581": "Done in v113 (with \"closer\").",
  "0675d9b1-91e4-4823-87da-d63668b4aeb5": "Done in v113.",
  "446045a5-9cf8-4c5e-b904-959815e4e10d": "Done in v114.",
  "930e9364-0dd5-457e-b58b-461f42584b65": "Done in v113.",
  "a14925a1-c98f-4454-bd36-13bd2db668b0": "Done in v113.",
  "9261d322-6f48-49ae-856c-810d1e6b3797": "Done in v113: welds, bonds and laminates now cycle.",
  "a4e70252-003f-473f-8acd-bfdd7e709a7f": "Done in v113.",
  "9fa1512d-1bdf-49fb-afcc-30fcb860e75a": "Done in v113, word for word.",
  "0bd3aaef-122f-4097-98d0-06b61e7baaee": "Done in v113.",
  "f883ebaa-eefc-4f60-a2f6-2d0cf6c47390": "Done in v113.",
  "38b5bddd-81a8-4047-89d2-2768e808ad84": "Done in v113.",
  "74dccf22-adff-49db-b31a-369087f289a9": "Done in v113.",
  "9ae19613-33cd-40a7-b8ba-e840e7ad5e6b": "Done in v113: step numbers removed here and on Home.",
  "1d1dfa14-ff18-4a6c-b78e-71668f875ccf": "Answering in Slack so we can talk it through.",
  "cccb5769-d51c-4e32-8fda-adf3251c3e63": "Answering in Slack so we can talk it through.",
  "2d91275d-7785-49d0-9795-0c67615cf3d4": "Answering in Slack so we can talk it through.",
  "c1a735b3-79a9-4abf-b119-5a76960ab45e": "Answering in Slack so we can talk it through."
};

const clean = (s: unknown, max: number) => String(s ?? "").slice(0, max).trim();

export async function GET(req: NextRequest) {
  // One time pass (Dec 18): close the comments addressed in v113 and v114, each with a reply. Removed in the next version.
  if (req.nextUrl.searchParams.get("batch") === BATCH_TOKEN) {
    const { blobs } = await list({ prefix: "comments/" });
    let closed = 0;
    for (const b of blobs) {
      const name = b.pathname.replace(/^comments\//, "").replace(/\.json$/, "");
      const path = name === "home" ? "/" : `/${name}`;
      const all = await read(path);
      let changed = false;
      for (const c of all) {
        const reply = BATCH[c.id];
        if (reply && !c.resolved) {
          c.replies = [...(c.replies ?? []), { name: "Israel", text: reply, at: new Date().toISOString() }];
          c.resolved = true; changed = true; closed++;
        }
      }
      if (changed) await write(path, all);
    }
    return NextResponse.json({ closed }, { headers: { "Cache-Control": "no-store" } });
  }
  // ?open=1 lists every open comment on every page, so a review pass can check the whole site at once
  if (req.nextUrl.searchParams.get("open")) {
    const { blobs } = await list({ prefix: "comments/" });
    const pages = await Promise.all(blobs.map(async (b) => {
      const name = b.pathname.replace(/^comments\//, "").replace(/\.json$/, "");
      return read(name === "home" ? "/" : `/${name}`);
    }));
    const open = pages.flat().filter((c) => !c.resolved).map(({ id, path, name, text, at, hint, replies }) => ({ id, path, name, text, at, hint, replies }));
    return NextResponse.json({ files: blobs.length, open }, { headers: { "Cache-Control": "no-store" } });
  }
  const path = req.nextUrl.searchParams.get("path") ?? "/";
  return NextResponse.json(await read(path), { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: NextRequest) {
  const b = await req.json();
  const path = clean(b.path, 200) || "/";
  const text = clean(b.text, 2000);
  if (!text) return NextResponse.json({ error: "Empty comment" }, { status: 400 });
  const list = await read(path);
  if (b.replyTo) {
    const c = list.find((x) => x.id === b.replyTo);
    if (!c) return NextResponse.json({ error: "Not found" }, { status: 404 });
    c.replies = [...(c.replies ?? []), { name: clean(b.name, 60) || "Guest", text, at: new Date().toISOString() }];
  } else {
    list.push({
      id: crypto.randomUUID(),
      path,
      anchor: clean(b.anchor, 600),
      hint: clean(b.hint, 120),
      ax: Number(b.ax) || 0,
      ay: Number(b.ay) || 0,
      px: Number(b.px) || 0,
      py: Number(b.py) || 0,
      vw: Number(b.vw) || 0,
      name: clean(b.name, 60) || "Guest",
      text,
      at: new Date().toISOString(),
    });
  }
  await write(path, list);
  return NextResponse.json(list);
}

export async function PATCH(req: NextRequest) {
  const b = await req.json();
  const path = clean(b.path, 200) || "/";
  const list = await read(path);
  const c = list.find((x) => x.id === b.id);
  if (!c) return NextResponse.json({ error: "Not found" }, { status: 404 });
  c.resolved = Boolean(b.resolved);
  await write(path, list);
  return NextResponse.json(list);
}

export async function DELETE(req: NextRequest) {
  const b = await req.json();
  const path = clean(b.path, 200) || "/";
  const list = (await read(path)).filter((x) => x.id !== b.id);
  await write(path, list);
  return NextResponse.json(list);
}

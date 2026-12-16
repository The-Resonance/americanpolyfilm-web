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

const BATCH_TOKEN = "e8149face59f12b9110517ba";
const BATCH: Record<string, string> = {
  "7aa0c8ab-b23f-4445-b858-4a3accb13f49": "Done in v97: titles only for now.",
  "b4518ef5-93ba-44ae-a1f7-463b10f2894e": "Done in v97, and everywhere else it appears.",
  "84dd7fb0-fbe0-4e09-8597-8f828f6ef820": "Done in v97, site wide.",
  "11068f98-59b7-4ff9-8a90-aa5381e946fd": "Done in v97, site wide.",
  "f8517a93-a83a-4907-af17-16ddb5cb2649": "Done in v97, here and on Minimum order.",
  "d9a006f0-150c-46c8-bf18-92fbc9939878": "Done in v97, site wide.",
  "4b04e1a9-4d23-4df6-8a5e-4a420c72d2b0": "Done in v97, word for word.",
  "3026ca8b-1c78-4346-ac19-1f02bab8b2ae": "Done in v97, here and on Films: \"Cast film runs up to 36 inches.\" Please confirm the number with the client.",
  "e10e6f97-f90e-43dc-8d49-1faa459ec3cf": "Done in v97.",
  "487a8980-04e3-4f3d-a34a-4c8e0753e2e2": "Done in v97: removed and saved for later.",
  "9ff1ec07-a98a-4f1b-9130-121dd95e4991": "Done in v97.",
  "6d6c2c9f-fdb0-4660-a2f1-c38ab9122803": "Done in v97.",
  "a3621c8e-4a42-47c9-a5a3-ddca95018d2f": "Done in v97, on the card and on the Argotec page.",
  "6cbc637e-eefa-42de-97a4-8b0ed908ad8e": "Done in v97.",
  "218370a3-afed-442d-a51e-423e9fbfa4e3": "Done in v97.",
  "54f16cec-50e6-4d8a-9914-7ec3f41ceff4": "Done in v97: it now breaks only between \"U.S. made TPU film\" and \"for defense programs.\" at every screen size.",
  "6cde6945-b867-480b-9c61-2b04ef95674f": "Done in v97.",
  "2dcee8a4-29ce-46a4-9b00-4d4b8bf20d52": "Done in v97.",
  "633420bb-cc7a-4046-80f9-17afc3491ae6": "Done in v97 (with \"your final price\").",
  "66a56c23-57c5-4e3e-b879-bc0fc951c6e6": "Done in v95: Compare now lives under Resources."
};

const clean = (s: unknown, max: number) => String(s ?? "").slice(0, max).trim();

export async function GET(req: NextRequest) {
  // One time pass (Dec 16): close the comments addressed in v95 to v97, each with a reply. Removed in the next version.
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

import { NextRequest, NextResponse } from "next/server";
import { get, list, put } from "@vercel/blob";
import { REVIEW } from "@/lib/review";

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

const clean = (s: unknown, max: number) => String(s ?? "").slice(0, max).trim();

export async function GET(req: NextRequest) {
  if (!REVIEW) return new NextResponse(null, { status: 404 });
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
  if (!REVIEW) return new NextResponse(null, { status: 404 });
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
  if (!REVIEW) return new NextResponse(null, { status: 404 });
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
  if (!REVIEW) return new NextResponse(null, { status: 404 });
  const b = await req.json();
  const path = clean(b.path, 200) || "/";
  const list = (await read(path)).filter((x) => x.id !== b.id);
  await write(path, list);
  return NextResponse.json(list);
}

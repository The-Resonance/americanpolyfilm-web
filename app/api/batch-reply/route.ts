import { NextRequest, NextResponse } from "next/server";
import { get, list, put } from "@vercel/blob";
import { REVIEW } from "@/lib/review";
import replies from "./replies.json";

// One time: replies to the Dec 23 client comments. Removed right after it runs.
type C = { id: string; resolved?: boolean; replies?: { name: string; text: string; at: string }[] };
export async function GET(req: NextRequest) {
  if (!REVIEW || req.nextUrl.searchParams.get("t") !== "89e13aadaba6fdcb51c31650") return new NextResponse(null, { status: 404 });
  const map = replies as Record<string, string>;
  const { blobs } = await list({ prefix: "comments/" });
  let added = 0;
  for (const b of blobs) {
    const res = await get(b.pathname, { access: "private", useCache: false });
    if (!res || res.statusCode !== 200) continue;
    const items = JSON.parse(await new Response(res.stream).text()) as C[];
    let changed = false;
    for (const c of items) {
      const t = map[c.id];
      if (!t || c.resolved) continue;
      if ((c.replies ?? []).some((r) => r.text === t)) continue;
      c.replies = [...(c.replies ?? []), { name: "Israel", text: t, at: new Date().toISOString() }];
      added++; changed = true;
    }
    if (changed) await put(b.pathname, JSON.stringify(items), { access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json" });
  }
  return NextResponse.json({ added, of: Object.keys(map).length });
}

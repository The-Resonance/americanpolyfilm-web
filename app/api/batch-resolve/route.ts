import { NextRequest, NextResponse } from "next/server";
import { get, list, put } from "@vercel/blob";
import { REVIEW } from "@/lib/review";
import ids from "./ids.json";

// One time: resolves the client comments that are already applied (Dec 28). Removed right after it runs.
type C = { id: string; resolved?: boolean };
export async function GET(req: NextRequest) {
  if (!REVIEW || req.nextUrl.searchParams.get("t") !== "110ebac1cfb4b7c46831e62e") return new NextResponse(null, { status: 404 });
  const set = new Set(ids as string[]);
  const { blobs } = await list({ prefix: "comments/" });
  let done = 0;
  for (const b of blobs) {
    const res = await get(b.pathname, { access: "private", useCache: false });
    if (!res || res.statusCode !== 200) continue;
    const items = JSON.parse(await new Response(res.stream).text()) as C[];
    let changed = false;
    for (const c of items) if (set.has(c.id) && !c.resolved) { c.resolved = true; done++; changed = true; }
    if (changed) await put(b.pathname, JSON.stringify(items), { access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json" });
  }
  return NextResponse.json({ resolved: done, of: set.size });
}

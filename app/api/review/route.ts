import { NextRequest, NextResponse } from "next/server";
import { get, put } from "@vercel/blob";
import { PAGES } from "@/lib/wireframe-pages";

/*
 * Page review status for the client (Dec 20): one small private JSON in the Blob
 * store, shared by everyone who reviews. { "/pricing": { at: ISO date } }.
 * Read only when the review page opens, so it costs almost nothing.
 */

export type ReviewStatus = Record<string, { at: string }>;

const KEY = "review/status.json";
const PATHS = new Set(PAGES.map((p) => p.path));

async function read(): Promise<ReviewStatus> {
  const res = await get(KEY, { access: "private", useCache: false });
  if (!res || res.statusCode !== 200) return {};
  try {
    return JSON.parse(await new Response(res.stream).text()) as ReviewStatus;
  } catch {
    return {};
  }
}

const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function GET() {
  try {
    return json(await read());
  } catch {
    return json({ error: "Could not load the review status." }, 500);
  }
}

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as { path?: unknown; reviewed?: unknown } | null;
  const path = typeof body?.path === "string" ? body.path : "";
  if (!PATHS.has(path) || typeof body?.reviewed !== "boolean") return json({ error: "Unknown page." }, 400);
  try {
    const status = await read();
    if (body.reviewed) status[path] = { at: new Date().toISOString() };
    else delete status[path];
    await put(KEY, JSON.stringify(status), { access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json" });
    return json(status);
  } catch {
    return json({ error: "Could not save. Try again." }, 500);
  }
}

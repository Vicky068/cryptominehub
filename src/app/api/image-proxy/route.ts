import { spawnSync } from "child_process";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_HOSTS = new Set([
  "apextomining.com",
  "www.apextomining.com",
  "assets-www.bitmain.com.cn",
  "images.unsplash.com",
]);

const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

const IMAGE_CACHE_HEADERS = {
  "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
} as const;

function isAllowedUrl(raw: string): URL | null {
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (!ALLOWED_HOSTS.has(url.hostname)) return null;
    return url;
  } catch {
    return null;
  }
}

async function fetchWithHeaders(url: URL): Promise<Response | null> {
  try {
    const response = await fetch(url.toString(), {
      headers: {
        "User-Agent": BROWSER_UA,
        Referer: `${url.origin}/`,
        Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
      },
      redirect: "follow",
      cache: "force-cache",
    });
    if (response.ok) return response;
  } catch {
    // fall through to curl
  }
  return null;
}

function contentTypeForPath(pathname: string): string {
  const lower = pathname.toLowerCase();
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".gif")) return "image/gif";
  return "image/jpeg";
}

function bufferToArrayBuffer(buffer: Buffer): ArrayBuffer {
  const bytes = new Uint8Array(buffer.length);
  bytes.set(buffer);
  return bytes.buffer;
}

function fetchWithCurl(url: URL): { body: ArrayBuffer; contentType: string } | null {
  const result = spawnSync(
    process.platform === "win32" ? "curl.exe" : "curl",
    [
      "-fsSL",
      "--max-time",
      "25",
      "-A",
      BROWSER_UA,
      "-e",
      `${url.origin}/`,
      "-H",
      "Accept: image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
      url.toString(),
    ],
    { encoding: "buffer", maxBuffer: 12 * 1024 * 1024 },
  );

  if (result.status !== 0 || !result.stdout?.length) return null;

  const body = result.stdout as Buffer;
  return {
    body: bufferToArrayBuffer(body),
    contentType: contentTypeForPath(url.pathname),
  };
}

function imageResponse(body: ArrayBuffer, contentType: string): NextResponse {
  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      ...IMAGE_CACHE_HEADERS,
    },
  });
}

export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("url");
  if (!raw) {
    return NextResponse.json({ error: "Missing url" }, { status: 400 });
  }

  const target = isAllowedUrl(raw);
  if (!target) {
    return NextResponse.json({ error: "Host not allowed" }, { status: 400 });
  }

  const upstream = await fetchWithHeaders(target);
  if (upstream) {
    const contentType = upstream.headers.get("content-type") ?? "image/jpeg";
    return imageResponse(await upstream.arrayBuffer(), contentType);
  }

  const viaCurl = fetchWithCurl(target);
  if (viaCurl) {
    return imageResponse(viaCurl.body, viaCurl.contentType);
  }

  return NextResponse.json({ error: "Failed to fetch image" }, { status: 502 });
}

import { NextResponse } from "next/server";
function abs(baseUrl: string, p?: string | null) {
  if (!p) return null;
  if (p.startsWith("http://") || p.startsWith("https://")) return p;
  return `${baseUrl.replace(/\/$/, "")}${p.startsWith("/") ? "" : "/"}${p}`;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get("locale") ?? "ar";

  const baseUrl = process.env.FRAPPE_BASE_URL; // مثال: https://admin.pcfyemen.org
  const authToken = process.env.FRAPPE_AUTH_TOKEN;

  if (!baseUrl || !authToken) {
    return NextResponse.json(
      { error: "Missing FRAPPE_BASE_URL or FRAPPE_AUTH_TOKEN" },
      { status: 500 }
    );
  }

  const res = await fetch(
    `${baseUrl}/api/method/simsaar_site.api.get_home_hero?locale=${encodeURIComponent(
      locale
    )}`,
    {
      headers: { Authorization: authToken },
      next: { revalidate: 60 },
    }
  );

  const json = await res.json().catch(() => null);
  const data =
    json?.message?.message ??
    json?.message ??
    json?.data ??
    json ??
    null;

  if (data?.media) {
    data.media.background_image = abs(baseUrl, data.media.background_image);
    data.media.background_video = abs(baseUrl, data.media.background_video);
    data.media.background_poster = abs(baseUrl, data.media.background_poster);
    data.media.media_video_url = abs(baseUrl, data.media.media_video_url);
    data.media.media_video_poster = abs(baseUrl, data.media.media_video_poster);
  }

  return NextResponse.json(
    { message: data },
    {
      status: res.status,
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    }
  );
}

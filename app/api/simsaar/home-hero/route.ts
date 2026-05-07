import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function abs(baseUrl: string, p?: string | null) {
  if (!p) return null;
  if (p.startsWith("http://") || p.startsWith("https://")) return p;
  return `${baseUrl.replace(/\/$/, "")}${p.startsWith("/") ? "" : "/"}${p}`;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const locale = searchParams.get("locale") ?? "ar";

    const baseUrl = process.env.FRAPPE_BASE_URL;
    const authToken = process.env.FRAPPE_AUTH_TOKEN;

    // التحقق من وجود المتغيرات
    if (!baseUrl || !authToken) {
      console.error("[home-hero] Missing environment variables:", {
        hasBaseUrl: !!baseUrl,
        hasAuthToken: !!authToken,
      });
      return NextResponse.json(
        { 
          error: "Server configuration error: Missing FRAPPE_BASE_URL or FRAPPE_AUTH_TOKEN",
          details: {
            hasBaseUrl: !!baseUrl,
            hasAuthToken: !!authToken,
          }
        },
        { status: 500 }
      );
    }

    const apiUrl = `${baseUrl}/api/method/simsaar_site.api.get_home_hero?locale=${encodeURIComponent(locale)}`;
    console.log("[home-hero] Fetching from:", apiUrl);

    // محاولة الاتصال بـ Frappe
    let res: Response;
    try {
      res = await fetch(apiUrl, {
        headers: { 
          Authorization: authToken,
          Accept: "application/json",
        },
        next: { revalidate: 60 },
      });
    } catch (fetchError) {
      console.error("[home-hero] Fetch failed:", fetchError);
      return NextResponse.json(
        { 
          error: "Failed to connect to Frappe server",
          details: fetchError instanceof Error ? fetchError.message : String(fetchError),
        },
        { status: 500 }
      );
    }

    // التحقق من نجاح الطلب
    if (!res.ok) {
      const errorText = await res.text().catch(() => "");
      console.error(`[home-hero] Frappe returned ${res.status}:`, errorText);
      return NextResponse.json(
        { 
          error: `Frappe server error: ${res.status} ${res.statusText}`,
          details: errorText,
        },
        { status: res.status }
      );
    }

    // محاولة قراءة JSON
    const json = await res.json().catch((e) => {
      console.error("[home-hero] Failed to parse JSON:", e);
      return null;
    });

    if (!json) {
      return NextResponse.json(
        { error: "Invalid JSON response from Frappe" },
        { status: 500 }
      );
    }

    const data =
      json?.message?.message ??
      json?.message ??
      json?.data ??
      json ??
      null;

    if (!data) {
      console.warn("[home-hero] No data in response:", json);
    }

    // تحويل المسارات النسبية إلى مطلقة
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
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (error) {
    console.error("[home-hero] Unexpected error:", error);
    return NextResponse.json(
      { 
        error: "Internal server error",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

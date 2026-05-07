import { NextResponse } from "next/server";
import { getNavbar } from "../../../../src/lib/server/get-navbar";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const locale = (searchParams.get("locale") === "en" ? "en" : "ar") as
    | "ar"
    | "en";

  try {
    const items = await getNavbar(locale);
    return NextResponse.json(
      { ok: true, data: items },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e?.message || "Failed to load navbar" },
      { status: 500 }
    );
  }
}

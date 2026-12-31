import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const siteUrl = process.env.AUTH_SITE_URL;

  if (!siteUrl) {
    return NextResponse.json(
      { error: "Authentication is temporarily unavailable." },
      { status: 503 },
    );
  }

  if (code) {
    try {
      const supabase = await createClient();

      const { error } = await supabase.auth.exchangeCodeForSession(code);

      if (!error) {
        const response = NextResponse.redirect(
          new URL("/auth/session", siteUrl),
        );

        response.headers.set("Cache-Control", "private, no-store");

        return response;
      }
    } catch {
      // Handle unsuccessful confirmation below.
    }
  }

  const response = NextResponse.redirect(
    new URL("/check-email?flow=failed", siteUrl),
  );

  response.headers.set("Cache-Control", "private, no-store");

  return response;
}

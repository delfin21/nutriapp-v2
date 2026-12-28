import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const siteUrl = process.env.AUTH_SITE_URL;

  if (!siteUrl) {
    return NextResponse.json(
      { error: "Password recovery is temporarily unavailable." },
      { status: 503 },
    );
  }

  if (code) {
    try {
      const supabase = await createClient();

      const { data, error } = await supabase.auth.exchangeCodeForSession(code);

      if (!error && data.session) {
        const response = NextResponse.redirect(
          new URL("/reset-password", siteUrl),
        );

        response.headers.set("Cache-Control", "private, no-store");

        return response;
      }
    } catch {
      // Unsuccessful recovery is handled below.
    }
  }

  const response = NextResponse.redirect(
    new URL("/forgot-password?error=recovery", siteUrl),
  );

  response.headers.set("Cache-Control", "private, no-store");

  return response;
}

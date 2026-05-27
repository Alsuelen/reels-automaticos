import { NextRequest, NextResponse } from "next/server";

export function GET(request: NextRequest) {
  const appId = process.env.META_APP_ID;
  const redirectUri = process.env.META_REDIRECT_URI;
  const scopes =
    process.env.META_OAUTH_SCOPES ??
    "instagram_business_basic,instagram_business_content_publish";
  const clientId = request.nextUrl.searchParams.get("client_id");

  if (!appId || !redirectUri) {
    return NextResponse.json(
      { error: "Configure META_APP_ID e META_REDIRECT_URI no .env.local." },
      { status: 500 },
    );
  }

  const url = new URL("https://www.instagram.com/oauth/authorize");
  url.searchParams.set("client_id", appId);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("scope", scopes);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("state", clientId ? `client:${clientId}` : crypto.randomUUID());
  url.searchParams.set("enable_fb_login", "0");
  url.searchParams.set("force_authentication", "1");

  return NextResponse.redirect(url);
}

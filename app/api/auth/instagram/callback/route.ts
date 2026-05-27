import { NextRequest, NextResponse } from "next/server";
import { createServiceSupabaseClient } from "@/lib/supabase";
import { encryptToken } from "@/lib/token-crypto";

type MetaTokenResponse = {
  access_token?: string;
  user_id?: number;
  permissions?: string;
  token_type?: string;
  expires_in?: number;
  error?: {
    message?: string;
    type?: string;
    code?: number;
  };
};

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const clientId = state?.startsWith("client:") ? state.replace("client:", "") : null;

  if (!code) {
    return NextResponse.redirect(new URL("/?instagram=cancelado", request.url));
  }

  const appId = process.env.META_APP_ID;
  const appSecret = process.env.META_APP_SECRET;
  const redirectUri = process.env.META_REDIRECT_URI;

  if (!appId || !appSecret || !redirectUri) {
    return NextResponse.json(
      { error: "Configure META_APP_ID, META_APP_SECRET e META_REDIRECT_URI." },
      { status: 500 },
    );
  }

  const form = new URLSearchParams();
  form.set("client_id", appId);
  form.set("client_secret", appSecret);
  form.set("grant_type", "authorization_code");
  form.set("redirect_uri", redirectUri);
  form.set("code", code);

  const response = await fetch("https://graph.facebook.com/v19.0/oauth/access_token", {
    body: form,
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    method: "POST",
  });

  const data = (await response.json()) as MetaTokenResponse;

  if (!response.ok || !data.access_token) {
    return NextResponse.json(
      { error: data.error?.message ?? "Nao foi possivel conectar o Instagram." },
      { status: 400 },
    );
  }

  const longLivedToken = await exchangeForLongLivedToken(data.access_token, appSecret);
  const encryptedToken = encryptToken(longLivedToken.access_token);

  if (clientId) {
    const supabase = createServiceSupabaseClient();
    const expiresAt = longLivedToken.expires_in
      ? new Date(Date.now() + longLivedToken.expires_in * 1000).toISOString()
      : null;

    const { error } = await supabase.from("instagram_accounts").insert({
      client_id: clientId,
      instagram_user_id: data.user_id ? String(data.user_id) : null,
      access_token_encrypted: encryptedToken,
      token_expires_at: expiresAt,
      status: "connected",
    });

    if (error) {
      return NextResponse.json(
        { error: `Token recebido, mas nao foi salvo: ${error.message}` },
        { status: 500 },
      );
    }
  }

  return NextResponse.redirect(new URL("/?instagram=conectado", request.url));
}

async function exchangeForLongLivedToken(accessToken: string, appSecret: string) {
  const url = new URL("https://graph.instagram.com/access_token");
  url.searchParams.set("grant_type", "ig_exchange_token");
  url.searchParams.set("client_secret", appSecret);
  url.searchParams.set("access_token", accessToken);

  const response = await fetch(url);
  const data = (await response.json()) as MetaTokenResponse;

  if (!response.ok || !data.access_token) {
    return { access_token: accessToken, expires_in: undefined };
  }

  return {
    access_token: data.access_token,
    expires_in: data.expires_in,
  };
}

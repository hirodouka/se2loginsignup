import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { buildRedirect, getUserProfile, parseRole, type Role } from "@/lib/auth-utils";

const INVALID_LOGIN = { error: "Invalid login credentials" };

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidMobile(value: string) {
  return /^\d{10}$/.test(value);
}

function isValidPassword(value: string) {
  return value.length >= 6;
}

export async function POST(request: NextRequest) {
  const grantType = request.nextUrl.searchParams.get("grant_type");
  if (grantType !== "password") {
    return NextResponse.json(
      { error: "Unsupported grant_type" },
      { status: 400 }
    );
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json(INVALID_LOGIN, { status: 401 });
  }

  const rawIdentifier = String(
    body.username ?? body.email ?? body.mobile ?? body.identifier ?? ""
  ).trim();
  const identifier = rawIdentifier.toLowerCase();
  const normalizedMobile = rawIdentifier.replace(/\D/g, "");
  const password = String(body.password ?? "");
  const role = parseRole(body.role) ?? undefined;

  const identifierIsEmail = isValidEmail(identifier);
  const identifierIsMobile = isValidMobile(normalizedMobile);
  if (!identifier || !password || (!identifierIsEmail && !identifierIsMobile)) {
    return NextResponse.json(
      {
        error: "invalid_request",
        message: "Invalid login data"
      },
      { status: 400 }
    );
  }

  if (!isValidPassword(password)) {
    return NextResponse.json(
      {
        error: "invalid_request",
        message: "Weak password"
      },
      { status: 400 }
    );
  }

  const { supabase, error } = createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase not configured", message: error },
      { status: 500 }
    );
  }

  const credentials = identifierIsEmail
    ? { email: identifier, password }
    : { phone: `+63${normalizedMobile}`, password };

  const { data, error: signInError } = await supabase.auth.signInWithPassword(
    credentials as Parameters<typeof supabase.auth.signInWithPassword>[0]
  );

  if (signInError || !data.session || !data.user) {
    return NextResponse.json(INVALID_LOGIN, { status: 401 });
  }

  const { profile } = getUserProfile(data.user);

  if (role && profile.role !== role) {
    return NextResponse.json(
      { error: "Invalid role for account" },
      { status: 403 }
    );
  }

  const redirect = buildRedirect(profile.role, profile.status, true);

  return NextResponse.json({
    access_token: data.session.access_token,
    refresh_token: data.session.refresh_token,
    token_type: data.session.token_type ?? "Bearer",
    expires_in: data.session.expires_in ?? 3600,
    redirect_to: redirect.redirectTo,
    reason: redirect.reason,
    user: {
      id: profile.id,
      role: profile.role,
      status: profile.status
    }
  });
}

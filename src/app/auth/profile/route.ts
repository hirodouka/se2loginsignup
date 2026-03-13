import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { buildRedirect, getUserProfile } from "@/lib/auth-utils";

function extractBearerToken(request: NextRequest) {
  const header = request.headers.get("authorization") ?? "";
  const [scheme, token] = header.split(" ");
  if (scheme?.toLowerCase() !== "bearer") return null;
  return token ?? null;
}

export async function GET(request: NextRequest) {
  try {
    const token = extractBearerToken(request);
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { supabase, error } = createSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Supabase not configured", message: error },
        { status: 500 }
      );
    }

    const { data, error: userError } = await supabase.auth.getUser(token);
    if (userError || !data.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const requiredRole = request.headers.get("x-required-role");
    const { profile, hasProfile } = getUserProfile(data.user);

    if (requiredRole && profile.role !== requiredRole.toUpperCase()) {
      return NextResponse.json({ error: "Access Denied" }, { status: 403 });
    }

    const redirect = buildRedirect(profile.role, profile.status, hasProfile);

    if (!hasProfile) {
      return NextResponse.json(
        {
          error: "Profile not found",
          role: profile.role,
          status: profile.status,
          redirect_to: redirect.redirectTo,
          reason: redirect.reason
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      profile,
      redirect_to: redirect.redirectTo,
      reason: redirect.reason
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

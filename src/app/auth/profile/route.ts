import { NextRequest, NextResponse } from "next/server";
import { buildRedirect, getProfile, validateAccessToken } from "@/lib/auth-store";

function extractBearerToken(request: NextRequest) {
  const header = request.headers.get("authorization") ?? "";
  const [scheme, token] = header.split(" ");
  if (scheme?.toLowerCase() !== "bearer") return null;
  return token ?? null;
}

export async function GET(request: NextRequest) {
  try {
    const token = extractBearerToken(request);
    const user = validateAccessToken(token);

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const requiredRole = request.headers.get("x-required-role");
    if (requiredRole && user.role !== requiredRole.toUpperCase()) {
      return NextResponse.json(
        { error: "Access Denied" },
        { status: 403 }
      );
    }

    const profile = getProfile(user);
    const redirect = buildRedirect(user, Boolean(profile));

    if (!profile) {
      return NextResponse.json(
        {
          error: "Profile not found",
          role: user.role,
          status: user.status,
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

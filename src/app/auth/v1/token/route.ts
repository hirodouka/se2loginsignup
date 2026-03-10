import { NextRequest, NextResponse } from "next/server";
import { authenticateUser, issueTokens, Role } from "@/lib/auth-store";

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

function parseRole(value?: string | null): Role | undefined {
  if (!value) return undefined;
  const upper = value.toUpperCase();
  if (upper === "CUSTOMER" || upper === "DRIVER" || upper === "OPERATOR") {
    return upper as Role;
  }
  return undefined;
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
  const role = parseRole(body.role);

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

  const authIdentifier = identifierIsEmail ? identifier : normalizedMobile;
  const user = authenticateUser({ identifier: authIdentifier, password, role });
  if (!user) {
    return NextResponse.json(INVALID_LOGIN, { status: 401 });
  }

  const { accessToken, refreshToken } = issueTokens(user);

  return NextResponse.json({
    access_token: accessToken,
    refresh_token: refreshToken,
    token_type: "Bearer",
    expires_in: 3600,
    user: {
      id: user.id,
      role: user.role,
      status: user.status
    }
  });
}

import { NextRequest, NextResponse } from "next/server";
import {
  invalidateAccessToken,
  invalidateTokensByUser,
  setDriverOffline,
  validateAccessToken
} from "@/lib/auth-store";

function extractBearerToken(request: NextRequest) {
  const header = request.headers.get("authorization") ?? "";
  const [scheme, token] = header.split(" ");
  if (scheme?.toLowerCase() !== "bearer") return null;
  return token ?? null;
}

export async function POST(request: NextRequest) {
  try {
    const token = extractBearerToken(request);
    const user = validateAccessToken(token);

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    invalidateAccessToken(token);
    invalidateTokensByUser(user.id);
    setDriverOffline(user);

    return NextResponse.json({
      success: true,
      message: "Logged out"
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

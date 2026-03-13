import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdminClient, createSupabaseServerClient } from "@/lib/supabase/server";

function extractBearerToken(request: NextRequest) {
  const header = request.headers.get("authorization") ?? "";
  const [scheme, token] = header.split(" ");
  if (scheme?.toLowerCase() !== "bearer") return null;
  return token ?? null;
}

export async function POST(request: NextRequest) {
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

    const adminClient = createSupabaseAdminClient();
    if (adminClient.supabase) {
      // Revoke refresh tokens for this session if service role key is available.
      await adminClient.supabase.auth.admin.signOut(token);
    }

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

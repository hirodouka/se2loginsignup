import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { parseRole, type Role } from "@/lib/auth-utils";

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.length !== 10) return null;
  return `+63${digits}`;
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: "invalid_request", message: "Invalid signup data" },
      { status: 400 }
    );
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  const phoneRaw = String(body.phone ?? "").trim();
  const password = String(body.password ?? "");
  const role = (parseRole(body.role) ?? "CUSTOMER") as Role;
  const fullName = String(body.full_name ?? "").trim();
  const birthDate = String(body.birth_date ?? "").trim();

  if (!password || password.length < 6) {
    return NextResponse.json(
      { error: "invalid_request", message: "Weak password" },
      { status: 400 }
    );
  }

  const normalizedPhone = phoneRaw ? normalizePhone(phoneRaw) : null;
  const useEmail = email && isValidEmail(email);

  if (!useEmail && !normalizedPhone) {
    return NextResponse.json(
      { error: "invalid_request", message: "Email or phone is required" },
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

  const status =
    role === "DRIVER" || role === "OPERATOR" ? "PENDING_APPROVAL" : "ACTIVE";

  const { data, error: signUpError } = await supabase.auth.signUp({
    ...(useEmail ? { email } : { phone: normalizedPhone as string }),
    password,
    options: {
      data: {
        role,
        status,
        has_profile: false,
        driver_status: role === "DRIVER" ? "OFFLINE" : undefined,
        full_name: fullName || undefined,
        birth_date: birthDate || undefined,
        phone: normalizedPhone ?? undefined,
        email: useEmail ? email : undefined
      }
    }
  });

  if (signUpError || !data.user) {
    return NextResponse.json(
      { error: "signup_failed", message: signUpError?.message ?? "Signup failed" },
      { status: 400 }
    );
  }

  return NextResponse.json({
    user_id: data.user.id,
    email: data.user.email ?? null,
    phone: data.user.phone ?? normalizedPhone ?? null,
    role,
    status
  });
}

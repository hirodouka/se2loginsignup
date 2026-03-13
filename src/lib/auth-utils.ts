import type { User } from "@supabase/supabase-js";

export type Role = "CUSTOMER" | "DRIVER" | "OPERATOR";
export type AccountStatus = "ACTIVE" | "PENDING_APPROVAL" | "SUSPENDED";
export type DriverStatus = "ONLINE" | "OFFLINE";

export type AuthProfile = {
  id: string;
  role: Role;
  status: AccountStatus;
  driverStatus: DriverStatus | null;
  name: string;
};

type UserMetadata = {
  role?: string;
  status?: string;
  driver_status?: string;
  has_profile?: boolean;
  full_name?: string;
  name?: string;
  phone?: string;
};

function normalizeEnum<T extends string>(value: string | undefined, allowed: readonly T[]) {
  if (!value) return null;
  const upper = value.toUpperCase();
  return (allowed as readonly string[]).includes(upper) ? (upper as T) : null;
}

export function parseRole(value?: string | null): Role | null {
  return normalizeEnum(value ?? undefined, ["CUSTOMER", "DRIVER", "OPERATOR"]);
}

function parseStatus(value?: string | null): AccountStatus | null {
  return normalizeEnum(value ?? undefined, ["ACTIVE", "PENDING_APPROVAL", "SUSPENDED"]);
}

function parseDriverStatus(value?: string | null): DriverStatus | null {
  return normalizeEnum(value ?? undefined, ["ONLINE", "OFFLINE"]);
}

export function getUserMetadata(user: User) {
  return (user.user_metadata ?? {}) as UserMetadata;
}

export function getUserProfile(user: User) {
  const metadata = getUserMetadata(user);
  const role = parseRole(metadata.role) ?? "CUSTOMER";
  const status = parseStatus(metadata.status) ?? "ACTIVE";
  const driverStatus = parseDriverStatus(metadata.driver_status);
  const hasProfile = metadata.has_profile ?? false;
  const name =
    metadata.full_name ??
    metadata.name ??
    user.email ??
    user.phone ??
    metadata.phone ??
    "User";

  const profile: AuthProfile = {
    id: user.id,
    role,
    status,
    driverStatus: driverStatus ?? null,
    name
  };

  return { profile, hasProfile };
}

export function buildRedirect(role: Role, status: AccountStatus, hasProfile: boolean) {
  if (!hasProfile) {
    return {
      redirectTo: "COMPLETE_PROFILE",
      reason: "PROFILE_MISSING"
    };
  }

  if (role === "DRIVER" && status === "PENDING_APPROVAL") {
    return {
      redirectTo: "WAITING_VERIFICATION",
      reason: "DRIVER_PENDING_APPROVAL"
    };
  }

  if (role === "CUSTOMER") {
    return {
      redirectTo: "CUSTOMER_DASHBOARD",
      reason: "CUSTOMER_ACTIVE"
    };
  }

  if (role === "OPERATOR") {
    return {
      redirectTo: "OPERATOR_DASHBOARD",
      reason: "OPERATOR_ACTIVE"
    };
  }

  if (role === "DRIVER") {
    return {
      redirectTo: "DRIVER_DASHBOARD",
      reason: "DRIVER_ACTIVE"
    };
  }

  return {
    redirectTo: "DEFAULT_DASHBOARD",
    reason: "DEFAULT"
  };
}

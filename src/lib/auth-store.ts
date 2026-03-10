import { randomUUID } from "crypto";

export type Role = "CUSTOMER" | "DRIVER" | "OPERATOR";
export type AccountStatus = "ACTIVE" | "PENDING_APPROVAL" | "SUSPENDED";
export type DriverStatus = "ONLINE" | "OFFLINE";

export type UserRecord = {
  id: string;
  role: Role;
  status: AccountStatus;
  email?: string;
  mobile?: string;
  password: string;
  hasProfile: boolean;
  driverStatus?: DriverStatus;
};

type TokenRecord = {
  userId: string;
  issuedAt: number;
};

const users = new Map<string, UserRecord>([
  [
    "user_customer_1",
    {
      id: "user_customer_1",
      role: "CUSTOMER",
      status: "ACTIVE",
      email: "customer@example.com",
      mobile: "9123456789",
      password: "password123",
      hasProfile: true
    }
  ],
  [
    "user_driver_pending",
    {
      id: "user_driver_pending",
      role: "DRIVER",
      status: "PENDING_APPROVAL",
      mobile: "9120000000",
      password: "driver123",
      hasProfile: true,
      driverStatus: "OFFLINE"
    }
  ],
  [
    "user_driver_no_profile",
    {
      id: "user_driver_no_profile",
      role: "DRIVER",
      status: "ACTIVE",
      mobile: "9121111111",
      password: "driveractive",
      hasProfile: false,
      driverStatus: "OFFLINE"
    }
  ],
  [
    "user_operator_1",
    {
      id: "user_operator_1",
      role: "OPERATOR",
      status: "ACTIVE",
      mobile: "9122222222",
      password: "operator123",
      hasProfile: true
    }
  ]
]);

const accessTokens = new Map<string, TokenRecord>();
const refreshTokens = new Map<string, TokenRecord>();

export type AuthResult = {
  user: UserRecord;
  accessToken: string;
  refreshToken: string;
};

function normalizeIdentifier(value?: string) {
  return value?.trim().toLowerCase() ?? "";
}

export function authenticateUser(input: {
  identifier: string;
  password: string;
  role?: Role;
}): UserRecord | null {
  const identifier = normalizeIdentifier(input.identifier);
  const password = input.password;

  for (const user of users.values()) {
    const matchesIdentifier =
      normalizeIdentifier(user.email) === identifier || user.mobile === identifier;
    const matchesRole = input.role ? user.role === input.role : true;
    if (matchesIdentifier && matchesRole && user.password === password) {
      return user;
    }
  }

  return null;
}

export function issueTokens(user: UserRecord): AuthResult {
  const accessToken = randomUUID();
  const refreshToken = randomUUID();
  const now = Date.now();

  accessTokens.set(accessToken, { userId: user.id, issuedAt: now });
  refreshTokens.set(refreshToken, { userId: user.id, issuedAt: now });

  if (user.role === "DRIVER") {
    user.driverStatus = "ONLINE";
    users.set(user.id, user);
  }

  return { user, accessToken, refreshToken };
}

export function validateAccessToken(token: string | null): UserRecord | null {
  if (!token) return null;
  const record = accessTokens.get(token);
  if (!record) return null;
  return users.get(record.userId) ?? null;
}

export function invalidateTokensByUser(userId: string) {
  for (const [token, record] of accessTokens.entries()) {
    if (record.userId === userId) {
      accessTokens.delete(token);
    }
  }
  for (const [token, record] of refreshTokens.entries()) {
    if (record.userId === userId) {
      refreshTokens.delete(token);
    }
  }
}

export function invalidateAccessToken(token: string | null) {
  if (token) accessTokens.delete(token);
}

export function getProfile(user: UserRecord) {
  if (!user.hasProfile) return null;
  return {
    id: user.id,
    role: user.role,
    status: user.status,
    driverStatus: user.driverStatus ?? null,
    name:
      user.role === "CUSTOMER"
        ? "Juan Customer"
        : user.role === "DRIVER"
          ? "Darla Driver"
          : "Oscar Operator"
  };
}

export function buildRedirect(user: UserRecord, hasProfile: boolean) {
  if (user.role === "DRIVER" && user.status === "PENDING_APPROVAL") {
    return {
      redirectTo: "WAITING_VERIFICATION",
      reason: "DRIVER_PENDING_APPROVAL"
    };
  }

  if (!hasProfile) {
    return {
      redirectTo: "COMPLETE_PROFILE",
      reason: "PROFILE_MISSING"
    };
  }

  if (user.role === "CUSTOMER") {
    return {
      redirectTo: "CUSTOMER_DASHBOARD",
      reason: "CUSTOMER_ACTIVE"
    };
  }

  if (user.role === "OPERATOR") {
    return {
      redirectTo: "OPERATOR_DASHBOARD",
      reason: "OPERATOR_ACTIVE"
    };
  }

  if (user.role === "DRIVER") {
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

export function setDriverOffline(user: UserRecord) {
  if (user.role === "DRIVER") {
    user.driverStatus = "OFFLINE";
    users.set(user.id, user);
  }
}

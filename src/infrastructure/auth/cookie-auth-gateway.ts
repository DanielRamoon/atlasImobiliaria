import { cookies } from "next/headers";
import { IAuthGateway, IClock, IIdGenerator } from "@/domain/services/ports";

export const ADMIN_COOKIE = "atlas_admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "atlas2026";

export class CookieAuthGateway implements IAuthGateway {
  async isAuthenticated(): Promise<boolean> {
    const store = await cookies();
    return store.get(ADMIN_COOKIE)?.value === "1";
  }

  verifyPassword(password: string): boolean {
    return password === ADMIN_PASSWORD;
  }
}

export class CryptoIdGenerator implements IIdGenerator {
  generate(): string {
    return crypto.randomUUID();
  }
}

export class SystemClock implements IClock {
  nowIso(): string {
    return new Date().toISOString();
  }
}

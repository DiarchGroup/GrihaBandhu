import { cookies } from "next/headers";
import crypto from "node:crypto";
import { getDb } from "./db";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  project_id: string;
};

// Hash password using scrypt
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

// Verify password against stored scrypt hash
export function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split(":");
  if (parts.length !== 2) return false;
  const [salt, hash] = parts;
  const computedHash = crypto.scryptSync(password, salt, 64).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(computedHash, "hex"));
}

// Create user session and persist in database
export function createSession(userId: string): string {
  const token = crypto.randomUUID();
  const db = getDb();
  
  // Set session duration to 7 days
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);
  
  db.prepare(`
    INSERT INTO sessions (id, user_id, expires_at)
    VALUES (?, ?, ?)
  `).run(token, userId, expiresAt.toISOString());
  
  return token;
}

// Revoke session from database
export function deleteSession(token: string): void {
  getDb().prepare("DELETE FROM sessions WHERE id = ?").run(token);
}

// Retrieve currently authenticated user by reading Next.js request cookies
export async function getAuthenticatedUser(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get("session_token")?.value;
    if (!sessionToken) return null;

    const db = getDb();
    const now = new Date().toISOString();
    
    const session = db.prepare(`
      SELECT user_id FROM sessions
      WHERE id = ? AND expires_at > ?
    `).get(sessionToken, now) as { user_id: string } | undefined;

    if (!session) return null;

    const user = db.prepare(`
      SELECT id, name, email, phone, project_id FROM users
      WHERE id = ?
    `).get(session.user_id) as SessionUser | undefined;

    return user || null;
  } catch (error: any) {
    const msg = error instanceof Error ? error.message : String(error);
    
    // In Vitest tests, cookies() throws a request scope error because no request is active.
    // Return null to simulate an unauthenticated session during test runs.
    if (msg.includes("outside a request scope") || msg.includes("AsyncLocalStorage")) {
      return null;
    }
    
    // Bubble up Next.js dynamic routing/prerendering signals so they are caught by Next.js build compiler
    if (msg.includes("prerender") || error.digest === "HANGING_PROMISE_REJECTION" || error.name === "DynamicServerError") {
      throw error;
    }
    
    console.error("Error fetching authenticated user:", error);
    return null;
  }
}

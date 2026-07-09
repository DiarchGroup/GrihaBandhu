import { cookies } from "next/headers";
import { getDb } from "@/lib/server/db";
import { hashPassword, createSession } from "@/lib/server/auth";
import { cloneDemoProject } from "@/lib/server/repositories";
import { ok, handleApiError } from "@/lib/server/http";
import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";

export async function POST(req: Request) {
  try {
    const { name, email, password, phone } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Name, email and password are required" }, { status: 400 });
    }

    const db = getDb();
    const existing = db.prepare("SELECT 1 FROM users WHERE email = ?").get(email);
    if (existing) {
      return NextResponse.json({ error: "Email is already registered" }, { status: 400 });
    }

    // Generate random project ID
    const projectId = `GRB-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    
    // Clone all data from the default project GRB-2026-0412
    cloneDemoProject(projectId, name);

    const userId = `usr-${randomUUID()}`;
    const passwordHash = hashPassword(password);
    const now = new Date().toISOString();

    db.prepare(`
      INSERT INTO users (id, name, email, password_hash, phone, project_id, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(userId, name, email, passwordHash, phone || null, projectId, now);

    const token = createSession(userId);

    const cookieStore = await cookies();
    cookieStore.set("session_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7 // 7 days
    });

    return ok({
      user: {
        id: userId,
        name,
        email,
        phone: phone || null,
        project_id: projectId
      }
    });
  } catch (error) {
    return handleApiError(error);
  }
}

import { getAuthenticatedUser } from "@/lib/server/auth";
import { ok, handleApiError } from "@/lib/server/http";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return ok(user);
  } catch (error) {
    return handleApiError(error);
  }
}

import { cookies } from "next/headers";
import { deleteSession } from "@/lib/server/auth";
import { ok, handleApiError } from "@/lib/server/http";

export async function POST() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("session_token")?.value;
    if (token) {
      deleteSession(token);
    }
    cookieStore.delete("session_token");
    return ok({ success: true });
  } catch (error) {
    return handleApiError(error);
  }
}

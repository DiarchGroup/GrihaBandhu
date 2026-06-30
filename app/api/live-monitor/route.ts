import { ok, handleApiError } from "@/lib/server/http";
import { getLiveMonitor } from "@/lib/server/repositories";

export function GET() {
  try {
    return ok(getLiveMonitor());
  } catch (error) {
    return handleApiError(error);
  }
}

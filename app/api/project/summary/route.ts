import { ok, handleApiError } from "@/lib/server/http";
import { getProjectSummary } from "@/lib/server/repositories";

export function GET() {
  try {
    return ok(getProjectSummary());
  } catch (error) {
    return handleApiError(error);
  }
}

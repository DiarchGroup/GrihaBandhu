import { ok, handleApiError } from "@/lib/server/http";
import { getDesigns } from "@/lib/server/repositories";

export function GET() {
  try {
    return ok(getDesigns());
  } catch (error) {
    return handleApiError(error);
  }
}

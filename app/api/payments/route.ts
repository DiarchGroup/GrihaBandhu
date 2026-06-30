import { ok, handleApiError } from "@/lib/server/http";
import { getPayments } from "@/lib/server/repositories";

export function GET() {
  try {
    return ok(getPayments());
  } catch (error) {
    return handleApiError(error);
  }
}

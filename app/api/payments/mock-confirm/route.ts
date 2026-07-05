import { ok, handleApiError } from "@/lib/server/http";
import { confirmMockPayment, DEFAULT_PROJECT_ID } from "@/lib/server/repositories";
import { paymentConfirmSchema } from "@/lib/server/validation";
import { getAuthenticatedUser } from "@/lib/server/auth";

export async function POST(request: Request) {
  try {
    const user = await getAuthenticatedUser();
    const projectId = user?.project_id || DEFAULT_PROJECT_ID;
    const input = paymentConfirmSchema.parse(await request.json());
    return ok(confirmMockPayment(projectId, input));
  } catch (error) {
    return handleApiError(error);
  }
}

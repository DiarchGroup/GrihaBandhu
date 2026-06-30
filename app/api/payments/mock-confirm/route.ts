import { ok, handleApiError } from "@/lib/server/http";
import { confirmMockPayment } from "@/lib/server/repositories";
import { paymentConfirmSchema } from "@/lib/server/validation";

export async function POST(request: Request) {
  try {
    const input = paymentConfirmSchema.parse(await request.json());
    return ok(confirmMockPayment(input));
  } catch (error) {
    return handleApiError(error);
  }
}

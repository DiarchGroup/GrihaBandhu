import { boqPatchSchema } from "@/lib/server/validation";
import { ok, handleApiError } from "@/lib/server/http";
import { getBoq, updateBoqLineQuantity } from "@/lib/server/repositories";

export function GET() {
  try {
    return ok(getBoq());
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const input = boqPatchSchema.parse(await request.json());
    return ok(updateBoqLineQuantity(input.id, input.quantity));
  } catch (error) {
    return handleApiError(error);
  }
}

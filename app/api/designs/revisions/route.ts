import { requireUser } from "@/lib/server/auth";
import { ok, handleApiError } from "@/lib/server/http";
import { resolveProjectId } from "@/lib/server/project-context";
import { createDesignRevision } from "@/lib/server/repositories";
import { designRevisionSchema } from "@/lib/server/validation";

export async function POST(request: Request) {
  try {
    const session = await requireUser();
    const projectId = await resolveProjectId(session.organizationId);
    const input = designRevisionSchema.parse(await request.json());
    return ok(await createDesignRevision(projectId, input), { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}

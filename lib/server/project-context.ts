import { ForbiddenError } from "./auth";
import { prisma } from "./prisma";

// All API routes now resolve projectId from the session via resolveProjectId()
// below. This constant remains only for Server Components that don't yet read
// the session (app/(portal)/dashboard/page.tsx, lib/live-telemetry.ts) — delete
// it once those are migrated too.
export const DEFAULT_PROJECT_ID = "GRB-2026-0412";

export async function resolveProjectId(organizationId: string | undefined) {
  if (!organizationId) {
    throw new ForbiddenError("Your account is not associated with an organization");
  }

  const project = await prisma.projects.findFirst({
    where: { organization_id: organizationId },
    select: { id: true },
  });

  if (!project) {
    throw new Error("Project not found for organization");
  }

  return project.id;
}

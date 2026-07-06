import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { withAuth } from "@workos-inc/authkit-nextjs";

import { prisma } from "@/lib/server/prisma";
import { DEFAULT_PROJECT_ID } from "@/lib/server/project-context";
import {
  confirmMockPayment,
  createDesignRevision,
  createPaymentIntent,
  getBoq,
  getDesigns,
  getProjectSummary,
  updateBoqLineQuantity,
} from "@/lib/server/repositories";
import { boqPatchSchema, contactSchema } from "@/lib/server/validation";

vi.mock("@workos-inc/authkit-nextjs", () => ({ withAuth: vi.fn() }));

const mockedWithAuth = vi.mocked(withAuth);
const TEST_ORGANIZATION_ID = "org_01KWMVQ4H1WXDWM1VHKF938QM7";

beforeEach(() => {
  mockedWithAuth.mockReset();
  mockedWithAuth.mockResolvedValue({
    user: { id: "user_test" },
    sessionId: "session_test",
    accessToken: "token_test",
    organizationId: TEST_ORGANIZATION_ID,
  } as Awaited<ReturnType<typeof withAuth>>);
});

beforeAll(async () => {
  await prisma.receipts.deleteMany({});
  await prisma.payment_intents.deleteMany({});
  await prisma.design_revisions.deleteMany({});
  await prisma.payment_milestones.updateMany({ where: { id: "pay-slab" }, data: { status: "Due" } });
  await prisma.boq_lines.updateMany({ where: { id: "boq-opc-53" }, data: { quantity: 120 } });
});

describe("server repositories", () => {
  it("initializes the demo database and calculates BOQ totals", async () => {
    const summary = await getProjectSummary(DEFAULT_PROJECT_ID);
    const boq = await getBoq(DEFAULT_PROJECT_ID);

    expect(summary.project.id).toBe("GRB-2026-0412");
    expect(boq.lines.length).toBeGreaterThan(0);
    expect(boq.totals.grandTotal).toBe(boq.totals.subtotal + boq.totals.gst);
  });

  it("persists BOQ quantity updates", async () => {
    await updateBoqLineQuantity(DEFAULT_PROJECT_ID, "boq-opc-53", 11);

    expect((await getBoq(DEFAULT_PROJECT_ID)).lines.find((line) => line.id === "boq-opc-53")?.quantity).toBe(11);
  });

  it("creates and confirms a mock payment receipt", async () => {
    const intent = await createPaymentIntent(DEFAULT_PROJECT_ID, { method: "upi" });
    const confirmed = await confirmMockPayment(DEFAULT_PROJECT_ID, { paymentIntentId: intent.id });

    expect(confirmed.intent.status).toBe("Paid");
    expect(confirmed.receipt).toMatchObject({ amountInr: intent.amountInr });
  });

  it("decrements free design revisions", async () => {
    const before = (await getDesigns(DEFAULT_PROJECT_ID)).revisions.remaining;

    await createDesignRevision(DEFAULT_PROJECT_ID, { drawingType: "2D floor plan", details: "Move master bedroom wall by 2ft" });

    expect((await getDesigns(DEFAULT_PROJECT_ID)).revisions.remaining).toBe(before - 1);
  });
});

describe("server validation", () => {
  it("rejects invalid BOQ and contact payloads", () => {
    expect(() => boqPatchSchema.parse({ id: "boq-opc-53", quantity: -1 })).toThrow();
    expect(() => contactSchema.parse({ name: "", phone: "1", helpType: "" })).toThrow();
  });
});

describe("api routes", () => {
  it("filters materials by category", async () => {
    const { GET } = await import("@/app/api/materials/route");
    const response = await GET(new Request("http://localhost/api/materials?category=cement"));
    const payload = await response.json();

    expect(payload.materials.every((material: { category: string }) => material.category === "cement")).toBe(true);
  });

  it("updates BOQ quantities through the route", async () => {
    const { PATCH } = await import("@/app/api/boq/route");
    const response = await PATCH(
      new Request("http://localhost/api/boq", {
        method: "PATCH",
        body: JSON.stringify({ id: "boq-opc-53", quantity: 9 }),
      }),
    );
    const payload = await response.json();

    expect(payload.lines.find((line: { id: string }) => line.id === "boq-opc-53")?.quantity).toBe(9);
  });

  it("returns a clear AI error when OpenAI is not configured", async () => {
    delete process.env.OPENAI_API_KEY;
    const { POST } = await import("@/app/api/ai-planner/chat/route");
    const response = await POST(
      new Request("http://localhost/api/ai-planner/chat", {
        method: "POST",
        body: JSON.stringify({ message: "Suggest room sizes" }),
      }),
    );
    const payload = await response.json();

    expect(response.status).toBe(400);
    expect(payload.error).toContain("OPENAI_API_KEY");
  });
});

const PROTECTED_ROUTES = [
  { name: "GET /api/boq", method: "GET", path: "/api/boq", loader: () => import("@/app/api/boq/route") },
  { name: "PATCH /api/boq", method: "PATCH", path: "/api/boq", loader: () => import("@/app/api/boq/route") },
  { name: "GET /api/designs", method: "GET", path: "/api/designs", loader: () => import("@/app/api/designs/route") },
  {
    name: "POST /api/designs/revisions",
    method: "POST",
    path: "/api/designs/revisions",
    loader: () => import("@/app/api/designs/revisions/route"),
  },
  { name: "GET /api/payments", method: "GET", path: "/api/payments", loader: () => import("@/app/api/payments/route") },
  {
    name: "POST /api/payments/intents",
    method: "POST",
    path: "/api/payments/intents",
    loader: () => import("@/app/api/payments/intents/route"),
  },
  {
    name: "POST /api/payments/mock-confirm",
    method: "POST",
    path: "/api/payments/mock-confirm",
    loader: () => import("@/app/api/payments/mock-confirm/route"),
  },
  {
    name: "GET /api/live-monitor",
    method: "GET",
    path: "/api/live-monitor",
    loader: () => import("@/app/api/live-monitor/route"),
  },
  { name: "GET /api/materials", method: "GET", path: "/api/materials", loader: () => import("@/app/api/materials/route") },
  {
    name: "GET /api/project/summary",
    method: "GET",
    path: "/api/project/summary",
    loader: () => import("@/app/api/project/summary/route"),
  },
  {
    name: "POST /api/ai-planner/chat",
    method: "POST",
    path: "/api/ai-planner/chat",
    loader: () => import("@/app/api/ai-planner/chat/route"),
  },
  {
    name: "POST /api/ai-planner/generate",
    method: "POST",
    path: "/api/ai-planner/generate",
    loader: () => import("@/app/api/ai-planner/generate/route"),
  },
] as const;

describe("authorization", () => {
  it.each(PROTECTED_ROUTES)("returns 401 for $name when no session is present", async ({ method, path, loader }) => {
    mockedWithAuth.mockResolvedValueOnce({ user: null } as Awaited<ReturnType<typeof withAuth>>);

    const routeModule = (await loader()) as Record<string, (request: Request) => Promise<Response>>;
    const response = await routeModule[method](new Request(`http://localhost${path}`, { method }));

    expect(response.status).toBe(401);
  });
});

const PROJECT_SCOPED_ROUTES = PROTECTED_ROUTES.filter((route) => route.path !== "/api/materials");

describe("multi-tenancy", () => {
  it.each(PROJECT_SCOPED_ROUTES)("returns 403 for $name when the session has no organization", async ({ method, path, loader }) => {
    mockedWithAuth.mockResolvedValueOnce({
      user: { id: "user_test" },
      sessionId: "session_test",
      accessToken: "token_test",
    } as Awaited<ReturnType<typeof withAuth>>);

    const routeModule = (await loader()) as Record<string, (request: Request) => Promise<Response>>;
    const response = await routeModule[method](new Request(`http://localhost${path}`, { method }));

    expect(response.status).toBe(403);
  });

  it.each(PROJECT_SCOPED_ROUTES)("returns 404 for $name when the organization has no project", async ({ method, path, loader }) => {
    mockedWithAuth.mockResolvedValueOnce({
      user: { id: "user_test" },
      sessionId: "session_test",
      accessToken: "token_test",
      organizationId: "org_unknown_no_project",
    } as Awaited<ReturnType<typeof withAuth>>);

    const routeModule = (await loader()) as Record<string, (request: Request) => Promise<Response>>;
    const response = await routeModule[method](new Request(`http://localhost${path}`, { method }));

    expect(response.status).toBe(404);
  });
});

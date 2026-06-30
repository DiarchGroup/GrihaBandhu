import { mkdtempSync } from "node:fs";
import os from "node:os";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { boqPatchSchema, contactSchema } from "@/lib/server/validation";

describe("server repositories", () => {
  it("initializes the demo database and calculates BOQ totals", async () => {
    process.env.DATABASE_PATH = path.join(mkdtempSync(path.join(os.tmpdir(), "grb-test-")), "test.sqlite");
    const { getBoq, getProjectSummary } = await import("@/lib/server/repositories");

    const summary = getProjectSummary();
    const boq = getBoq();

    expect(summary.project.id).toBe("GRB-2026-0412");
    expect(boq.lines.length).toBeGreaterThan(0);
    expect(boq.totals.grandTotal).toBe(boq.totals.subtotal + boq.totals.gst);
  });

  it("persists BOQ quantity updates", async () => {
    const { getBoq, updateBoqLineQuantity } = await import("@/lib/server/repositories");

    updateBoqLineQuantity("boq-opc-53", 11);

    expect(getBoq().lines.find((line) => line.id === "boq-opc-53")?.quantity).toBe(11);
  });

  it("creates and confirms a mock payment receipt", async () => {
    const { createPaymentIntent, confirmMockPayment } = await import("@/lib/server/repositories");

    const intent = createPaymentIntent({ method: "upi" });
    const confirmed = confirmMockPayment({ paymentIntentId: intent.id });

    expect(confirmed.intent.status).toBe("Paid");
    expect(confirmed.receipt).toMatchObject({ amountInr: intent.amountInr });
  });

  it("decrements free design revisions", async () => {
    const { createDesignRevision, getDesigns } = await import("@/lib/server/repositories");
    const before = getDesigns().revisions.remaining;

    createDesignRevision({ drawingType: "2D floor plan", details: "Move master bedroom wall by 2ft" });

    expect(getDesigns().revisions.remaining).toBe(before - 1);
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

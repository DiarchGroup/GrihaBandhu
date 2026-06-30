import { describe, expect, it } from "vitest";

import { useBoqStore } from "@/features/boq-estimator/lib/boq-store";

describe("useBoqStore", () => {
  it("updates a BOQ line quantity", () => {
    useBoqStore.getState().updateQuantity("opc-53", 10);

    expect(useBoqStore.getState().lines.find((line) => line.id === "opc-53")?.quantity).toBe(10);
  });
});

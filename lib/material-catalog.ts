import { cacheLife, cacheTag } from "next/cache";

import { DEFAULT_PROJECT_ID, getMaterials } from "@/lib/server/repositories";

export type MaterialRate = {
  id: string;
  name: string;
  category: "cement" | "steel" | "aggregate" | "finish";
  unit: string;
  rateInr: number;
};

export async function getMaterialCatalog(): Promise<MaterialRate[]> {
  "use cache";

  cacheLife("days");
  cacheTag("material-catalog");

  return getMaterials(DEFAULT_PROJECT_ID).map((material) => ({
    id: material.id as string,
    name: material.name as string,
    category: material.category as MaterialRate["category"],
    unit: material.unit as string,
    rateInr: material.rateInr as number,
  }));
}

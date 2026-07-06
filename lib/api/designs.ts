export type DesignDocument = {
  id: string;
  title: string;
  status: string;
  description: string;
  fileType: string;
  fileUrl: string;
};

export type DesignsResponse = {
  documents: DesignDocument[];
  revisions: { freeLimit: number; used: number; remaining: number };
};

export type RevisionInput = {
  drawingType: string;
  details: string;
};

/** Options for the "Drawing type" selector on the revision form. */
export const DRAWING_TYPE_OPTIONS = [
  { value: "2D floor plan", label: "2D floor plan" },
  { value: "3D elevation", label: "3D elevation" },
  { value: "Electrical layout", label: "Electrical layout" },
  { value: "Vastu plan", label: "Vastu plan" },
] as const;

export async function fetchDesigns(): Promise<DesignsResponse> {
  const response = await fetch("/api/designs");
  if (!response.ok) throw new Error("Unable to load designs");
  return response.json();
}

export async function submitRevision(input: RevisionInput) {
  const response = await fetch("/api/designs/revisions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error ?? "Unable to submit revision");
  }
  return response.json();
}

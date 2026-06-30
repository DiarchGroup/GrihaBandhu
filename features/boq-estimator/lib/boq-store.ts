import { create } from "zustand";

type BoqLine = {
  id: string;
  label: string;
  quantity: number;
  unitRate: number;
};

type BoqState = {
  lines: BoqLine[];
  updateQuantity: (id: string, quantity: number) => void;
};

export const useBoqStore = create<BoqState>((set) => ({
  lines: [
    { id: "opc-53", label: "OPC 53 Grade Cement", quantity: 120, unitRate: 420 },
    { id: "tmt-fe550", label: "TMT Fe 550 Steel", quantity: 2600, unitRate: 63 },
  ],
  updateQuantity: (id, quantity) =>
    set((state) => ({
      lines: state.lines.map((line) => (line.id === id ? { ...line, quantity } : line)),
    })),
}));

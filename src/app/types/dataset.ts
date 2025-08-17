// src/app/types/dataset.ts
export interface Dataset {
  dimension: {
    Alue: {
      label: Record<string, string>; // aluekoodit -> nimet
      category: { index: Record<string, number> };
    };
    Tiedot: {
      label: Record<string, string>;
      category: { index: Record<string, number> };
    };
    Vuosi: {
      category: { index: Record<string, number> };
    };
  };
  size: number[];
  value: (number | null)[];
}

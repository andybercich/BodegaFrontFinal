export const Tags = {
  Uva: "Uva",
  Vino: "Vino",
  Bodega: "Bodega",
  Cata: "Cata",
  Maridaje: "Maridaje",
} as const;

export type Tags = (typeof Tags)[keyof typeof Tags];

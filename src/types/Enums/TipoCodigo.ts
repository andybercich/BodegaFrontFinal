export const TipoCodigo = {
  NuevosUsuarios: "NuevosUsuarios",
  Publicitario: "Publicitario",
  Personal: "Personal",
} as const;

export type TipoCodigo = (typeof TipoCodigo)[keyof typeof TipoCodigo];

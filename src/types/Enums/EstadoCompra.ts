export const EstadoCompra = {
  EMPAQUETADO: "EMPAQUETADO",
  COMPLETADO: "COMPLETADO",
  PREPARANDO: "PREPARANDO",
  ENVIANDO: "ENVIANDO",
  PAGOPENDIENTE: "PAGOPENDIENTE",
} as const;

export type EstadoCompra = (typeof EstadoCompra)[keyof typeof EstadoCompra];

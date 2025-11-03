export const Item = {
  Productos: "PRODUCTOS",
  Categorias: "CATEGORIAS",
} as const;

export type Item = (typeof Item)[keyof typeof Item];

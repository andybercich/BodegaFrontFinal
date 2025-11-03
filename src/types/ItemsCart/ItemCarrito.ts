import type { OrderCard } from "../TypesUi/OrderCard";
export interface ItemCarrito {
  codigo: string;
  title: string;
  quantity: number;
  unitPrice: number;
  picture_url?: string;
  category_id?: string;
  currency_id?: string;
}
export const mapCartItemsToMercadoPago = (
  items: OrderCard[]
): ItemCarrito[] => {
  return items.map((item) => ({
    codigo: item.codigo,
    title: item.nombre || "Producto",
    quantity: item.cantidad ?? 1,
    unitPrice: item.precio ?? 0,
    category_id: "general",
    currency_id: "ARS",
  }));
};

export interface EnvioCodigoDescuento {
  codigoDescuento: string;
  idUsuario: number;
}

export interface AplicarCodigo {
  valido: boolean;
  porcentajeDescuento: number;
  tope: number;
  idCodigo: number;
}

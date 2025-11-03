import type { Producto } from "../Products/Producto";

export interface OrderCard {
  id: number;
  precio: number;
  cantidad: number;
  stock: number;
  descuento?: number;
  imagen: string;
  nombre: string;
  codigo: string;
}

export function parseProductoToOrderCard(producto: Producto): OrderCard {
  return {
    id: producto.id!,
    precio: producto.precio,
    cantidad: producto.cantidad,
    stock: producto.stock,
    descuento: producto.descuento?.valor ?? undefined,
    imagen: producto.imagenes?.[0]?.url ?? "",
    nombre: producto.nombre,
    codigo: producto.codigo,
  };
}

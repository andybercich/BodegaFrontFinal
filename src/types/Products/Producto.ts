import type { CarouselItem } from "../../components/ui/Carrusel/Carrusel";
import type { Categoria } from "../Categories/Categoria";
import type { Descuento } from "../Discounts/Descuento";
import type { Imagen } from "../Images/Imagen";

export interface Producto {
  id?: number;
  estado?: boolean;
  codigo: string;
  nombre: string;
  precio: number;
  stock: number;
  categoria?: Categoria;
  destacado: boolean;
  descripcion: string;
  fechaCreacion?: string;
  productoPadre?: Producto;
  cantidad: number;
  imagenes?: Imagen[];
  descuento?: Descuento | null;
}

export type EstadoProducto = "Activo" | "Inactivo" | "SinEspecificar";

export type ProductoDTO = Producto;

export interface PageGenericDTO<T> {
  content: T[];
  page: number;
  size: number;
  totalPages: number;
}

export type ProductoPageDTO = PageGenericDTO<ProductoDTO>;

export const mapProductoToCarouselItem = (
  producto: ProductoDTO
): CarouselItem => {
  return {
    id: producto.id,
    title: producto.nombre,
    subtitle: producto.descripcion,
    description: producto.categoria ? producto.categoria.nombre : "",
    image:
      producto.imagenes && producto.imagenes.length > 0
        ? producto.imagenes[0].url ?? "/placeholder.png"
        : "/placeholder.png",
  };
};

export const mapProductosToCarouselItems = (
  productos: ProductoDTO[]
): CarouselItem[] => {
  return productos.map(mapProductoToCarouselItem);
};

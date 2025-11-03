import type { ProductoDTO } from "../Products/Producto";

export interface UpdateImagen {
  id?: number;
  estado?: boolean;
  alt: string;
  file?: File;
  producto?: ProductoDTO;
}

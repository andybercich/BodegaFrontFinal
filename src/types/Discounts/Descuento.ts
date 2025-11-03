import type { ProductoDTO } from "../Products/Producto";

export interface Descuento {
  id?: number;
  estado?: boolean;
  valor: number;
  fechaInicio: string;
  fechaFin: string;
  productos?: ProductoDTO[];
}

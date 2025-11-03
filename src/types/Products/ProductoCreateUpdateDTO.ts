export interface ProductoCreateUpdateDTO {
  nombre: string;
  codigo: string;
  descripcion: string;
  precio: number;
  stock: number;
  cantidad: number;
  destacado: boolean;
  categoria: { id: number };
  productoPadre?: { id: number };
}

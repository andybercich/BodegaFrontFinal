export interface ProductoForm {
  nombre: string;
  codigo: string;
  descripcion: string;
  precio: number | "";
  stock: number | "";
  cantidad: number | "";
  categoriaId: number | "";
  destacado: boolean | "";
  productoPadreId?: number;
}

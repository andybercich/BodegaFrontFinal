import type { ProductoDTO } from "../Products/Producto";
import type { IOrderBuy } from "./IOrderBuy";

export interface IOrderBuyDetail {
  id?: number;
  estado?: boolean;
  cantidad: number;
  precioUnitario: number;
  producto: { id: number };
  ordenCompra?: IOrderBuy;
}
export interface IOrdenBuyDetailDTO {
  id?: number;
  estado?: boolean;
  cantidad: number;
  precioUnitario: number;
  producto: ProductoDTO;
  ordenCompra?: IOrderBuy;
}

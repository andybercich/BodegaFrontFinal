import type { EstadoCompra } from "../Enums/EstadoCompra";
import type { IOrdenBuyDetailDTO, IOrderBuyDetail } from "./IOrderBuyDetail";

export interface IOrderBuy {
  id?: number;
  estado?: boolean;
  codigoSeguimiento?: string;
  fechaCompra?: Date;
  direccionUsuario?: boolean;
  direccionEnvio: { id: number };
  estadoCompra: EstadoCompra;
  total: number;
  usuario: { id: number };
  detalles: IOrderBuyDetail[];
  codigoDescuento?: { id: number };
}

export interface IOrderBuyDTO {
  id?: number;
  estado?: boolean;
  codigoSeguimiento?: string;
  fechaCompra?: Date;
  direccionUsuario?: boolean;
  direccionEnvio: { id: number };
  estadoCompra: EstadoCompra;
  total: number;
  usuario: { id: number };
  detalles: IOrdenBuyDetailDTO[];
  codigoDescuento?: number;
}

export interface OrdenPageDTO {
  content: IOrderBuy[];
  page: number;
  size: number;
  totalPages: number;
}

export interface OrderUpdateCod {
  codigoSeg: string;
}

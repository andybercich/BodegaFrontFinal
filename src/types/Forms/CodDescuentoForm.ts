import type { TipoCodigo } from "../Enums/TipoCodigo";

export interface CodDescuentoForm {
  codigo: string;
  fechaInicio: string;
  fechaFin: string;
  tope: number | "";
  limiteUsado: number | "";
  porcentajeDescuento: number | "";
  tipoCodigo: TipoCodigo | "";
}

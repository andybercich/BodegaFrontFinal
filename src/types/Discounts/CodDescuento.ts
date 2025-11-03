import type { TipoCodigo } from "../Enums/TipoCodigo";
import type { IUserDTO } from "../IUser";

export interface CodDescuento {
  id: number;
  estado: boolean;
  codigo: string;
  fechaInicio: Date;
  fechaFin: Date;
  tope: number;
  limiteUsado: number;
  porcentajeDescuento: number;
  tipoCodigo: TipoCodigo;
  usuarioAsignado: IUserDTO;
  UsuariosQueUsaron: IUserDTO[];
}

export interface CreateUpdateCodDescuento {
  codigo: string;
  fechaInicio: Date;
  fechaFin: Date;
  tope: number;
  limiteUsado: number;
  porcentajeDescuento: number;
  tipoCodigo: TipoCodigo | "";
}

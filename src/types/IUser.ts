import type { Direction } from "./Directions/Direction";
import type { Rol } from "./Enums/Rol";
import type { ProductoDTO } from "./Products/Producto";

export interface ILogin {
  mail: string;
  password: string;
}

export interface IUser {
  id: number;
  estado: boolean;
  nombre: string;
  password: string;
  fechaRegistro: string;
  dni: number;
  mail: string;
  rol: Rol;
  favoritos: ProductoDTO[];
  direcciones: Direction[];
}

export interface ValidacionDTO {
  mail: string;
  codVerificacion: string;
}

export interface IUserDTO {
  id: number;
  nombre: string;
  dni: number;
  mail: string;
  rol: Rol;
  favoritos: ProductoDTO[];
  direcciones: Direction[];
}

export interface IUserNew {
  nombre: string;
  password: string;
  dni: number;
  mail: string;
}

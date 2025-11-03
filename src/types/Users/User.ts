import type { Direction } from "../Directions/Direction";
import type { Rol } from "../Enums/Rol";
import type { Producto } from "../Products/Producto";

export interface User {
  id?: number;
  estado?: boolean;
  nombre: string;
  password: string;
  fechaRegistro?: string;
  dni: number;
  mail: string;
  rol?: Rol;
  favoritos?: Producto[];
  direcciones?: Direction[];
}

export interface DataUser {
  nombre: string;
  dni: number;
}

export interface UserWithToken {
    id: number;
    nombre: string;
    dni: number;
    mail: string;
    rol: Rol;
    fechaRegistro: string;
    direcciones: Direction[];
    favoritos: Producto[];
    token: string;
}


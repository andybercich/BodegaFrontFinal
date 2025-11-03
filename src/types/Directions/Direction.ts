import type { User } from "../Users/User";

export interface Direction {
  id: number;
  estado: boolean;
  pais: string;
  codigoPostal: string;
  provincia: string;
  localidad: string;
  calle: string;
  numero: number;
  usuarios?: User[];
}

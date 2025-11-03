import type { Tags } from "../Enums/Tags";
import type { Imagen } from "../Images/Imagen";

export interface Articulo {
  id?: number;
  estado?: number;
  titulo: string;
  texto: string;
  fechaCreacion?: string;
  tag: Tags;
  imagen: Imagen;
}

export interface ArtiuloCreateUpdate {
  id?: string;
  estado?: string;
  titulo: string;
  texto: string;
  tag: Tags | "";
}

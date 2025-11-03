import axios from "axios";
import type {
  Articulo,
  ArtiuloCreateUpdate,
} from "../../types/Articles/Articulo";
import { authConfig } from "../UserService/UserService";

const API_URL = import.meta.env.VITE_URL_ARTICULO;

export const ArticuloService = {
  getAll: async (): Promise<Articulo[]> => {
    const res = await axios.get<Articulo[]>(API_URL);
    return res.data;
  },

  getById: async (id: number): Promise<Articulo> => {
    const res = await axios.get<Articulo>(`${API_URL}/${id}`);
    return res.data;
  },

  create: async (
    articulo: ArtiuloCreateUpdate
  ): Promise<ArtiuloCreateUpdate> => {
    const res = await axios.post<ArtiuloCreateUpdate>(API_URL, articulo, authConfig());
    return res.data;
  },

  update: async (
    id: number,
    articulo: ArtiuloCreateUpdate
  ): Promise<ArtiuloCreateUpdate> => {
    const res = await axios.put<ArtiuloCreateUpdate>(
      `${API_URL}/${id}`,
      articulo,
      authConfig()
    );
    return res.data;
  },

  activate: async (id: number): Promise<Articulo> => {
    const res = await axios.put<Articulo>(`${API_URL}/activate/${id}`, {}, authConfig());
    return res.data;
  },

  delete: async (id: number): Promise<Articulo> => {
    const res = await axios.delete<Articulo>(`${API_URL}/${id}`, authConfig());
    return res.data;
  },

  getArticulosPaginado: async (page: number, size: number) => {
    const res = await axios.get(
      `${API_URL}/paginados?page=${page}&size=${size}`
    );
    return res.data;
  },
};

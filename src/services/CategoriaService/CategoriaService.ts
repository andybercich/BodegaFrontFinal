import axios from "axios";
import type {} from "../../types/Products/Producto";
import type { Categoria } from "../../types/Categories/Categoria";
import type { CategoriaCreateDTO } from "../../types/Categories/CategoriaCreateDTO";
import { authConfig } from "../UserService/UserService";

const API_URL = import.meta.env.VITE_URL_CATEGORIA;

export const CategoriaService = {
  getAll: async (): Promise<Categoria[]> => {
    const res = await axios.get<Categoria[]>(API_URL);
    return res.data;
  },

  getById: async (id: number): Promise<Categoria> => {
    const res = await axios.get<Categoria>(`${API_URL}/${id}`);
    return res.data;
  },

  create: async (categoria: CategoriaCreateDTO): Promise<Categoria> => {
    const res = await axios.post<Categoria>(API_URL, categoria, authConfig());
    return res.data;
  },

  update: async (id: number, categoria: Categoria): Promise<Categoria> => {
    const res = await axios.put<Categoria>(`${API_URL}/${id}`, categoria, authConfig());
    return res.data;
  },

  activate: async (id: number): Promise<Categoria> => {
    const res = await axios.put<Categoria>(`${API_URL}/activate/${id}`, {}, authConfig());
    return res.data;
  },

  delete: async (id: number): Promise<Categoria> => {
    const res = await axios.delete<Categoria>(`${API_URL}/${id}`, authConfig());
    return res.data;
  },

  getCategoriasPaginado: async (page: number, size: number) => {
    const res = await axios.get(
      `${API_URL}/paginados?page=${page}&size=${size}`
    );
    return res.data;
  },
};

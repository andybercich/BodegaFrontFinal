import axios from "axios";
import type { Imagen } from "../../types/Images/Imagen";
import type { UpdateImagen } from "../../types/Images/UpdateImagen";
import { authConfig } from "../UserService/UserService";

const API_URL = import.meta.env.VITE_URL_IMAGEN;
export const ImagenService = {
  // Público
  getByProducto: async (productId: number): Promise<Imagen[]> => {
    const res = await axios.get<Imagen[]>(`${API_URL}/producto/${productId}`);
    return res.data;
  },

  getByArticulo: async (articleId: number): Promise<Imagen> => {
    const res = await axios.get<Imagen>(`${API_URL}/articulo/${articleId}`);
    return res.data;
  },

  // Solo ADMIN
  addToProduct: async (productId: number, file: File, alt: string): Promise<Imagen> => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("alt", alt);

    const res = await axios.post<Imagen>(
      `${API_URL}/producto/${productId}`,
      formData,
      authConfig()
    );

    return res.data;
  },

  addToArticle: async (articleId: number, file: File, alt: string): Promise<Imagen> => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("alt", alt);

    const res = await axios.post<Imagen>(
      `${API_URL}/articulo/${articleId}`,
      formData,
      authConfig()
    );

    return res.data;
  },

  update: async (id: number, imagen: UpdateImagen): Promise<UpdateImagen> => {
    const formData = new FormData();
    if (imagen.file) formData.append("file", imagen.file);
    formData.append("alt", imagen.alt);

    const res = await axios.put<UpdateImagen>(
      `${API_URL}/imagen/${id}`,
      formData,
      authConfig()
    );

    return res.data;
  },

  activate: async (id: number): Promise<Imagen> => {
    const res = await axios.put<Imagen>(
      `${API_URL}/activate/${id}`,
      {},
      authConfig()
    );
    return res.data;
  },

  delete: async (id: number): Promise<Imagen> => {
    const res = await axios.delete<Imagen>(`${API_URL}/${id}`, authConfig());
    return res.data;
  },
};
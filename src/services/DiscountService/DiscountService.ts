import axios from "axios";
import type { Descuento } from "../../types/Discounts/Descuento";
import { authConfig } from "../UserService/UserService";

const API_URL = import.meta.env.VITE_URL_DESCUENTO;

export const DiscountService = {
  getAll: async (): Promise<Descuento[]> => {
    const res = await axios.get<Descuento[]>(API_URL);
    return res.data;
  },

  getById: async (id: number): Promise<Descuento> => {
    const res = await axios.get<Descuento>(`${API_URL}/${id}`);
    return res.data;
  },

  create: async (discount: Descuento): Promise<Descuento> => {
    const res = await axios.post<Descuento>(`${API_URL}`, discount, authConfig());
    return res.data;
  },

  update: async (id: number, discount: Descuento): Promise<Descuento> => {
    const res = await axios.put<Descuento>(`${API_URL}/${id}`, discount, authConfig());
    return res.data;
  },

  activate: async (id: number): Promise<Descuento> => {
    const res = await axios.put<Descuento>(`${API_URL}/activate/${id}`, {}, authConfig());
    return res.data;
  },

  delete: async (id: number): Promise<Descuento> => {
    const res = await axios.delete<Descuento>(`${API_URL}/${id}`, authConfig());
    return res.data;
  },

  getDescuentosPaginado: async (page: number, size: number) => {
    const res = await axios.get(
      `${API_URL}/paginados?page=${page}&size=${size}`
    );
    return res.data;
  },
};

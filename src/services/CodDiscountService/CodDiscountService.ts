import axios from "axios";
import type {
  CodDescuento,
  CreateUpdateCodDescuento,
} from "../../types/Discounts/CodDescuento";
import type { AplicarCodigo, EnvioCodigoDescuento } from "../../types/ItemsCart/ItemCarrito";
import { authConfig } from "../UserService/UserService";

const API_URL = import.meta.env.VITE_URL_CODIGODESCUENTO;

export const CodDiscountService = {
  getAll: async (): Promise<CodDescuento[]> => {
    const res = await axios.get<CodDescuento[]>(API_URL);
    return res.data;
  },

  getById: async (id: number): Promise<CodDescuento> => {
    const res = await axios.get<CodDescuento>(`${API_URL}/${id}`);
    return res.data;
  },

  create: async (
    categoria: CreateUpdateCodDescuento
  ): Promise<CreateUpdateCodDescuento> => {
    const res = await axios.post<CreateUpdateCodDescuento>(API_URL, categoria,authConfig());
    return res.data;
  },

  update: async (
    id: number,
    categoria: CreateUpdateCodDescuento
  ): Promise<CreateUpdateCodDescuento> => {
    const res = await axios.put<CreateUpdateCodDescuento>(
      `${API_URL}/${id}`,
      categoria,
      authConfig()
    );
    return res.data;
  },

  activate: async (id: number): Promise<CodDescuento> => {
    const res = await axios.put<CodDescuento>(`${API_URL}/activate/${id}`, {}, authConfig());
    return res.data;
  },

  delete: async (id: number): Promise<CodDescuento> => {
    const res = await axios.delete<CodDescuento>(`${API_URL}/${id}`, authConfig());
    return res.data;
  },

  getCategoriasPaginado: async (page: number, size: number) => {
    const res = await axios.get(
      `${API_URL}/paginados?page=${page}&size=${size}`,authConfig()
    );
    return res.data;
  },

   aplicarCodigo: async (data: EnvioCodigoDescuento) => {
    console.log(data);
    const res = await axios.post<AplicarCodigo>(
      `${API_URL}/aplicarCodigo`,
      data,
      authConfig()
    );
    return res;
  },
};

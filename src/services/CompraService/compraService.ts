import axios from "axios";
import type { IOrderBuy, OrdenPageDTO } from "../../types/TypesUi/IOrderBuy";
import type { EstadoCompra } from "../../types/Enums/EstadoCompra";
import { authConfig } from "../UserService/UserService";

const API_URL = import.meta.env.VITE_URL_COMPRA;

export const CompraService = {
  getAll: async (): Promise<IOrderBuy[]> => {
    const res = await axios.get<IOrderBuy[]>(API_URL, authConfig());
    return res.data;
  },

  getById: async (id: number): Promise<IOrderBuy> => {
    const res = await axios.get<IOrderBuy>(`${API_URL}/${id}`, authConfig());
    return res.data;
  },

  create: async (order: IOrderBuy): Promise<IOrderBuy> => {
    const res = await axios.post<IOrderBuy>(`${API_URL}`, order, authConfig());
    return res.data;
  },

  updateState: async (
    idPedido: number,
    newEstado: EstadoCompra
  ): Promise<IOrderBuy> => {
    const res = await axios.put(
      `${API_URL}/${idPedido}/estado?estado=${newEstado}`,{} , authConfig()
    );
    return res.data;
  },

  updateCodSeguimiento: async (
    idPedido: number,
    newCod: string
  ): Promise<IOrderBuy> => {
    const res = await axios.put(
      `${API_URL}/${idPedido}/cod-seguimiento?cod-seguimiento=${newCod}`
      ,{} , authConfig()
    );
    return res.data;
  },

  getPedidosPaginado: async (page: number, size: number) => {
    const res = await axios.get(
      `${API_URL}/paginados?page=${page}&size=${size}`
      , authConfig()
    );
    return res.data;
  },

  getComprasByUser: async () => {
    const res = await axios.get(`${API_URL}/user`, authConfig());
    return res;
  },

  getFilterCompras: async (filters: {
    codigoSeguimiento?: string | null;
    nombreUsuario?: string | null;
    fechaDesde?: string | null; // en formato ISO, ej: "2025-09-29T00:00:00"
    fechaHasta?: string | null; // en formato ISO
    estados?: string[] | null;
    nuevo?: boolean | null;
    page?: number;
    size?: number;
  }): Promise<OrdenPageDTO> => {
    const {
      codigoSeguimiento,
      nombreUsuario,
      fechaDesde,
      fechaHasta,
      estados,
      nuevo,
      page = 0,
      size = 10,
    } = filters;

    const params: any = { page, size };

    if (codigoSeguimiento) params.codigoSeguimiento = codigoSeguimiento;
    if (nombreUsuario) params.nombreUsuario = nombreUsuario;
    if (fechaDesde) params.fechaDesde = fechaDesde;
    if (fechaHasta) params.fechaHasta = fechaHasta;
    if (estados && estados.length > 0) params.estados = estados;
    if (nuevo != null) params.nuevo = nuevo;
    const paramsSerializer = (paramsObj: any) =>
      Object.entries(paramsObj)
        .map(([key, value]) =>
          Array.isArray(value)
            ? value.map((v) => `${key}=${v}`).join("&")
            : `${key}=${value}`
        )
        .join("&");

    console.log("Parámetros enviados al backend (compras):", params);

    const res = await axios.get<OrdenPageDTO>(`${API_URL}/search`, {
      params,
      paramsSerializer,
      ...authConfig(), 
    });

    return res.data;
  },
};

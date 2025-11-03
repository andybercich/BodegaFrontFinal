import axios from "axios";
import type {
  EstadoProducto,
  ProductoDTO,
  ProductoPageDTO,
} from "../../types/Products/Producto";
import type { ProductoCreateUpdateDTO } from "../../types/Products/ProductoCreateUpdateDTO";
import { authConfig } from "../UserService/UserService";
const API_URL = import.meta.env.VITE_URL_PRODUCTO;

export const productoService = {
  // Público
  getAll: async (): Promise<ProductoDTO[]> => {
    const res = await axios.get<ProductoDTO[]>(API_URL);
    return res.data;
  },

  getById: async (id: number): Promise<ProductoDTO> => {
    const res = await axios.get<ProductoDTO>(`${API_URL}/${id}`);
    return res.data;
  },

  getPadresPaginados: async (
    page: number = 0,
    size: number = 5
  ): Promise<ProductoPageDTO> => {
    const res = await axios.get<ProductoPageDTO>(`${API_URL}/padres`, {
      params: { page, size },
    });
    return res.data;
  },

  getHijosByPadre: async (idPadre: number): Promise<ProductoDTO[]> => {
    const res = await axios.get<ProductoDTO[]>(`${API_URL}/hijos/${idPadre}`);
    return res.data;
  },

  getDestacados: async (
    page: number = 0,
    size: number = 10
  ): Promise<ProductoPageDTO> => {
    const res = await axios.get<ProductoPageDTO>(`${API_URL}/destacados`, {
      params: { page, size },
    });
    return res.data;
  },

  getProductsConectedByCategory: async (
    productId: number
  ): Promise<ProductoDTO[]> => {
    const res = await axios.get<ProductoDTO[]>(
      `${API_URL}/conectedProducts/${productId}`
    );
    return res.data;
  },

  getFilter: async (filters: {
    nuevo?: boolean | null;
    valorMinimo?: number | null;
    valorMaximo?: number | null;
    categorias?: number[] | null;
    destacado?: boolean | null;
    conDescuento?: boolean | null;
    keyword?: string | null;
    page?: number;
    size?: number;
  }): Promise<ProductoPageDTO> => {
    const {
      nuevo,
      valorMinimo,
      valorMaximo,
      categorias,
      destacado,
      conDescuento,
      keyword,
      page = 0,
      size = 10,
    } = filters;

    const params: any = { page, size };
    if (nuevo != null) params.nuevo = nuevo;
    if (valorMinimo != null) params.precioMin = valorMinimo;
    if (valorMaximo != null) params.precioMax = valorMaximo;
    if (categorias?.length) params.categorias = categorias;
    if (destacado != null) params.destacado = destacado;
    if (conDescuento != null) params.conDescuento = conDescuento;
    if (keyword) params.keyword = keyword;

    const paramsSerializer = (paramsObj: any) =>
      Object.entries(paramsObj)
        .map(([key, value]) =>
          Array.isArray(value)
            ? value.map((v) => `${key}=${v}`).join("&")
            : `${key}=${value}`
        )
        .join("&");

    const res = await axios.get<ProductoPageDTO>(`${API_URL}/search`, {
      params,
      paramsSerializer,
    });

    return res.data;
  },

  getFilterFather: async (filters: {
    nuevo?: boolean | null;
    stockMin?: number | null;
    stockMax?: number | null;
    precioMin?: number | null;
    precioMax?: number | null;
    categorias?: number[] | null;
    destacado?: boolean | null;
    conDescuento?: boolean | null;
    keyword?: string | null;
    page?: number;
    size?: number;
    estado?: EstadoProducto | null;
  }): Promise<ProductoPageDTO> => {
    const {
      nuevo,
      stockMin,
      stockMax,
      precioMin,
      precioMax,
      categorias,
      destacado,
      conDescuento,
      keyword,
      page = 0,
      size = 10,
      estado,
    } = filters;

    const params: any = { page, size };
    if (nuevo != null) params.nuevo = nuevo;
    if (stockMin != null) params.stockMin = stockMin;
    if (stockMax != null) params.stockMax = stockMax;
    if (precioMin != null) params.precioMin = precioMin;
    if (precioMax != null) params.precioMax = precioMax;
    if (categorias?.length) params.categorias = categorias;
    if (destacado != null) params.destacado = destacado;
    if (conDescuento != null) params.conDescuento = conDescuento;
    if (keyword) params.keyword = keyword;
    if (estado) params.estado = estado;

    const paramsSerializer = (paramsObj: any) =>
      Object.entries(paramsObj)
        .map(([key, value]) =>
          Array.isArray(value)
            ? value.map((v) => `${key}=${v}`).join("&")
            : `${key}=${value}`
        )
        .join("&");

    const res = await axios.get<ProductoPageDTO>(`${API_URL}/searchFather`, {
      params,
      paramsSerializer,
    });

    return res.data;
  },

  // Solo ADMIN
  createProductPadre: async (
    producto: ProductoCreateUpdateDTO
  ): Promise<ProductoCreateUpdateDTO> => {
    const res = await axios.post<ProductoCreateUpdateDTO>(
      API_URL,
      producto,
      authConfig()
    );
    return res.data;
  },

  updateProductPadre: async (
    id: number,
    producto: ProductoCreateUpdateDTO
  ): Promise<ProductoCreateUpdateDTO> => {
    const res = await axios.put<ProductoCreateUpdateDTO>(
      `${API_URL}/${id}`,
      producto,
      authConfig()
    );
    return res.data;
  },

  activate: async (id: number): Promise<ProductoDTO> => {
    const res = await axios.put<ProductoDTO>(
      `${API_URL}/activate/${id}`,
      {},
      authConfig()
    );
    return res.data;
  },

  delete: async (id: number): Promise<ProductoDTO> => {
    const res = await axios.delete<ProductoDTO>(
      `${API_URL}/${id}`,
      authConfig()
    );
    return res.data;
  },

  quitarDescuento: async (idProducto: number): Promise<ProductoDTO> => {
    const res = await axios.patch<ProductoDTO>(
      `${API_URL}/${idProducto}/quitar-descuento`,
      {},
      authConfig()
    );
    return res.data;
  },
};

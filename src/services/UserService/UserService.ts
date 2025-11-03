// services/usuarioService.ts
import axios from "axios";
import type {
  IUserDTO,
  IUserNew,
  ValidacionDTO,
  ILogin,
} from "../../types/IUser";
import type { DataUser, User } from "../../types/Users/User";
import type { ProductoDTO } from "../../types/Products/Producto";
import type { UpdateUserDTO } from "../../types/Users/UpdateUserDTO";
import type { ContactForm } from "../../types/Forms/ContactForm";
import type { CreateAdmin } from "../../types/Users/CreateAdmin";
import type { EstadoCompra } from "../../types/Enums/EstadoCompra";
import type { ProblemFormDTO } from "../../types/TypesUi/ProblemFormDTO";
const API_URL = import.meta.env.VITE_URL_USUARIO;
const API_URL_CONTACT = import.meta.env.VITE_URL_CONTACTO;

export const authConfig = () => {
  const token = localStorage.getItem("token"); // 🔹 directamente
 // console.log("Token en authConfig:", token);

  if (!token) return {};

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const UserService = {
  // Público
  registrarUsuario: async (usuario: IUserNew) => {
    const res = await axios.post<IUserNew | string>(
      `${API_URL}/registrarUsuario`,
      usuario
    );
    return res;
  },

  validarMail: async (validacion: ValidacionDTO) => {
    const res = await axios.post(`${API_URL}/validarMail`, validacion);
    return res.data;
  },

  login: async (validacion: ILogin) => {
    const res = await axios.post(`${API_URL}/login`, validacion);
    return res;
  },

  // Autenticados
  agregarFavorito: async (idProduct: number): Promise<Set<ProductoDTO>> => {
    const res = await axios.put<Set<ProductoDTO>>(
      `${API_URL}/favorite/${idProduct}`,
      {},
      authConfig()
    );
    return res.data;
  },

  eliminarFavorito: async (idProduct: number): Promise<Set<ProductoDTO>> => {
    const res = await axios.put<Set<ProductoDTO>>(
      `${API_URL}/deleteFavorite/${idProduct}`,
      {},
      authConfig()
    );
    return res.data;
  },

  getFavoritos: async (): Promise<Set<ProductoDTO>> => {
    const res = await axios.get<Set<ProductoDTO>>(
      `${API_URL}/favorites`,
      authConfig()
    );
    return res.data;
  },

  updateDataUser: async (dataUser: DataUser): Promise<IUserDTO> => {
    const res = await axios.put<IUserDTO>(
      `${API_URL}/dataUser`,
      dataUser,
      authConfig()
    );
    return res.data;
  },

  // Solo ADMIN
  createAdmin: async (usuario: CreateAdmin): Promise<CreateAdmin> => {
    const res = await axios.post<CreateAdmin>(
      `${API_URL}/admin`,
      usuario,
      authConfig()
    );
    return res.data;
  },

  updateByAdmin: async (id: number, data: { nombre: string; mail: string }) => {
    const res = await axios.put<UpdateUserDTO>(
      `${API_URL}/admin/${id}`,
      data,
      authConfig()
    );
    return res.data;
  },

  getUsuariosPaginado: async (page: number, size: number) => {
    const res = await axios.get(
      `${API_URL}/paginados?page=${page}&size=${size}`,
      authConfig()
    );
    return res.data;
  },

  activate: async (id: number): Promise<User> => {
    const res = await axios.put<User>(
      `${API_URL}/activate/${id}`,
      {},
      authConfig()
    );
    return res.data;
  },
  delete: async (id: number): Promise<void> => {
    await axios.delete<void>(`${API_URL}/${id}`, authConfig());
  },

  getById: async (id: number): Promise<IUserDTO> => {
    const res = await axios.get<IUserDTO>(`${API_URL}/${id}`, authConfig());
    return res.data;
  },

  getAll: async (): Promise<User[]> => {
    const res = await axios.get<User[]>(API_URL, authConfig());
    return res.data;
  },

  //Públicos
  sendEmail: async (email: ContactForm): Promise<ContactForm> => {
    const res = await axios.post<ContactForm>(`${API_URL_CONTACT}`, email, authConfig());
    return res.data;
  },

  sendEmailChangeStateByAdmin: async (
    idPedido: number,
    idUser: number,
    newState: EstadoCompra
  ): Promise<void> => {
    await axios.post<void>(
      `${API_URL_CONTACT}/pedido/${idPedido}?idUser=${idUser}&newState=${newState}`,
      {},
      authConfig()
    );
  },

  sendPedidoProblema: async (form: ProblemFormDTO): Promise<string> => {
    const res = await axios.post<string>(
      `${API_URL_CONTACT}/problem`,
      form,
      authConfig()
    );
    return res.data;
  },
};

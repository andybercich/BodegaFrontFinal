import axios from "axios";
import type { Direction } from "../../types/Directions/Direction";
import { authConfig } from "../UserService/UserService";

const API_URL = import.meta.env.VITE_URL_DIRECTION;

export const DirectionService = {
  
  getAll: async (): Promise<Direction[]> => {
    const res = await axios.get<Direction[]>(API_URL, authConfig());
    return res.data;
  },

  getById: async (id: number): Promise<Direction> => {
    const res = await axios.get<Direction>(`${API_URL}/${id}`, authConfig());
    return res.data;
  },

  // Crear dirección asociada a un usuario
  save: async (direction: Direction): Promise<Direction> => {
    const res = await axios.post<Direction>(`${API_URL}/save`, direction, authConfig());
    return res.data;
  },

  // Actualizar dirección asociada a un usuario
  update: async (directionId: number, direction: Direction): Promise<Direction> => {
    const res = await axios.put<Direction>(`${API_URL}/update/${directionId}`, direction, authConfig());
    return res.data;
  },

  // Obtener todas las direcciones de un usuario
  getByUsuario: async (usuarioId: number): Promise<Direction[]> => {
    const res = await axios.get<Direction[]>(`${API_URL}/user/${usuarioId}`, authConfig());
    return res.data;
  },

  delete: async (id: number): Promise<Direction> => {
    const res = await axios.delete<Direction>(`${API_URL}/${id}`, authConfig());
    return res.data;
  },
};
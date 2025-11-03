import { create } from "zustand";
import { UserService } from "../services/UserService/UserService";
import type { ProductoDTO } from "../types/Products/Producto";
import type { Direction } from "../types/Directions/Direction";
import type { IUserDTO } from "../types/IUser";
interface UserState {
  user: IUserDTO | null;
  setUser: (user: IUserDTO) => void;
  clearUser: () => void;

  // Métodos de favoritos
  isFavorite: (productId: number) => boolean;
  addFavorite: (product: ProductoDTO) => void;
  removeFavorite: (productId: number) => void;

  // Métodos de direcciones
  addDireccion: (direccion: Direction) => void;
  removeDireccion: (direccionId: number) => void;

  // Token
  token: string | null;
  setToken: (token: string) => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  user: JSON.parse(localStorage.getItem("user") || "null"),
  token: localStorage.getItem("token") || null,

  setUser: (user) => {
    localStorage.setItem("user", JSON.stringify(user));
    set({ user });
  },

  clearUser: () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    set({ token: null, user: null });
  },

  isFavorite: (productId) => {
    const { user } = get();
    return user?.favoritos?.some((p) => p.id === productId) || false;
  },

  addFavorite: (product) => {
    const { user } = get();
    if (!user) return;

    const exists = user.favoritos.some((p) => p.id === product.id);
    if (!exists) {
      const updatedUser = {
        ...user,
        favoritos: [...user.favoritos, product],
      };
      if (product.id) {
        UserService.agregarFavorito(product.id);
      }

      localStorage.setItem("user", JSON.stringify(updatedUser));
      set({ user: updatedUser });
    }
  },

  removeFavorite: (productId) => {
    const { user } = get();
    if (!user) return;

    const updatedUser = {
      ...user,
      favoritos: user.favoritos.filter((p) => p.id !== productId),
    };
    UserService.eliminarFavorito(productId);
    localStorage.setItem("user", JSON.stringify(updatedUser));
    set({ user: updatedUser });
  },

  setToken: (token) => {
    localStorage.setItem("token", token);
    set({ token });
  },

  addDireccion: (direccion: Direction) => {
    const { user } = get();
    if (!user) return;

    const direcciones = user.direcciones || [];
    const exists = direcciones.some((d) => d.id === direccion.id);

    const updatedUser = {
      ...user,
      direcciones: exists
        ? direcciones.map((d) => (d.id === direccion.id ? direccion : d))
        : [...direcciones, direccion],
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));
    set({ user: updatedUser });
  },

  removeDireccion: (direccionId: number) => {
    const { user } = get();
    if (!user || !user.direcciones) return;

    const updatedUser = {
      ...user,
      direcciones: user.direcciones.filter((d) => d.id !== direccionId),
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));
    set({ user: updatedUser });
  },
}));

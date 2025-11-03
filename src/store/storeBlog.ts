import { create } from "zustand";
import type { Articulo } from "../types/Articles/Articulo";

interface BlogState {
  articulos: Articulo[];
  setArticulos: (articulos: Articulo[]) => void;
}

export const useBlogStore = create<BlogState>((set) => ({
  articulos: [],
  setArticulos: (nuevos: Articulo[]) => set(() => ({ articulos: nuevos })),
}));

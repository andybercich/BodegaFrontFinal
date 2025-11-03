import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { OrderCard } from "../types/TypesUi/OrderCard";

interface CarritoState {
  productos: OrderCard[];
  cantidadTotal: number;
  addProducto: (producto: OrderCard) => void;
  addProductoCantidad: (producto: OrderCard, cantidad: number) => void;
  removeProducto: (id: number) => void;
  getTotal: () => number;
  updateCantidad: (id: number, cantidad: number) => void;
  setProductos: (productos: OrderCard[]) => void;
  clearCarrito: () => void;
}

export const useCarritoStore = create<CarritoState>()(
  persist(
    (set, get) => ({
      productos: [],
      cantidadTotal: 0,

      addProducto: (nuevo) =>
        set((state) => {
          if (nuevo.stock === 0) return state;
          const existe = state.productos.find((p) => p.id === nuevo.id);

          let nuevosProductos;
          if (existe && existe.cantidad < nuevo.stock) {
            nuevosProductos = state.productos.map((p) =>
              p.id === nuevo.id ? { ...p, cantidad: p.cantidad + 1 } : p
            );
          } else if (!existe) {
            nuevosProductos = [...state.productos, { ...nuevo, cantidad: 1 }];
          } else {
            nuevosProductos = state.productos;
          }

          return {
            productos: nuevosProductos,
            cantidadTotal: nuevosProductos.reduce(
              (acc, p) => acc + p.cantidad,
              0
            ),
          };
        }),

      addProductoCantidad: (nuevo, cantidad) =>
        set((state) => {
          if (nuevo.stock === 0 || cantidad === 0) return state;
          const existe = state.productos.find((p) => p.id === nuevo.id);
          let nuevosProductos;
          if (existe) {
            nuevosProductos = state.productos.map((p) =>
              p.id === nuevo.id
                ? { ...p, cantidad: Math.min(cantidad, nuevo.stock) }
                : p
            );
          } else {
            nuevosProductos = [
              ...state.productos,
              { ...nuevo, cantidad: Math.min(cantidad, nuevo.stock) },
            ];
          }
          return {
            productos: nuevosProductos,
            cantidadTotal: nuevosProductos.reduce(
              (acc, p) => acc + p.cantidad,
              0
            ),
          };
        }),
      removeProducto: (id) =>
        set((state) => {
          const producto = state.productos.find((p) => p.id === id);
          if (!producto) return state;

          let nuevosProductos;
          if (producto.cantidad > 1) {
            nuevosProductos = state.productos.map((p) =>
              p.id === id ? { ...p, cantidad: p.cantidad - 1 } : p
            );
          } else {
            nuevosProductos = state.productos.filter((p) => p.id !== id);
          }

          return {
            productos: nuevosProductos,
            cantidadTotal: nuevosProductos.reduce(
              (acc, p) => acc + p.cantidad,
              0
            ),
          };
        }),

      updateCantidad: (id, cantidad) =>
        set((state) => {
          const nuevosProductos = state.productos.map((p) =>
            p.id === id
              ? { ...p, cantidad: Math.min(Math.max(1, cantidad), p.stock) }
              : p
          );

          return {
            productos: nuevosProductos,
            cantidadTotal: nuevosProductos.reduce(
              (acc, p) => acc + p.cantidad,
              0
            ),
          };
        }),

      getTotal: () => {
        return get().productos.reduce((acc, p) => {
          const precioFinal = p.precio - (p.precio * (p.descuento ?? 0)) / 100;
          return acc + precioFinal * p.cantidad;
        }, 0);
      },

      setProductos: (nuevos) =>
        set(() => ({
          productos: nuevos,
          cantidadTotal: nuevos.reduce((acc, p) => acc + p.cantidad, 0),
        })),

      clearCarrito: () => set({ productos: [], cantidadTotal: 0 }),
    }),
    {
      name: "carrito-store",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

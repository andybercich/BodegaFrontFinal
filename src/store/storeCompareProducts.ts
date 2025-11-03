import { create } from "zustand";
import { persist } from "zustand/middleware";
import Swal from "sweetalert2";
import type { ProductoDTO } from "../types/Products/Producto";

type CompareStore = {
  products: ProductoDTO[];
  addProduct: (product: ProductoDTO) => void;
  deleteProduct: (idProduct: number) => void;
};

export const storeCompareProducts = create<CompareStore>()(
  persist(
    (set) => ({
      products: [],
      addProduct: (product: ProductoDTO) =>
        set((state) => {
          if (state.products.length >= 4) {
            Swal.fire({
              toast: true,
              position: "top-end",
              icon: "info",
              title: "Solo puedes comparar 4 productos a la vez",
              showConfirmButton: false,
              timer: 2500,
            });
            return state;
          }
          const addedProduct = state.products.some((p) => p.id === product.id);
          if (addedProduct) return state;
          return { products: [...state.products, product] };
        }),
      deleteProduct: (idProduct: number) =>
        set((state) => {
          return { products: state.products.filter((p) => p.id !== idProduct) };
        }),
    }),
    {
      name: "compare-storage",
    }
  )
);

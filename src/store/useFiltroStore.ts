import { create } from "zustand";

interface FiltrosState {
  showFilters: boolean;
  setShowFilters: (value: boolean) => void;
  palabraClave: string | null;
  stockMin: number | null;
  stockMax: number | null;
  fechaDesde: Date | null;
  fechaHasta: Date | null;
  hijo: boolean | null;
  valorMinimo: number | null;
  valorMaximo: number | null;
  destacado: boolean | null;
  nuevo: boolean | null;
  descuento: boolean | null;
  categorias: number[] | null;
  estado?: "Activo" | "Inactivo" | "SinEspecificar" | null;

  setPalabraClave: (palabra: string | null) => void;
  setStockMin: (valor: number | null) => void;
  setStockMax: (valor: number | null) => void;
  setFechaDesde: (fecha: Date | null) => void;
  setFechaHasta: (fecha: Date | null) => void;
  setHijo: (valor: boolean | null) => void;
  setValorMinimo: (valor: number | null) => void;
  setValorMaximo: (valor: number | null) => void;
  setDestacado: (valor: boolean | null) => void;
  setNuevo: (valor: boolean | null) => void;
  setDescuento: (valor: boolean | null) => void;
  setCategorias: (categoria: number[] | null) => void;
  setEstado: (estado: "Activo" | "Inactivo" | "SinEspecificar" | null) => void;

  resetFiltros: () => void;
}

export const useFiltroStore = create<FiltrosState>((set) => ({
  showFilters: false,
  setShowFilters: (value) => set({ showFilters: value }),
  palabraClave: null,
  stockMin: null,
  stockMax: null,
  valorMinimo: null,
  valorMaximo: null,
  fechaDesde: null,
  fechaHasta: null,
  hijo: null,
  destacado: null,
  nuevo: null,
  descuento: null,
  categorias: null,

  setPalabraClave: (palabra) => set({ palabraClave: palabra }),
  setStockMax: (valor) => set({ stockMax: valor }),
  setStockMin: (valor) => set({ stockMin: valor }),
  setValorMinimo: (valor) => set({ valorMinimo: valor }),
  setValorMaximo: (valor) => set({ valorMaximo: valor }),
  setFechaDesde: (fecha) => set({ fechaDesde: fecha }),
  setFechaHasta: (fecha) => set({ fechaHasta: fecha }),
  setHijo: (valor) => set({ hijo: valor }),
  setDestacado: (valor) => set({ destacado: valor }),
  setNuevo: (valor) => set({ nuevo: valor }),
  setDescuento: (valor) => set({ descuento: valor }),
  setCategorias: (categoria) => set({ categorias: categoria }),
  setEstado: (estado) => set({ estado: estado }),

  resetFiltros: () =>
    set({
      palabraClave: null,
      stockMin: null,
      stockMax: null,
      valorMinimo: null,
      valorMaximo: null,
      fechaDesde: null,
      fechaHasta: null,
      hijo: null,
      destacado: null,
      nuevo: null,
      descuento: null,
      categorias: null,
    }),
}));

import { useEffect, useState } from "react";
import styles from "./SearcheAdmin.module.css";
import { useFiltroStore } from "../../../store/useFiltroStore";
import type { Categoria } from "../../../types/Categories/Categoria";
import { CategoriaService } from "../../../services/CategoriaService/CategoriaService";
import type { EstadoProducto } from "../../../types/Products/Producto";

export const SearchAdmin = () => {
  const [categoriasFetch, setCategoriasFetch] = useState<Categoria[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const {
    palabraClave,
    setPalabraClave,
    nuevo,
    destacado,
    descuento,
    categorias,
    setNuevo,
    setDestacado,
    setDescuento,
    setCategorias,
    stockMin,
    stockMax,
    setStockMin,
    setStockMax,
    estado,
    setEstado,
    resetFiltros,
  } = useFiltroStore();

  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const response = await CategoriaService.getAll();
        setCategoriasFetch(response);
      } catch (error) {
        console.error("Error al cargar categorías:", error);
      }
    };
    fetchCategorias();
    return () => {
      resetFiltros();
    };
  }, []);

  return (
    <>
      {showFilters && (
        <div className={styles.overlay} onClick={() => setShowFilters(false)} />
      )}

      {/* Sidebar / Contenedor principal */}
      <div
        className={`${styles.container} ${
          showFilters ? styles.mobileActive : ""
        }`}
      >
        <div className={styles.containerTitle}>
          <h3>Filtros</h3>
        </div>

        <div className={styles.sidebarContent}>
          <div className={styles.sectionSearch}>
            <input
              type="text"
              placeholder="Buscar producto..."
              value={palabraClave ?? ""}
              onChange={(e) => setPalabraClave(e.target.value)}
            />
          </div>

          <div className={styles.sectionFlags}>
            <h3>Etiquetas</h3>
            <div className={styles.checkItem}>
              <input
                type="checkbox"
                id="nuevo"
                checked={nuevo ?? false}
                onChange={(e) => setNuevo(e.target.checked)}
              />
              <label htmlFor="nuevo">Nuevo</label>
            </div>
            <div className={styles.checkItem}>
              <input
                type="checkbox"
                id="destacado"
                checked={destacado ?? false}
                onChange={(e) => setDestacado(e.target.checked)}
              />
              <label htmlFor="destacado">Destacado</label>
            </div>
            <div className={styles.checkItem}>
              <input
                type="checkbox"
                id="descuento"
                checked={descuento ?? false}
                onChange={(e) => setDescuento(e.target.checked)}
              />
              <label htmlFor="descuento">Con Descuento</label>
            </div>
          </div>

          <div className={styles.sectionStock}>
            <h3>Stock</h3>
            <input
              type="number"
              placeholder="Mín"
              value={stockMin ?? ""}
              onChange={(e) =>
                setStockMin(e.target.value ? parseInt(e.target.value) : null)
              }
            />
            <input
              type="number"
              placeholder="Máx"
              value={stockMax ?? ""}
              onChange={(e) =>
                setStockMax(e.target.value ? parseInt(e.target.value) : null)
              }
            />
          </div>
          <div className={styles.sectionType}>
            <select
              className={styles.formSelect}
              value={categorias ? categorias[0] : ""} // Tomamos el primer elemento
              onChange={(e) => {
                const value = e.target.value;
                setCategorias(value ? [parseInt(value)] : null);
              }}
            >
              <option value="">Sin categoría</option>
              {categoriasFetch.map((categoria) => (
                <option key={categoria.id} value={categoria.id}>
                  {categoria.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.sectionType}>
            <select
              className={styles.formSelect}
              value={estado ?? ""}
              onChange={(e) => setEstado(e.target.value as EstadoProducto)}
            >
              <option value="">Sin Especificar</option>
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
            </select>
          </div>
        </div>
      </div>
    </>
  );
};

import { useEffect, useState } from "react";
import styles from "./SidebarFilter.module.css";
import { LuCircleChevronRight } from "react-icons/lu";
import { CategoriaService } from "../../../../services/CategoriaService/CategoriaService";
import { useFiltroStore } from "../../../../store/useFiltroStore";
import type { Categoria } from "../../../../types/Categories/Categoria";

export const SidebarFilter = () => {
  const [categoriasFetch, setCategoriasFetch] = useState<Categoria[]>([]);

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
  }, []);

  const {
    showFilters,
    setShowFilters,
    valorMinimo,
    valorMaximo,
    destacado,
    nuevo,
    descuento,
    categorias,
    setValorMinimo,
    setValorMaximo,
    setDestacado,
    setNuevo,
    setDescuento,
    setCategorias,
  } = useFiltroStore();

  const [minimo, setMinimo] = useState<number>(valorMinimo ?? 0);
  const [maximo, setMaximo] = useState<number>(valorMaximo ?? 0);

  return (
    <>
      {/* Botón para abrir filtros en móvil */}
      <div className={styles.mobileFilterButton}>
        <button onClick={() => setShowFilters(true)}>
          <span>Filtros</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 7H21"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M6 12H18"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M9 17H15"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {showFilters && (
        <div className={styles.overlay} onClick={() => setShowFilters(false)} />
      )}

      <div
        className={`${styles.container} ${
          showFilters ? styles.mobileActive : ""
        }`}
      >
        <div className={styles.containerTitle}>
          <h3>Filtros</h3>
          <button
            className={styles.closeButton}
            onClick={() => setShowFilters(false)}
          >
            ×
          </button>
        </div>
        <hr />

        <div className={styles.slidebarContent}>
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

          <hr />

          <div className={styles.sectionType}>
            <h3>Categorías</h3>
            {categoriasFetch.map((categoria) => (
              <div key={categoria.id} className={styles.checkItem}>
                <input
                  type="checkbox"
                  id={`cat-${categoria.id}`}
                  checked={categorias?.includes(categoria.id!) ?? false}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setCategorias([...(categorias ?? []), categoria.id!]);
                    } else {
                      setCategorias(
                        (categorias ?? []).filter((c) => c !== categoria.id)
                      );
                    }
                  }}
                />
                <label htmlFor={`cat-${categoria.id}`}>
                  {categoria.nombre}
                </label>
              </div>
            ))}
          </div>

          <hr />

          <div className={styles.sectionPrice}>
            <h3>Precio</h3>

            <div className={styles.containerInputs}>
              <input
                min={0}
                type="number"
                placeholder="Mín"
                value={minimo && minimo > 0 ? minimo : ""}
                onChange={(e) => setMinimo(Number(e.target.value) || 0)}
              />

              <input
                min={0}
                type="number"
                placeholder="Máx"
                value={maximo && maximo > 0 ? maximo : ""}
                onChange={(e) => setMaximo(Number(e.target.value) || 0)}
              />

              <div className={styles.buttonContainer}>
                <button
                  onClick={() => {
                    if (minimo === 0 || maximo === 0) {
                      alert("Los valores deben ser mayores a 0");
                      setValorMinimo(null);
                      setValorMaximo(null);
                    } else if (minimo > maximo) {
                      setMinimo(maximo);
                      setMaximo(minimo);
                      setValorMaximo(minimo);
                      setValorMinimo(maximo);
                    } else {
                      setValorMinimo(minimo);
                      setValorMaximo(maximo);
                    }
                  }}
                >
                  <LuCircleChevronRight size={28} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

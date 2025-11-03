import { useEffect, useState } from "react";
import styles from "./CategoriesAdmin.module.css";
import { CategoriaService } from "../../../../services/CategoriaService/CategoriaService";
import Swal from "sweetalert2";
import { ModalCategories } from "../../../ui/Modals/ModalCategories/ModalCategories";
import { Pagination } from "../../../ui/Pagination/Pagination";
import { MdModeEdit } from "react-icons/md";
import { FaRegTrashAlt } from "react-icons/fa";
import { FiRefreshCw } from "react-icons/fi";
import type { Categoria } from "../../../../types/Categories/Categoria";

export const CategoriesAdmin = () => {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [modal, setModal] = useState<boolean>(false);
  const [categoriaSeleccionada, setCategoriaSeleccionada] =
    useState<Categoria | null>(null);
  const [page, setPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const data = await CategoriaService.getCategoriasPaginado(page, 10);
        setCategorias(data.content);
        setTotalPages(data.totalPages);
      } catch (error) {
        console.log("Error al cargar categorías ", error);
      }
    };

    fetchCategorias();
  }, [refresh, page]);

  const handleRefreshCategorias = () => setRefresh((prev) => !prev);

  const handleDelete = async (idCategory: number) => {
    try {
      const result = await Swal.fire({
        title: "¿Estás seguro?",
        text: "Esta acción no se puede revertir!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Sí, eliminar!",
        cancelButtonText: "Cancelar",
      });

      if (result.isConfirmed) {
        await CategoriaService.delete(idCategory);
        await Swal.fire({
          title: "Eliminado!",
          text: "Categoría eliminada",
          icon: "success",
        });
        handleRefreshCategorias();
      }
    } catch (error) {
      console.error("Ocurrió un error al eliminar categoría:", error);
      await Swal.fire({
        title: "Error al eliminar categoría",
        text: "No se pudo completar la acción",
        icon: "error",
      });
    }
  };

  const handleEdit = (category: Categoria) => {
    setCategoriaSeleccionada(category);
    setModal(true);
  };

  const handleCreate = () => {
    setCategoriaSeleccionada(null);
    setModal(true);
  };

  const activateCategory = async (idCategory: number) => {
    try {
      await CategoriaService.activate(idCategory);
      await Swal.fire({
        title: "Activada!",
        text: "Categoría activada",
        icon: "success",
      });
      handleRefreshCategorias();
    } catch (error) {
      console.error("Ocurrió un error al activar categoría:", error);
      await Swal.fire({
        title: "Error al activar categoría",
        text: "No se pudo completar la acción",
        icon: "error",
      });
    }
  };

  return (
    <div className={styles.containerCategories}>
      <div className={styles.header}>
        <h2>Gestionar Categorías</h2>
      </div>
      <div className={styles.contentTable}>
        <div className={styles.contentButton}>
          <button
            title="Crear categoría"
            className={styles.addButton}
            onClick={handleCreate}
          >
            Agregar Categoría
          </button>
        </div>
        <table className={styles.table}>
          <thead className={styles.thead}>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody className={styles.tbody}>
            {categorias? categorias.map((cat) => (
              <tr key={cat.id}>
                <td>{cat.id}</td>
                <td>{cat.nombre}</td>
                <td>
                  {cat.estado ? (
                    <span className={styles.buttonActivo}>Activo</span>
                  ) : (
                    <span className={styles.buttonInactivo}>Inactivo</span>
                  )}
                </td>
                <td>
                  <button
                    title="Editar categoría"
                    className={styles.buttonEdit}
                    onClick={() => handleEdit(cat)}
                  >
                    <MdModeEdit size={22} />
                  </button>
                  {cat.estado ? (
                    <button
                      title="Eliminar categoría"
                      className={styles.buttonDelete}
                      onClick={() => handleDelete(cat.id!)}
                    >
                      <FaRegTrashAlt size={19} />
                    </button>
                  ) : (
                    <button
                      title="Reactivar categoría"
                      className={styles.buttonActivate}
                      onClick={() => activateCategory(cat.id!)}
                    >
                      <FiRefreshCw size={19} />
                    </button>
                  )}
                </td>
              </tr>
            )): <p>No hay categorias disponibles</p>}
          </tbody>
        </table>
        <div className={styles.pagination}>
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      </div>
      {modal && (
        <ModalCategories
          categoria={categoriaSeleccionada || undefined}
          onSuccess={handleRefreshCategorias}
          closeModal={() => {
            setModal(false);
          }}
        />
      )}
    </div>
  );
};

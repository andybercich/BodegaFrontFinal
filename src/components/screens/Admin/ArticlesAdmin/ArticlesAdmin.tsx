import { useEffect, useState } from "react";
import styles from "./ArticlesAdmin.module.css";
import { ModalArticles } from "../../../ui/Modals/ModalArticles/ModalArticles";
import Swal from "sweetalert2";
import { Pagination } from "../../../ui/Pagination/Pagination";
import { MdModeEdit, MdOutlineAddPhotoAlternate } from "react-icons/md";
import { FaRegTrashAlt } from "react-icons/fa";
import { FiRefreshCw } from "react-icons/fi";
import { ArticuloService } from "../../../../services/ArticleService/ArticleService";
import type { Articulo } from "../../../../types/Articles/Articulo";
import { ModalAgregarImagen } from "../../../ui/Modals/ModalAgregarImagen/ModalAgregarImagen";

export const ArticlesAdmin = () => {
  const [articulos, setArticulos] = useState<Articulo[]>([]);
  const [modal, setModal] = useState<boolean>(false);
  const [articuloSeleccionado, setArticuloSeleccionado] =
    useState<Articulo | null>(null);
  const [page, setPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [refresh, setRefresh] = useState(false);
  const [modalImagen, setModalImagen] = useState(false);

  useEffect(() => {
    const fetchArticulos = async () => {
      try {
        const data = await ArticuloService.getArticulosPaginado(page, 10);
        setArticulos(data.content);
        setTotalPages(data.totalPages);
      } catch (error) {
        console.log("Error al cargar artículos ", error);
      }
    };

    fetchArticulos();
  }, [refresh, page]);

  const handleRefreshArticles = () => setRefresh((prev) => !prev);

  const handleDelete = async (idArticle: number) => {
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
        await ArticuloService.delete(idArticle);
        await Swal.fire({
          title: "Eliminado!",
          text: "Artículo eliminado",
          icon: "success",
        });
        handleRefreshArticles();
      }
    } catch (error) {
      console.error("Ocurrió un error al eliminar artículo:", error);
      await Swal.fire({
        title: "Error al eliminar artículo",
        text: "No se pudo completar la acción",
        icon: "error",
      });
    }
  };

  const handleEdit = (article: Articulo) => {
    setArticuloSeleccionado(article);
    setModal(true);
  };

  const handleCreate = () => {
    setArticuloSeleccionado(null);
    setModal(true);
  };

  const handleAddImagen = (product: Articulo) => {
    setArticuloSeleccionado(product);
    setModalImagen(true);
  };

  const activateArticle = async (idArticle: number) => {
    try {
      await ArticuloService.activate(idArticle);
      await Swal.fire({
        title: "Activado!",
        text: "Artículo activado",
        icon: "success",
      });
      handleRefreshArticles();
    } catch (error) {
      console.error("Ocurrió un error al activar artículo:", error);
      await Swal.fire({
        title: "Error al activar artículo",
        text: "No se pudo completar la acción",
        icon: "error",
      });
    }
  };

  return (
    <div className={styles.containerArticles}>
      <div className={styles.header}>
        <h2>Gestionar Artículos</h2>
      </div>

      <div className={styles.contentTable}>
        <div className={styles.contentButton}>
          <button
            title="Crear artículo"
            className={styles.addButton}
            onClick={handleCreate}
          >
            Agregar Artículo
          </button>
        </div>
        <table className={styles.table}>
          <thead className={styles.thead}>
            <tr>
              <th>ID</th>
              <th>Titulo</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody className={styles.tbody}>
            {articulos?.map((art) => (
              <tr key={art.id}>
                <td>{art.id}</td>
                <td>{art.titulo}</td>
                <td>
                  {art.estado ? (
                    <span className={styles.buttonActivo}>Activo</span>
                  ) : (
                    <span className={styles.buttonInactivo}>Inactivo</span>
                  )}
                </td>
                <td>
                  <button
                    title="Añadir imagen"
                    className={styles.buttonImage}
                    onClick={() => handleAddImagen(art)}
                  >
                    <MdOutlineAddPhotoAlternate size={22} />
                  </button>
                  <button
                    title="Editar artículo"
                    className={styles.buttonEdit}
                    onClick={() => handleEdit(art)}
                  >
                    <MdModeEdit size={22} />
                  </button>
                  {art.estado ? (
                    <button
                      title="Eliminar artículo"
                      className={styles.buttonDelete}
                      onClick={() => handleDelete(art.id!)}
                    >
                      <FaRegTrashAlt size={19} />
                    </button>
                  ) : (
                    <button
                      title="Reactivar artículo"
                      className={styles.buttonActivate}
                      onClick={() => activateArticle(art.id!)}
                    >
                      <FiRefreshCw size={19} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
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
        <ModalArticles
          articulo={articuloSeleccionado || undefined}
          onSuccess={handleRefreshArticles}
          closeModal={() => {
            setModal(false);
          }}
        />
      )}
      {modalImagen && (
        <ModalAgregarImagen
          articulo={articuloSeleccionado!}
          closeModal={() => {
            setModalImagen(false);
          }}
        />
      )}
    </div>
  );
};

import { MdModeEdit } from "react-icons/md";
import styles from "./DiscountsAdmin.module.css";
import { FaRegTrashAlt } from "react-icons/fa";
import { FiRefreshCw } from "react-icons/fi";
import { Pagination } from "../../../ui/Pagination/Pagination";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { ModalDiscounts } from "../../../ui/Modals/ModalDiscounts/ModalDiscounts";
import type { Descuento } from "../../../../types/Discounts/Descuento";
import { DiscountService } from "../../../../services/DiscountService/DiscountService";

export const DiscountsAdmin = () => {
  const [descuentos, setDescuentos] = useState<Descuento[]>([]);
  const [modal, setModal] = useState<boolean>(false);
  const [descuentoSeleccionado, setDescuentoSeleccionado] =
    useState<Descuento | null>(null);
  const [page, setPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    const fetchDiscounts = async () => {
      try {
        const data = await DiscountService.getDescuentosPaginado(page, 10);
        setDescuentos(data.content);
        setTotalPages(data.totalPages);
      } catch (error) {
        console.log("Error al cargar descuentos ", error);
      }
    };

    fetchDiscounts();
  }, [refresh, page]);

  const handleRefreshDiscounts = () => setRefresh((prev) => !prev);

  const handleDelete = async (idDiscount: number) => {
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
        await DiscountService.delete(idDiscount);
        await Swal.fire({
          title: "Eliminado!",
          text: "Descuento eliminado",
          icon: "success",
        });
        handleRefreshDiscounts();
      }
    } catch (error) {
      console.error("Ocurrió un error al eliminar descuento:", error);
      await Swal.fire({
        title: "Error al eliminar descuento",
        text: "No se pudo completar la acción",
        icon: "error",
      });
    }
  };

  const handleEdit = (discount: Descuento) => {
    setDescuentoSeleccionado(discount);
    setModal(true);
  };

  const handleCreate = () => {
    setDescuentoSeleccionado(null);
    setModal(true);
  };

  const activateDiscount = async (idDiscount: number) => {
    try {
      await DiscountService.activate(idDiscount);
      await Swal.fire({
        title: "Activado!",
        text: "Descuento activado",
        icon: "success",
      });
      handleRefreshDiscounts();
    } catch (error) {
      console.error("Ocurrió un error al activar descuento:", error);
      await Swal.fire({
        title: "Error al activar descuento",
        text: "No se pudo completar la acción",
        icon: "error",
      });
    }
  };

  return (
    <div className={styles.containerDiscounts}>
      <div className={styles.header}>
        <h2>Gestionar Descuentos</h2>
      </div>
      <div className={styles.contentTable}>
        <div className={styles.contentButton}>
          <button
            title="Crear descuento"
            className={styles.addButton}
            onClick={handleCreate}
          >
            Agregar Descuento
          </button>
        </div>
        <table className={styles.table}>
          <thead className={styles.thead}>
            <tr>
              <th>ID</th>
              <th>Porcentaje</th>
              <th>Fecha Inicio</th>
              <th>Fecha Fin</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody className={styles.tbody}>
            {descuentos ? descuentos.map((desc) => (
              <tr key={desc.id}>
                <td>{desc.id}</td>
                <td>{desc.valor}%</td>
                <td>{desc.fechaInicio}</td>
                <td>{desc.fechaFin}</td>
                <td>
                  {desc.estado ? (
                    <span className={styles.buttonActivo}>Activo</span>
                  ) : (
                    <span className={styles.buttonInactivo}>Inactivo</span>
                  )}
                </td>
                <td>
                  <button
                    title="Editar descuento"
                    className={styles.buttonEdit}
                    onClick={() => handleEdit(desc)}
                  >
                    <MdModeEdit size={22} />
                  </button>
                  {desc.estado ? (
                    <button
                      title="Eliminar descuento"
                      className={styles.buttonDelete}
                      onClick={() => handleDelete(desc.id!)}
                    >
                      <FaRegTrashAlt size={19} />
                    </button>
                  ) : (
                    <button
                      title="Reactivar descuento"
                      className={styles.buttonActivate}
                      onClick={() => activateDiscount(desc.id!)}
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
        <ModalDiscounts
          descuento={descuentoSeleccionado || undefined}
          onSuccess={handleRefreshDiscounts}
          closeModal={() => {
            setModal(false);
          }}
        />
      )}
    </div>
  );
};

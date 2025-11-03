import { FiRefreshCw } from "react-icons/fi";
import { ModalDiscountCode } from "../../../ui/Modals/ModalDiscountCode/ModalDiscountCode";
import styles from "./DiscountCodeAdmin.module.css";
import { FaRegTrashAlt } from "react-icons/fa";
import { MdModeEdit } from "react-icons/md";
import { useEffect, useState } from "react";
import type { CodDescuento } from "../../../../types/Discounts/CodDescuento";
import Swal from "sweetalert2";
import { CodDiscountService } from "../../../../services/CodDiscountService/CodDiscountService";
import { Pagination } from "../../../ui/Pagination/Pagination";

export const DiscountCodeAdmin = () => {
  const [modal, setModal] = useState<boolean>(false);
  const [codDescuentos, setCodDescuento] = useState<CodDescuento[]>([]);
  const [codDescuentoSeleccionado, setCodDescuentoSeleccionado] =
    useState<CodDescuento | null>(null);
  const [refresh, setRefresh] = useState(false);
  const [page, setPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);

  useEffect(() => {
    const fetchDiscounts = async () => {
      try {
        const data = await CodDiscountService.getCategoriasPaginado(page, 10);
        setCodDescuento(data.content);
        setTotalPages(data.totalPages);
      } catch (error) {
        console.log("Error al cargar código de descuento", error);
      }
    };

    fetchDiscounts();
  }, [refresh, page]);

  const handleRefreshDiscounts = () => setRefresh((prev) => !prev);

  const handleDelete = async (idCodDiscount: number) => {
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
        await CodDiscountService.delete(idCodDiscount);
        await Swal.fire({
          title: "Eliminado!",
          text: "Código de descuento eliminado",
          icon: "success",
        });
        handleRefreshDiscounts();
      }
    } catch (error) {
      console.error("Ocurrió un error al eliminar código de descuento:", error);
      await Swal.fire({
        title: "Error al eliminar código de descuento",
        text: "No se pudo completar la acción",
        icon: "error",
      });
    }
  };

  const handleEdit = (codDiscount: CodDescuento) => {
    setCodDescuentoSeleccionado(codDiscount);
    setModal(true);
  };

  const handleCreate = () => {
    setCodDescuentoSeleccionado(null);
    setModal(true);
  };

  const activateDiscount = async (idDiscount: number) => {
    try {
      await CodDiscountService.activate(idDiscount);
      await Swal.fire({
        title: "Activado!",
        text: "Código de descuento activado",
        icon: "success",
      });
      handleRefreshDiscounts();
    } catch (error) {
      console.error("Ocurrió un error al activar código de descuento:", error);
      await Swal.fire({
        title: "Error al activar código de descuento",
        text: "No se pudo completar la acción",
        icon: "error",
      });
    }
  };

  return (
    <div className={styles.containerDiscountsCode}>
      <div className={styles.header}>
        <h2>Gestionar Códigos de Descuentos</h2>
      </div>
      <div className={styles.contentTable}>
        <div className={styles.contentButton}>
          <button
            title="Crear código"
            className={styles.addButton}
            onClick={handleCreate}
          >
            Agregar Código
          </button>
        </div>
        <table className={styles.table}>
          <thead className={styles.thead}>
            <tr>
              <th>ID</th>
              <th>Fecha Inicio</th>
              <th>Fecha Fin</th>
              <th>Tipo Código</th>
              <th>Código</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody className={styles.tbody}>
            {codDescuentos? codDescuentos.map((cod) => (
              <tr key={cod.id}>
                <td>{cod.id}</td>
                <td>{new Date(cod.fechaInicio).toLocaleDateString()}</td>
                <td>{new Date(cod.fechaFin).toLocaleDateString()}</td>
                <td>{cod.tipoCodigo}</td>
                <td>{cod.codigo}</td>
                <td>
                  {cod.estado ? (
                    <span className={styles.buttonActivo}>Activo</span>
                  ) : (
                    <span className={styles.buttonInactivo}>Inactivo</span>
                  )}
                </td>
                <td>
                  <button
                    title="Editar código"
                    className={styles.buttonEdit}
                    onClick={() => handleEdit(cod)}
                  >
                    <MdModeEdit size={22} />
                  </button>
                  {cod.estado ? (
                    <button
                      title="Eliminar código"
                      className={styles.buttonDelete}
                      onClick={() => handleDelete(cod.id!)}
                    >
                      <FaRegTrashAlt size={19} />
                    </button>
                  ) : (
                    <button
                      title="Reactivar código"
                      className={styles.buttonActivate}
                      onClick={() => activateDiscount(cod.id!)}
                    >
                      <FiRefreshCw size={19} />
                    </button>
                  )}
                </td>
              </tr>
            )): <p>No hay codigos de descuento disponibles.</p>}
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
        <ModalDiscountCode
          codDescuento={codDescuentoSeleccionado || undefined}
          onSuccess={handleRefreshDiscounts}
          closeModal={() => {
            setModal(false);
          }}
        />
      )}
    </div>
  );
};

import { useEffect, useState } from "react";
import styles from "./OrdersAdmin.module.css";
import type { IOrderBuy } from "../../../../types/TypesUi/IOrderBuy";
import { Pagination } from "../../../ui/Pagination/Pagination";
import { CompraService } from "../../../../services/CompraService/compraService";
import { MdModeEdit } from "react-icons/md";
import { EstadoCompra } from "../../../../types/Enums/EstadoCompra";
import Swal from "sweetalert2";
import { ModalTrackingCod } from "../../../ui/Modals/ModalTrackingCod/ModalTrackingCod";
import { UserService } from "../../../../services/UserService/UserService";

export const OrdersAdmin = () => {
  const [modal, setModal] = useState<boolean>(false);
  const [pedidos, setPedidos] = useState<IOrderBuy[]>([]);
  const [pedidoSeleccionado, setPedidoSeleccionado] =
    useState<IOrderBuy | null>(null);
  const [page, setPage] = useState<number>(0);
  const [refresh, setRefresh] = useState(false);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [filtros, setFiltros] = useState({
    codigoSeguimiento: "",
    nombreUsuario: "",
    fechaDesde: "",
    fechaHasta: "",
    estados: [] as string[],
    page: 0,
    size: 10,
  });
  const colorsItems = {
    PREPARANDO: "#eeeeee",
    EMPAQUETADO: "#fff3cd",
    ENVIANDO: "#cce5ff",
    COMPLETADO: "#d4edda",
    PAGOPENDIENTE: "#dbfaffff",
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await CompraService.getPedidosPaginado(page, 10);
        setPedidos(res.content);
        setTotalPages(res.totalPages);
      } catch (error) {
        console.log("Error al traer pedidos");
      }
    };

    fetchOrders();
  }, [refresh, page]);

  const fetchFilteredOrders = async () => {
    try {
      const res = await CompraService.getFilterCompras(filtros);
      setPedidos(res.content);
      setTotalPages(res.totalPages);
    } catch (error) {
      console.error("Error al traer pedidos filtrados:", error);
    }
  };

  const handleEditCod = (order: IOrderBuy) => {
    setPedidoSeleccionado(order);
    setModal(true);
  };

  const handleEstadoChangeAndSendMail = async (
    pedido: IOrderBuy,
    nuevoEstado: EstadoCompra
  ) => {
    try {
      const updatedPedido = await CompraService.updateState(
        pedido.id!,
        nuevoEstado
      );

      setPedidos((prev) =>
        prev.map((ped) =>
          ped.id === pedido.id
            ? { ...ped, estadoCompra: updatedPedido.estadoCompra }
            : ped
        )
      );

      await Swal.fire({
        title: "Estado actualizado",
        icon: "success",
      });

      await UserService.sendEmailChangeStateByAdmin(
        pedido.id!,
        pedido.usuario.id,
        nuevoEstado
      );
    } catch (error) {
      console.error("Error al actualizar estado:", error);
      await Swal.fire({
        title: "Error al actualizar estado",
        icon: "error",
        text: "No se pudo completar la acción",
      });
    }
  };

  const handleRefreshDiscounts = () => setRefresh((prev) => !prev);
  return (
    <div className={styles.containerOrders}>
      <div className={styles.header}>
        <h2>Gestionar Pedidos</h2>
      </div>
      <div className={styles.contentTable}>
        <div className={styles.headerTable}>
          <div className={styles.contentInput}>
            <div>
              <h4>Filtros:</h4>
            </div>
            <div className={styles.containerInputs}>
              <input
                type="text"
                className={styles.formInput}
                name="codigoSeguimiento"
                placeholder="Código de seguimiento"
                value={filtros.codigoSeguimiento}
                onChange={(e) =>
                  setFiltros((prev) => ({
                    ...prev,
                    codigoSeguimiento: e.target.value,
                  }))
                }
              />

              <input
                className={styles.formInput}
                type="text"
                name="nombreUsuario"
                value={filtros.nombreUsuario}
                placeholder="Nombre de usuario"
                onChange={(e) =>
                  setFiltros((prev) => ({
                    ...prev,
                    nombreUsuario: e.target.value,
                  }))
                }
              />

              <select
                value={filtros.estados[0] || ""}
                className={styles.formSelectFilter}
                onChange={(e) =>
                  setFiltros((prev) => ({ ...prev, estados: [e.target.value] }))
                }
              >
                <option disabled value={[]}>
                  Seleccionar estado
                </option>
                {Object.values(EstadoCompra).map((estado) => (
                  <option key={estado} value={estado}>
                    {estado}
                  </option>
                ))}
              </select>

              <div className={styles.formInputLabel}>
                <label className={styles.label} htmlFor="fechaDesde">
                  Fecha Desde:
                </label>
                <input
                  type="datetime-local"
                  className={styles.formInput}
                  name="fechaDesde"
                  value={filtros.fechaDesde}
                  onChange={(e) =>
                    setFiltros((prev) => ({
                      ...prev,
                      fechaDesde: e.target.value,
                    }))
                  }
                />
              </div>

              <div className={styles.formInputLabel}>
                <label className={styles.label} htmlFor="fechaHasta">
                  Fecha Hasta:
                </label>
                <input
                  type="datetime-local"
                  name="fechaHasta"
                  className={styles.formInput}
                  value={filtros.fechaHasta}
                  onChange={(e) =>
                    setFiltros((prev) => ({
                      ...prev,
                      fechaHasta: e.target.value,
                    }))
                  }
                />
              </div>

              <button
                className={styles.setFilter}
                onClick={fetchFilteredOrders}
              >
                Filtrar
              </button>

              <button
                type="button"
                className={styles.buttonClear}
                onClick={() => {
                  setFiltros({
                    codigoSeguimiento: "",
                    nombreUsuario: "",
                    fechaDesde: "",
                    fechaHasta: "",
                    estados: [],
                    page: 0,
                    size: 10,
                  });
                  setRefresh((prev) => !prev);
                }}
              >
                Limpiar filtros
              </button>
            </div>
          </div>
        </div>

        <table className={styles.table}>
          <thead className={styles.thead}>
            <tr>
              <th>ID</th>
              <th>Cód. Seguimiento</th>
              <th>Fecha compra</th>
              <th>Estado Compra</th>
              <th>Total</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody className={styles.tbody}>
            {pedidos ? pedidos.map((ped) => (
              <tr
                key={ped.id}
                style={{ backgroundColor: colorsItems[ped.estadoCompra] }}
              >
                <td>{ped.id}</td>
                <td>
                  {ped.codigoSeguimiento ? ped.codigoSeguimiento : "Sin código"}
                </td>
                <td>
                  {ped.fechaCompra
                    ? new Date(ped.fechaCompra).toLocaleString()
                    : "Sin fecha"}
                </td>
                <td>
                  <select
                    className={styles.formSelect}
                    value={ped.estadoCompra}
                    onChange={(e) =>
                      handleEstadoChangeAndSendMail(
                        ped,
                        e.target.value as EstadoCompra
                      )
                    }
                  >
                    {Object.values(EstadoCompra).map((estado) => (
                      <option key={estado} value={estado}>
                        {estado}
                      </option>
                    ))}
                  </select>
                </td>
                <td>${ped.total}</td>
                <td>
                  <button
                    title="Editar código de seguimiento"
                    className={styles.buttonEdit}
                    onClick={() => handleEditCod(ped)}
                  >
                    <MdModeEdit size={22} />
                  </button>
                </td>
              </tr>
            )): <p>No hay pedidos disponibles</p>}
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
        <ModalTrackingCod
          order={pedidoSeleccionado || undefined}
          onSuccess={handleRefreshDiscounts}
          closeModal={() => setModal(false)}
        />
      )}
    </div>
  );
};

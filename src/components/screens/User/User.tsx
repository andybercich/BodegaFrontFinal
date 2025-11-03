import { useEffect, useState } from "react";
import { useUserStore } from "../../../store/storeUser";
import { Footer } from "../../ui/Footer/Footer";
import { Header } from "../../ui/Headers/Header/Header";
import styles from "./User.module.css";
import type { IOrderBuyDTO } from "../../../types/TypesUi/IOrderBuy";
import { ContainerDirecciones } from "../../ui/Containers/ContainerDirecciones/ContainerDirecciones";
import { ModalDirecciones } from "../../ui/Modals/ModalDirecciones/ModalDirecciones";
import { FaRegEdit } from "react-icons/fa";
import { ModalDataUser } from "../../ui/Modals/ModalDataUser/ModalDataUser";
import { ModalDetalleCompra } from "../../ui/Modals/ModalDetalleCompra/ModalDetalleCompra";
import { Pagination } from "../../ui/Pagination/Pagination";
import { CardMobileCompras } from "../../ui/Cards/CardMobileCompras/CardMobileCompras";
import { CompraService } from "../../../services/CompraService/compraService";

export const User = () => {
  const { user } = useUserStore();
  const direcciones = user?.direcciones || [];
  const [detalleCompra, setDetalleCompra] = useState<IOrderBuyDTO | null>(null);
  const [compra, setCompras] = useState<IOrderBuyDTO[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(5);
  const [createDirection, setCreateDirection] = useState(false);
  const [editData, setEditData] = useState(false);

  const totalPages = Math.ceil(compra.length / pageSize);
  const comprasPaginadas = compra.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => {
    const fetchPedidos = async () => {
      try {
        if (user) {
          setCompras(
            await CompraService.getComprasByUser().then((res) => res.data)
          );
        }
      } catch (error) {
        console.error(error);
        // Swal.fire({
        //   icon: "error",
        //   title: "Error",
        //   text: "No se cargaron correctamente las compras del usuario",
        // });
      }
    };

    fetchPedidos();
  }, [user]);

  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={styles.containerTittle}>
          <h2 className={styles.tittle}>Mi Cuenta</h2>
        </div>

        <div className={styles.containerData}>
          <div className={styles.containerTittleData}>
            <h3 className={styles.tittleData}>Detalles de la cuenta</h3>
          </div>

          <p>
            Titular de la cuenta: <strong>{user?.nombre}</strong>
            <button
              style={{
                background: "transparent",
                border: "none",
                cursor: "pointer",
                color: "#94a728",
                fontSize: 20,
                marginLeft: "5px",
              }}
              onClick={() => setEditData(true)}
            >
              <FaRegEdit />
            </button>
            <br />
            Dni: <strong>{user?.dni}</strong>
            <button
              style={{
                background: "transparent",
                border: "none",
                cursor: "pointer",
                color: "#94a728",
                fontSize: 20,
                marginLeft: "5px",
              }}
              onClick={() => setEditData(true)}
            >
              <FaRegEdit />
            </button>
          </p>

          <ContainerDirecciones direcciones={direcciones} />
          <div className={styles.containerButton}>
            <button
              onClick={() => setCreateDirection(true)}
              className={styles.saveButton}
            >
              Guardar nueva direccion
            </button>
          </div>
        </div>

        <div className={styles.containerPedidos}>
          <div className={styles.containerTitlePedidos}>
            <h3 className={styles.tittlePedidos}>Historial de compras</h3>
          </div>

          <div className={styles.containerItems}>
            {compra && compra.length > 0 ? (
              <>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Cód. Seguimiento</th>
                      <th>Fecha</th>
                      <th>Estado</th>
                      <th>Total</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {comprasPaginadas.map((c) => (
                      <tr key={c.id}>
                        <td>
                          {c.codigoSeguimiento === ""
                            ? "No disponible"
                            : c.codigoSeguimiento}
                        </td>
                        <td>
                          {c.fechaCompra
                            ? new Date(c.fechaCompra).toLocaleDateString()
                            : "No encontrado"}
                        </td>
                        <td>{c.estadoCompra}</td>
                        <td>${c.total}</td>
                        <td>
                          <button
                            className={styles.button}
                            onClick={() => setDetalleCompra(c)}
                          >
                            Ver Detalle
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className={styles.mobileCards}>
                  {comprasPaginadas.map((compra) => (
                    <CardMobileCompras
                      key={compra.id}
                      compra={compra}
                      onVerDetalle={setDetalleCompra}
                    />
                  ))}
                </div>

                <div className={styles.pagination}>
                  <Pagination
                    page={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                  />
                </div>
              </>
            ) : (
              <div className={styles.noCompras}>
                <h2>No hay compras registradas</h2>
              </div>
            )}
          </div>
        </div>
      </div>

      {editData && <ModalDataUser user={user!} onClose={setEditData} />}
      {createDirection && <ModalDirecciones onClose={setCreateDirection} />}
      {detalleCompra ? (
        <ModalDetalleCompra compra={detalleCompra} onClose={setDetalleCompra} />
      ) : null}
      <Footer />
    </>
  );
};

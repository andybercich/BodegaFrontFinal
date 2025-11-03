import { useState, type FC } from "react";
import { FaTimes, FaExclamationTriangle } from "react-icons/fa";
import styles from "./ModaleDetalleCompra.module.css";
import type { IOrderBuyDTO } from "../../../../types/TypesUi/IOrderBuy";
import { ModalProblemaOrden } from "../ModalProblemaOrden/ModalProblemaOrden";

interface IModalDetalleCompraProps {
  compra: IOrderBuyDTO;
  onClose: React.Dispatch<React.SetStateAction<IOrderBuyDTO | null>>;
}

export const ModalDetalleCompra: FC<IModalDetalleCompraProps> = ({
  compra,
  onClose,
}) => {
  const [problem, setProblem] = useState(false);

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2 className={styles.tittle}>Detalle de la Compra</h2>

        <div className={styles.info}>
          <p>
            <strong>Código de Seguimiento:</strong> {compra.codigoSeguimiento}
          </p>
          <p>
            <strong>Fecha:</strong>{" "}
            {compra.fechaCompra
              ? new Date(compra.fechaCompra).toLocaleDateString()
              : "No disponible"}
          </p>
          <p>
            <strong>Estado:</strong> {compra.estadoCompra}
          </p>
          <p>
            <strong>Total:</strong> ${compra.total}
          </p>
        </div>

        <div className={styles.detalles}>
          <h3>Productos</h3>

          {/* Tabla para Desktop */}
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Producto</th>
                <th>Cantidad</th>
                <th>Precio Unit.</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {compra.detalles.map((d) => (
                <tr key={d.id}>
                  <td>{d.producto.nombre}</td>
                  <td>{d.cantidad}</td>
                  <td>${d.precioUnitario}</td>
                  <td>${d.cantidad * d.precioUnitario}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Cards para Móvil */}
          <div className={styles.mobileProducts}>
            {compra.detalles.map((d) => (
              <div key={d.id} className={styles.productCard}>
                <div className={styles.productRow}>
                  <span className={styles.productLabel}>Producto:</span>
                  <span className={styles.productValue}>
                    {d.producto.nombre}
                  </span>
                </div>
                <div className={styles.productRow}>
                  <span className={styles.productLabel}>Cantidad:</span>
                  <span className={styles.productValue}>{d.cantidad}</span>
                </div>
                <div className={styles.productRow}>
                  <span className={styles.productLabel}>Precio Unitario:</span>
                  <span className={styles.productValue}>
                    ${d.precioUnitario}
                  </span>
                </div>
                <div className={styles.productRow}>
                  <span className={styles.productLabel}>Subtotal:</span>
                  <span className={styles.productValue}>
                    ${d.cantidad * d.precioUnitario}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.buttons}>
          <button className={styles.closeButton} onClick={() => onClose(null)}>
            <FaTimes /> Cerrar
          </button>
          <button
            className={styles.problemButton}
            onClick={() => setProblem(true)}
          >
            <FaExclamationTriangle /> Problemas con este envío
          </button>
        </div>
      </div>
      {problem && (
        <ModalProblemaOrden ordenCompra={compra} onClose={setProblem} />
      )}
    </div>
  );
};

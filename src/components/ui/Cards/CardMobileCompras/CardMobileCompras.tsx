import type { FC } from "react";
import styles from "./CardMobileCompras.module.css";
import type { IOrderBuyDTO } from "../../../../types/TypesUi/IOrderBuy";

interface IProps {
  compra: IOrderBuyDTO;
  onVerDetalle: (compra: IOrderBuyDTO) => void;
}

export const CardMobileCompras: FC<IProps> = ({ compra, onVerDetalle }) => {
  return (
    <div className={styles.mobileCard}>
      <div className={styles.cardRow}>
        <span className={styles.cardLabel}>Cód. Seguimiento:</span>
        <span className={styles.cardValue}>{compra.codigoSeguimiento}</span>
      </div>
      <div className={styles.cardRow}>
        <span className={styles.cardLabel}>Fecha:</span>
        <span className={styles.cardValue}>
          {compra.fechaCompra
            ? new Date(compra.fechaCompra).toLocaleDateString()
            : "No encontrado"}
        </span>
      </div>
      <div className={styles.cardRow}>
        <span className={styles.cardLabel}>Estado:</span>
        <span className={styles.cardValue}>{compra.estadoCompra}</span>
      </div>
      <div className={styles.cardRow}>
        <span className={styles.cardLabel}>Total:</span>
        <span className={styles.cardValue}>${compra.total}</span>
      </div>
      <div className={styles.cardRow}>
        <button className={styles.button} onClick={() => onVerDetalle(compra)}>
          Ver Detalle
        </button>
      </div>
    </div>
  );
};

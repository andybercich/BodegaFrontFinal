import { useNavigate } from "react-router";
import { useCarritoStore } from "../../../../store/storeCarrito";
import { useEffect } from "react";
import styles from "./SuccesfulPayment.module.css";

export const SuccessfulPayment = () => {
  const navigate = useNavigate();
  const cleanCart = useCarritoStore((prev) => prev.setProductos);

  useEffect(() => {
    cleanCart([]);
  }, []);

  return (
    <div className={styles.containerMain}>
      <div className={styles.container}>
        <h2 className={styles.title}>Gracias por tu compra</h2>
        <p className={styles.textStatePay}>
          Tu pago fue procesado correctamente.
        </p>
        <button className={styles.button} onClick={() => navigate("/")}>
          Volver al inicio
        </button>
      </div>
    </div>
  );
};

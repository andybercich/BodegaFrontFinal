import { useEffect } from "react";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import styles from "./FailedPayment.module.css";

export const FailedPayment = () => {
  const navigate = useNavigate();

  useEffect(() => {
    Swal.fire({
      title: "Pago fallido",
      icon: "error",
      text: "No se pudo procesar el pago",
    });
  }, []);

  return (
    <div className={styles.containerMain}>
      <div className={styles.container}>
        <h2 className={styles.title}>Pago fallido</h2>
        <p className={styles.textStatePay}>
          Hubo un error al procesar tu compra. Por favor, intentá nuevamente.
        </p>
        <button className={styles.button} onClick={() => navigate("/cart")}>
          Volver al carrito
        </button>
      </div>
    </div>
  );
};

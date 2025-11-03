import { useEffect } from "react";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import styles from "./PendingPayment.module.css";

export const PendingPayment = () => {
  const navigate = useNavigate();

  useEffect(() => {
    Swal.fire({
      title: "Pago pendiente",
      text: "Tu pago está en proceso de revisión",
      icon: "info",
    });
  }, []);

  return (
    <div className={styles.containerMain}>
      <div className={styles.container}>
        <h2 className={styles.title}>Pago pendiente</h2>
        <p className={styles.textStatePay}>
          Estamos esperando la confirmación de tu pago.
        </p>
        <button className={styles.button} onClick={() => navigate("/")}>
          Volver al inicio
        </button>
      </div>
    </div>
  );
};

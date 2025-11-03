import styles from "./RedirectionOverlay.module.css";
export const RedirectionOverlay = () => {
  return (
    <div className={styles.overlay}>
      <img src="/logo/LogoMP.png" alt="Mercado Pago" className={styles.logo} />
      <p className={styles.texto}>Redirigiendo a Mercado Pago...</p>
    </div>
  );
};

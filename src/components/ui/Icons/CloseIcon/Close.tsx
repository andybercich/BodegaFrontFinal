import styles from "./Close.module.css";

interface IClose {
  close: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Close = ({ close }: IClose) => {
  return (
    <span
      title="Cerrar"
      onClick={() => {
        close(false);
      }}
      className={`material-symbols-outlined ${styles.icono}`}
    >
      close
    </span>
  );
};

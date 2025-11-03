import { FaArrowLeft } from "react-icons/fa";
import styles from "./HeaderAdmin.module.css";
import { useNavigate } from "react-router";

export const HeaderAdmin = () => {
  const navigate = useNavigate();

  return (
    <header className={styles.header}>
      <div className={styles.contentHeader}>
        <div className={styles.containerArrow}>
          <button
            className={styles.buttonArrow}
            onClick={() => {
              navigate("/home");
            }}
          >
            <FaArrowLeft size={22} />
          </button>
        </div>

        <div className={styles.containerTittle}>
          <h2 className={styles.tittleAdmin}>Administrador</h2>
        </div>
      </div>
    </header>
  );
};

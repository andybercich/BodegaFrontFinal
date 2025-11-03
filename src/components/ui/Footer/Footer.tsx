import styles from "./Footer.module.css";
import { BsInstagram } from "react-icons/bs";
import { FaFacebookF, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.containerData}>
          <div className={styles.containerLinks}>
            <Link to="/home" className={styles.text}>
              Home
            </Link>
            <Link to="/contact" className={styles.text}>
              Contacto
            </Link>
            <Link to="/information" className={styles.text}>
              Información
            </Link>
            <Link to="/products" className={styles.text}>
              Productos
            </Link>
          </div>

          <div className={styles.contentLogo}>
            <img src="/logo/LogoFooter.png" alt="Bodega Tierra Noble" />
          </div>

          <div className={styles.contentIcons}>
            <BsInstagram className={styles.icon} size={22} />
            <FaFacebookF className={styles.icon} size={22} />
            <FaYoutube className={styles.icon} size={26} />
          </div>
        </div>

        <div className={styles.containerMsj}>
          <p>
            © Bodega Tierra Noble | Prohibida la venta de alcohol a menores de
            18 años
          </p>
        </div>
      </div>
    </footer>
  );
};

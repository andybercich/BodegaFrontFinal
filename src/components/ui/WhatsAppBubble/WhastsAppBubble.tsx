import { FaWhatsapp } from "react-icons/fa";
import styles from "./WhastsAppBubble.module.css";

export const WhastsAppBubble = () => {
  return (
    <a
      href="https://wa.me/5492634717286?text=Hola%2C%20quisiera%20hablar%20con%20alguien%20para%20m%C3%A1s%20informaci%C3%B3n."
      target="_blank"
      rel="noopener noreferrer"
      className={styles.whatsappBubble}
    >
      <FaWhatsapp size={30} />
    </a>
  );
};

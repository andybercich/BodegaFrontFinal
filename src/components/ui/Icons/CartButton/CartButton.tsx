import { useState, type FC } from "react";
import { FiShoppingCart, FiCheck } from "react-icons/fi";
import styles from "./CartButton.module.css";

interface Props {
  onClick?: () => void;
}

export const CartButton: FC<Props> = ({ onClick }) => {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    if (onClick) onClick();
    setClicked(true);
    setTimeout(() => setClicked(false), 1000);
  };
  return (
    <span className={styles.cartBtn} onClick={handleClick}>
      <span
        title="Añadir al carrito"
        className={`${styles.icon} ${clicked ? styles.check : styles.cart}`}
      >
        {clicked ? <FiCheck size={28} /> : <FiShoppingCart size={28} />}
      </span>
    </span>
  );
};

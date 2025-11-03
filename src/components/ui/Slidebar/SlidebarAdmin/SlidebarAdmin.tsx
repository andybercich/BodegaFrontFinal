import { BiMenu, BiUser } from "react-icons/bi";
import styles from "./SlidebarAdmin.module.css";
import { FiShoppingBag, FiShoppingCart } from "react-icons/fi";
import { RiArticleLine } from "react-icons/ri";
import type { FC } from "react";
import { MdOutlineLocalOffer } from "react-icons/md";
import { IoIosBarcode } from "react-icons/io";

interface IProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const SlidebarAdmin: FC<IProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className={styles.containerSlidebar}>
      <ul className={styles.list}>
        <li
          className={activeTab === "productos" ? styles.active : ""}
          onClick={() => setActiveTab("productos")}
        >
          <span>
            <FiShoppingCart size={24} />
          </span>
          Productos
        </li>

        <li
          className={activeTab === "articulos" ? styles.active : ""}
          onClick={() => setActiveTab("articulos")}
        >
          <span>
            <RiArticleLine size={24} />
          </span>
          Artículos
        </li>

        <li
          className={activeTab === "categorias" ? styles.active : ""}
          onClick={() => setActiveTab("categorias")}
        >
          <span>
            <BiMenu size={26} />
          </span>
          Categorías
        </li>

        <li
          className={activeTab === "usuarios" ? styles.active : ""}
          onClick={() => setActiveTab("usuarios")}
        >
          <span>
            <BiUser size={26} />
          </span>
          Usuarios
        </li>

        <li
          className={activeTab === "descuentos" ? styles.active : ""}
          onClick={() => setActiveTab("descuentos")}
        >
          <span>
            <MdOutlineLocalOffer size={24} />
          </span>
          Descuentos
        </li>
        <li
          className={activeTab === "pedidos" ? styles.active : ""}
          onClick={() => setActiveTab("pedidos")}
        >
          <span>
            <FiShoppingBag size={24} />
          </span>
          Pedidos
        </li>
        <li
          className={activeTab === "codigos" ? styles.active : ""}
          onClick={() => setActiveTab("codigos")}
        >
          <span>
            <IoIosBarcode size={24} />
          </span>
          Códigos
        </li>
      </ul>
    </div>
  );
};

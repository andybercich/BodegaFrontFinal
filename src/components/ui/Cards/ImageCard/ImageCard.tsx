import type { FC } from "react";
import type { Imagen } from "../../../../types/Images/Imagen";
import styles from "./ImageCard.module.css";
import { HiOutlineTrash } from "react-icons/hi";
import { FiRefreshCw } from "react-icons/fi";
import { MdModeEdit } from "react-icons/md";

interface IProps {
  imagen: Imagen;
  onDelete: (id: number) => void;
  onActivate: (id: number) => void;
  onEdit: (imagen: Imagen) => void;
}

export const ImageCard: FC<IProps> = ({
  imagen,
  onDelete,
  onActivate,
  onEdit,
}) => {
  return (
    <div
      key={imagen.id}
      className={`${styles.cuadroImagen} ${
        imagen.estado ? "" : styles.imgNotFound
      }`}
    >
      <div className={styles.imagenActions}>
        {imagen.estado ? (
          <span
            title="Eliminar imagen"
            onClick={() => onDelete(imagen.id!)}
            className={styles.buttonDelete}
          >
            <HiOutlineTrash size={20} />
          </span>
        ) : (
          <span
            title="Reactivar imagen"
            className={styles.buttonActivate}
            onClick={() => onActivate(imagen.id!)}
          >
            <FiRefreshCw size={19} />
          </span>
        )}
        <span
          title="Editar imagen"
          onClick={() => onEdit(imagen)}
          className={styles.buttonEdit}
        >
          <MdModeEdit size={20} />
        </span>
      </div>

      <img src={imagen.url} alt={imagen.alt} />
    </div>
  );
};

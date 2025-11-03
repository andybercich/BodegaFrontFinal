import type { FC } from "react";
import styles from "./ProductChildRow.module.css";
import {
  MdModeEdit,
  MdOutlineAddPhotoAlternate,
  MdOutlineLocalOffer,
} from "react-icons/md";
import { FaRegTrashAlt } from "react-icons/fa";
import { FiRefreshCw } from "react-icons/fi";
import type { ProductoDTO } from "../../../../types/Products/Producto";

interface ProductChildRowProps {
  hijo: ProductoDTO;
  onEdit: (producto: ProductoDTO) => void;
  onAddImagen: (producto: ProductoDTO) => void;
  onDelete: (id: number) => void;
  onActivate: (id: number) => void;
  quitarDescuento: (id: number) => void;
}

export const ProductChildRow: FC<ProductChildRowProps> = ({
  hijo,
  onEdit,
  onAddImagen,
  onDelete,
  onActivate,
  quitarDescuento,
}) => {
  return (
    <tr className={styles.childRow} key={hijo.id}>
      <td>{hijo.id}</td>
      <td>{hijo.nombre}</td>
      <td>${hijo.precio}</td>
      <td>{hijo.cantidad}</td>
      <td>{hijo.stock}</td>
      <td>
        {hijo.descuento !== null
          ? `${hijo.descuento?.valor}% OFF`
          : "Sin descuento"}
      </td>
      <td>
        {hijo.estado ? (
          <span className={styles.buttonActivo}>Activo</span>
        ) : (
          <span className={styles.buttonInactivo}>Inactivo</span>
        )}
      </td>
      <td>
        {hijo.descuento && (
          <button
            title="Quitar descuento"
            className={styles.buttonDiscount}
            onClick={() => quitarDescuento(hijo.id!)}
          >
            <MdOutlineLocalOffer size={22} />
          </button>
        )}
        <button
          title="Editar producto"
          className={styles.buttonEdit}
          onClick={() => onEdit(hijo)}
        >
          <MdModeEdit size={22} />
        </button>
        <button
          title="Añadir imagen"
          className={styles.buttonImage}
          onClick={() => onAddImagen(hijo)}
        >
          <MdOutlineAddPhotoAlternate size={22} />
        </button>
        {hijo.estado ? (
          <button
            title="Eliminar producto "
            className={styles.buttonDelete}
            onClick={() => onDelete(hijo.id!)}
          >
            <FaRegTrashAlt size={19} />
          </button>
        ) : (
          <button
            title="Activar producto"
            className={styles.buttonActivate}
            onClick={() => onActivate(hijo.id!)}
          >
            <FiRefreshCw size={19} />
          </button>
        )}
      </td>
    </tr>
  );
};

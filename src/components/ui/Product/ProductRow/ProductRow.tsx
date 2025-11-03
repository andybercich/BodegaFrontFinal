import {
  MdModeEdit,
  MdOutlineAddPhotoAlternate,
  MdOutlineLocalOffer,
} from "react-icons/md";
import type { ProductoDTO } from "../../../../types/Products/Producto";
import styles from "./ProductRow.module.css";
import { IoBagAddOutline } from "react-icons/io5";
import { FaChevronDown, FaChevronUp, FaRegTrashAlt } from "react-icons/fa";
import { FiRefreshCw } from "react-icons/fi";
import { ProductChildRow } from "../ProductChildRow/ProductChildRow";

interface ProductRowProps {
  prod: ProductoDTO;
  expandedParents: number[];
  productosHijos: { [padreId: number]: ProductoDTO[] };
  toggleHijos: (idPadre: number) => void;
  handleEdit: (product: ProductoDTO) => void;
  handleAddImagen: (product: ProductoDTO) => void;
  handleAddProductHijo: (product: ProductoDTO) => void;
  handleDelete: (idProduct: number) => void;
  activateProduct: (idProduct: number) => void;
  quitarDescuento: (idProduct: number) => void;
}

export const ProductRow = ({
  prod,
  expandedParents,
  productosHijos,
  toggleHijos,
  handleEdit,
  handleAddImagen,
  handleAddProductHijo,
  handleDelete,
  activateProduct,
  quitarDescuento,
}: ProductRowProps) => {
  return (
    <>
      <tr key={prod.id}>
        <td>{prod.id}</td>
        <td>{prod.nombre}</td>
        <td>${prod.precio}</td>
        <td>{prod.cantidad}</td>
        <td>{prod.stock}</td>
        <td>
          {prod.descuento !== null
            ? `${prod.descuento?.valor}% OFF`
            : "Sin descuento"}
        </td>
        <td>
          {prod.estado ? (
            <span className={styles.buttonActivo}>Activo</span>
          ) : (
            <span className={styles.buttonInactivo}>Inactivo</span>
          )}
        </td>
        <td>
          {prod.descuento && (
            <button
              title="Quitar descuento"
              className={styles.buttonDiscount}
              onClick={() => quitarDescuento(prod.id!)}
            >
              <MdOutlineLocalOffer size={22} />
            </button>
          )}

          <button
            title="Crear producto hijo"
            className={styles.buttonAdd}
            onClick={() => handleAddProductHijo(prod)}
          >
            <IoBagAddOutline size={22} />
          </button>
          <button
            title="Añadir imagen"
            className={styles.buttonImage}
            onClick={() => handleAddImagen(prod)}
          >
            <MdOutlineAddPhotoAlternate size={22} />
          </button>
          <button
            title="Editar producto"
            className={styles.buttonEdit}
            onClick={() => handleEdit(prod)}
          >
            <MdModeEdit size={22} />
          </button>
          {prod.estado ? (
            <button
              title="Eliminar producto"
              className={styles.buttonDelete}
              onClick={() => handleDelete(prod.id!)}
            >
              <FaRegTrashAlt size={19} />
            </button>
          ) : (
            <button
              title="Reactivar producto"
              className={styles.buttonActivate}
              onClick={() => activateProduct(prod.id!)}
            >
              <FiRefreshCw size={19} />
            </button>
          )}
          <button
            title="Mostrar productos hijos"
            className={styles.buttonChevron}
            onClick={() => toggleHijos(prod.id!)}
          >
            {expandedParents.includes(prod.id!) ? (
              <FaChevronUp size={16} />
            ) : (
              <FaChevronDown size={16} />
            )}
          </button>
        </td>
      </tr>
      {expandedParents.includes(prod.id!) &&
        (productosHijos[prod.id!] && productosHijos[prod.id!].length > 0 ? (
          productosHijos[prod.id!].map((hijo) => (
            <ProductChildRow
              key={hijo.id}
              hijo={hijo}
              onEdit={handleEdit}
              onAddImagen={handleAddImagen}
              onActivate={activateProduct}
              onDelete={handleDelete}
              quitarDescuento={quitarDescuento}
            />
          ))
        ) : (
          <tr className={styles.childRow}>
            <td colSpan={8} className={styles.noChildRow}>
              No hay elementos hijos
            </td>
          </tr>
        ))}
    </>
  );
};

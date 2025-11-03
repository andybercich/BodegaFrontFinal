import type { FC } from "react";
import styles from "./ModalCompare.module.css";
import { storeCompareProducts } from "../../../../store/storeCompareProducts";
import { useNavigate } from "react-router";

export interface IProps {
  closeModal: () => void;
}

export const ModalCompare: FC<IProps> = ({ closeModal }) => {
  const products = storeCompareProducts((state) => state.products);
  const deleteProduct = storeCompareProducts((state) => state.deleteProduct);
  const navigate = useNavigate();

  const handleNavigateProduct = (idProduct: number) => {
    navigate(`/product/${idProduct}`);
  };

  return (
    <div className={styles.mainContainer}>
      <div className={styles.containerBody}>
        <div className={styles.containerHeader}>
          <h2>Comparar Productos</h2>
          <span onClick={closeModal}>X</span>
        </div>

        <div className={styles.body}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Acción</th>
                {products.map((producto) => (
                  <td
                    key={`action-${producto.id}`}
                    className={styles.deleteButton}
                  >
                    {" "}
                    <span
                      onClick={() => {
                        deleteProduct(producto.id!);
                      }}
                    >
                      X
                    </span>
                  </td>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Nombre</th>
                {products.map((producto) => (
                  <td key={producto.id}>{producto.nombre}</td>
                ))}
              </tr>

              <tr>
                <th>Imagen</th>
                {products.map((producto) => (
                  <td
                    key={`image-${producto.id}`}
                    className={styles.imagenContainer}
                  >
                    <img
                      src={producto.imagenes?.[0]?.url}
                      alt={producto.nombre}
                    />
                    <p className={styles.onSale}>
                      En oferta ${producto.precio.toLocaleString()}
                    </p>
                    <p
                      className={styles.viewProduct}
                      onClick={() => {
                        handleNavigateProduct(producto.id!);
                      }}
                    >
                      VER PRODUCTO
                    </p>
                  </td>
                ))}
              </tr>

              <tr>
                <th>Descripción</th>
                {products.map((producto) => (
                  <td
                    className={styles.productDescripcion}
                    key={`desc-${producto.id}`}
                  >
                    {producto.descripcion}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

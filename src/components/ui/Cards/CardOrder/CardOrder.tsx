import { type FC } from "react";
import styles from "./CardOrder.module.css";
import { useCarritoStore } from "../../../../store/storeCarrito";
import { Delete } from "../../Icons/DeleteIcon/Delete";
import type { OrderCard } from "../../../../types/TypesUi/OrderCard";

interface Order {
  order: OrderCard;
}

export const CardOrder: FC<Order> = ({ order }) => {
  const precioFinal =
    order.precio * order.cantidad * (1 - (order.descuento || 0) / 100);
  const { updateCantidad, removeProducto } = useCarritoStore();
  const onClickIncrement = () => {
    updateCantidad(order.id, order.cantidad + 1);
  };

  const onClickDecrement = () => {
    updateCantidad(order.id, order.cantidad - 1);
  };

  const onDelete = () => {
    removeProducto(order.id);
  };
  return (
    <div className={styles.mainDiv}>
      <div className={styles.contentImg}>
        {order.imagen ? (
          <img
            className={styles.imageProduct}
            src={order.imagen}
            alt="Imagen del producto"
          />
        ) : (
          <img
            className={styles.imageProduct}
            src="./default/Default.jpg"
            alt="Imagen del producto"
          />
        )}
      </div>

      <div className={styles.contentInformation}>
        <h3>{order.nombre}</h3>
        <div className={styles.quantityContainer}>
          <button style={{ fontSize: "1.5rem" }} onClick={onClickDecrement}>
            -
          </button>
          <p>{order.cantidad}</p>
          <button onClick={onClickIncrement}>+</button>
        </div>

        <div className={styles.contentPrice}>
          {order.descuento && <span>{order.descuento}% Off</span>}
          <p>
            <b>${precioFinal.toFixed(2)}</b>
          </p>
        </div>
        <Delete onDelete={onDelete} />
      </div>
    </div>
  );
};

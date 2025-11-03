import styles from "./CardProduct.module.css";
import { useState, type FC } from "react";
import { FiShoppingCart } from "react-icons/fi";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { TbArrowsShuffle } from "react-icons/tb";
import { BiZoomIn } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import type { ProductoDTO } from "../../../../types/Products/Producto";
import { storeCompareProducts } from "../../../../store/storeCompareProducts";
import { useCarritoStore } from "../../../../store/storeCarrito";
import { parseProductoToOrderCard } from "../../../../types/TypesUi/OrderCard";
import { ModalCompare } from "../../Modals/ModalCompare/ModalCompare";
import { useUserStore } from "../../../../store/storeUser";
import Swal from "sweetalert2";

interface CardProductProps {
  product: ProductoDTO;
}

export const CardProduct: FC<CardProductProps> = ({ product }) => {
  const { isFavorite } = useUserStore();
  const [favorite, setFavorite] = useState<boolean>(
    product.id ? isFavorite(product.id) : false
  );
  const [modalCompare, setModalCompare] = useState<boolean>(false);
  const navigate = useNavigate();

  const onClickZoom = () => {
    navigate(`/product/${product.id}`);
  };
  const addProduct = storeCompareProducts((state) => state.addProduct);
  const { addProducto } = useCarritoStore();
  const firstImagenActiva = product.imagenes?.find((img) => img.estado);

  const heartIcon = favorite ? (
    <FaHeart size={28} color="#d30a04ff" />
  ) : (
    <FaRegHeart size={28} />
  );

  const onAddToCart = (product: ProductoDTO) => {
    if (!product || product.stock === 0) {
      Swal.fire({
        title: "Producto no disponible",
        text: "El producto que intentas agregar no tiene stock disponible",
        icon: "info",
      });
    }
    addProducto(parseProductoToOrderCard(product));
  };

  return (
    <>
      <div className={styles.containerCard}>
        <div className={styles.containerImg}>
          {firstImagenActiva ? (
            <img
              src={firstImagenActiva.url}
              alt={firstImagenActiva.alt || product.nombre}
            />
          ) : (
            <img src="/default/default.jpg" alt="Sin imagen disponible" />
          )}
        </div>

        {product.descuento && (
          <div className={styles.contentDescuento}>
            <span>-{product.descuento.valor}%</span>
          </div>
        )}

        {product.stock === 0 && (
          <div className={styles.agoted}>
            <span>Agotado</span>
          </div>
        )}

        <div className={styles.containerInfo}>
          <div className={styles.containerData}>
            <div className={styles.headerCard}>
              <h4 className={styles.title}>{product.nombre}</h4>
              {product.descuento ? (
                <div className={styles.prices}>
                  <span className={styles.priceLine}>${product.precio}</span>
                  <span className={styles.priceDescuento}>
                    $
                    {product.precio -
                      (product.precio * product.descuento.valor) / 100}
                  </span>
                </div>
              ) : (
                <p className={styles.price}>${product.precio}</p>
              )}
            </div>

            <p className={styles.description}>{product.descripcion}</p>
          </div>

          <div className={styles.containerButtons}>
            <span
              title="Añadir a favoritos"
              onClick={() => {
                setFavorite(!favorite);
                if (favorite && product.id) {
                  useUserStore.getState().removeFavorite(product.id);
                } else {
                  useUserStore.getState().addFavorite(product);
                }
              }}
            >
              {heartIcon}
            </span>
            <span title="Añadir al carrito">
              <FiShoppingCart
                onClick={() => {
                  onAddToCart(product);
                }}
                size={28}
              />
            </span>
            <span title="Ver más">
              <BiZoomIn size={30} onClick={onClickZoom} />
            </span>
            <span
              title="Comparar producto"
              onClick={() => {
                setModalCompare(true);
                addProduct(product);
              }}
            >
              <TbArrowsShuffle size={30} />
            </span>
          </div>
        </div>
      </div>
      {modalCompare && (
        <ModalCompare
          closeModal={() => {
            setModalCompare(false);
          }}
        />
      )}
    </>
  );
};

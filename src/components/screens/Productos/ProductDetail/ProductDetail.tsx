import { useParams } from "react-router-dom";
import style from "./ProductDetail.module.css";
import { useEffect, useState } from "react";
import { TbArrowsShuffle } from "react-icons/tb";
import { storeCompareProducts } from "../../../../store/storeCompareProducts";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import {
  mapProductosToCarouselItems,
  type ProductoDTO,
} from "../../../../types/Products/Producto";
import { useCarritoStore } from "../../../../store/storeCarrito";
import { productoService } from "../../../../services/ProductService/ProductsService";
import { parseProductoToOrderCard } from "../../../../types/TypesUi/OrderCard";
import { Carrusel } from "../../../ui/Carrusel/Carrusel";
import { Item } from "../../../../types/Enums/Item";
import { ModalCompare } from "../../../ui/Modals/ModalCompare/ModalCompare";
import { Footer } from "../../../ui/Footer/Footer";
import type { Imagen } from "../../../../types/Images/Imagen";
import { Header } from "../../../ui/Headers/Header/Header";
import { CartButton } from "../../../ui/Icons/CartButton/CartButton";
import { useUserStore } from "../../../../store/storeUser";
import Swal from "sweetalert2";

export const ProducDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [products, setProducts] = useState<ProductoDTO[]>([]);
  const [imagen, setImagen] = useState<Imagen>();
  const { addProductoCantidad } = useCarritoStore();
  const [modalCompare, setModalCompare] = useState<boolean>(false);
  const [product, setProduct] = useState<ProductoDTO | null>(null);
  const { isFavorite, addFavorite, removeFavorite } = useUserStore();
  const imagenes = product?.imagenes ?? [];
  const [cantidad, setCantidad] = useState(0);
  const addProduct = storeCompareProducts((state) => state.addProduct);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    fetchProducts();
    if (imagenes && imagenes.length > 0) {
      setImagen(imagenes[0]);
    }
  }, [id]);

  useEffect(() => {
    if (product) {
      setCantidad(product.stock === 0 ? 0 : 1);
    }
  }, [product]);

  const fetchProducts = async () => {
    try {
      const product = await productoService.getById(Number(id));
      setProduct(product);

      if (product.imagenes && product.imagenes.length > 0) {
        const primeraActiva =
          product.imagenes.find((img) => img.estado) ?? product.imagenes[0];
        setImagen(primeraActiva);
      }

      const relatedProducts =
        await productoService.getProductsConectedByCategory(product.id!);
      setProducts(relatedProducts);
    } catch (error) {
      console.error("Error fetching related products:", error);
    }
  };

  const onClickIncrement = () => {
    setCantidad((prev) => Math.min(prev + 1, product?.stock!));
  };
  const onClickDecrement = () => {
    setCantidad((prev) =>
      Math.max(prev - 1, product && product.stock > 0 ? 1 : 0)
    );
  };

  const onAddToCart = () => {
    if (!product || product.stock === 0 || cantidad === 0) {
      Swal.fire({
        title: "Producto no disponible",
        text: "El producto que intentas agregar no tiene stock disponible",
        icon: "info",
      });
    }
    addProductoCantidad(parseProductoToOrderCard(product!), cantidad);
  };

  const handleChangeImage = (img: Imagen) => {
    setFade(true);
    setTimeout(() => {
      setImagen(img);
      setFade(false);
    }, 350);
  };

  const toggleFavorito = () => {
    if (!product) return;

    if (isFavorite(product.id!)) {
      removeFavorite(product.id!);
    } else {
      addFavorite(product);
    }
  };
  return (
    <>
      <Header />

      <div className={style.mainDiv}>
        {product && (
          <>
            <div className={style.productContainer}>
              <div className={style.divImages}>
                <div className={style.otherImages}>
                  {imagenes
                    .filter((img) => img.estado)
                    .map((img, index) => {
                      const keyId = img.id ?? `index-${index}`;
                      return img.id !== imagen?.id ? (
                        <img
                          key={`thumb-${keyId}`}
                          src={img.url}
                          alt={img.alt}
                          className={style.thumbnailImage}
                          onClick={() => handleChangeImage(img)}
                        />
                      ) : (
                        <img
                          key={`selected-${keyId}`}
                          src={img.url}
                          alt={img.alt}
                          className={style.selectedThumbnailImage}
                          onClick={() => setImagen(img)}
                        />
                      );
                    })}
                </div>

                <img
                  src={imagen?.url}
                  alt={imagen?.alt ?? "Imagen del producto"}
                  className={`${style.mainImage} ${
                    fade ? style["fade-out"] : ""
                  }`}
                />
              </div>

              <div className={style.information}>
                <h2 className={style.productName}>{product.nombre}</h2>
                {product.stock === 0 && (
                  <div className={style.agoted}>
                    <span>Agotado</span>
                  </div>
                )}

                <br />
                {product.descuento ? (
                  <div className={style.productDiscountPrice}>
                    <div className={style.originalPrice}>
                      <span className={style.price}>${product.precio}</span>{" "}
                      <span className={style.totalOff}>
                        {product.descuento.valor}%Off
                      </span>
                    </div>
                    <span className={style.finalPrice}>
                      $
                      {product.precio -
                        (product.precio * product.descuento.valor) / 100}
                    </span>
                  </div>
                ) : (
                  <h2 className={style.productPrice}>${product.precio}</h2>
                )}
                <br />
                <p className={style.productDescription}>
                  {product.descripcion}
                </p>
                <br />
                <p>Disponibilidad: {product.stock}</p>
                <br />
                <div className={style.quantityContainer}>
                  <button
                    style={{ fontSize: "1.5rem" }}
                    onClick={onClickDecrement}
                  >
                    -
                  </button>
                  <p>{cantidad}</p>
                  <button onClick={onClickIncrement}>+</button>
                  <CartButton onClick={onAddToCart} />
                  <span
                    title="Comparar producto"
                    onClick={() => {
                      setModalCompare(true);
                      addProduct(product);
                    }}
                  >
                    <TbArrowsShuffle size={30} />
                  </span>
                  <span title="Añadir a favorito" onClick={toggleFavorito}>
                    {product && isFavorite(product.id!) ? (
                      <FaHeart size={28} color="#d30a04ff" />
                    ) : (
                      <FaRegHeart size={28} />
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className={style.otherProducts}>
              <div className={style.containerTittle}>
                <h3>Productos relacionados</h3>
              </div>
              {products && products.length > 0 && (
                <Carrusel
                  item={Item.Productos}
                  items={mapProductosToCarouselItems(products)}
                />
              )}
            </div>
          </>
        )}
      </div>
      {modalCompare && (
        <ModalCompare
          closeModal={() => {
            setModalCompare(false);
          }}
        />
      )}
      <Footer />
    </>
  );
};

import { Footer } from "../../ui/Footer/Footer";
import styles from "./ShoppingCart.module.css";
import { useCarritoStore } from "../../../store/storeCarrito";
import type { IOrderBuy } from "../../../types/TypesUi/IOrderBuy";
import { Header } from "../../ui/Headers/Header/Header";
import { CardOrder } from "../../ui/Cards/CardOrder/CardOrder";
import { CompraService } from "../../../services/CompraService/compraService";
import { MercadoPagoService } from "../../../services/MercadoPagoService/MercadoPagoService";
import {
  mapCartItemsToMercadoPago,
  type AplicarCodigo,
} from "../../../types/ItemsCart/ItemCarrito";
import { useState } from "react";
import { RedirectionOverlay } from "../../ui/RedirectionOverlay/RedirectionOverlay";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../../../store/storeUser";
import { FaUser } from "react-icons/fa";
import type { Direction } from "../../../types/Directions/Direction";
import Swal from "sweetalert2";
import { CodDiscountService } from "../../../services/CodDiscountService/CodDiscountService";
export const ShoppingCart = () => {
  const [loadingRedirect, setLoadingRedirect] = useState<boolean>(false);
  const { productos, getTotal } = useCarritoStore();
  const [direccionSelect, setDireccionSelect] = useState<Direction>();
  const [stringCodigo, setstringCodigo] = useState<string>("");
  const [codigoDescuento, setCodigoDescuento] = useState<AplicarCodigo>();
  const navigate = useNavigate();
  const { user } = useUserStore();
  
  const handleAplicar = async () => {
  Swal.fire({
    title: "Aplicando código...",
    text: "Por favor espera un momento",
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading();
    },
  });

  try {
    const response = await CodDiscountService.aplicarCodigo({
      codigoDescuento: stringCodigo,
      idUsuario: user?.id!,
    });
    if (response.status === 200 && response.data) {
      await Swal.fire({
        icon: "success",
        title: "¡Código aplicado!",
        html: `Se aplicó un <b>${response.data.porcentajeDescuento}%</b> de descuento.`,
        confirmButtonColor: "#3085d6",
      });
      setCodigoDescuento(response.data);
    } else if (response.status === 450) {
      await Swal.fire({
        icon: "error",
        title: "No se pudo aplicar el código",
        text: typeof response.data === "string" 
          ? response.data 
          : "El código no puede ser aplicado.",
        confirmButtonColor: "#d33",
      });
    } else {
      await Swal.fire({
        icon: "info",
        title: "Sin cambios",
        text: "El código no generó ningún descuento.",
        confirmButtonColor: "#3085d6",
      });
    }
  } catch (error: any) {

    await Swal.fire({
      icon: "error",
      title: "Algo salió mal",
      text: "Ocurrió un error inesperado al aplicar el código. Revisa que sea correcto e inténtalo nuevamente.",
      confirmButtonColor: "#d33",
    });
    console.error("Error aplicando código:", error);
  }
};

const handleCheckout = async () => {
  try {
    if (!direccionSelect || !user) {
      alert("Por favor, selecciona una dirección de envío.");
      return;
    }

    const payload: IOrderBuy = {
      direccionEnvio: direccionSelect,
      estadoCompra: "PAGOPENDIENTE",
      total: getTotal(),
      usuario: { id: user.id },
      detalles: productos.map((p) => ({
        cantidad: p.cantidad,
        precioUnitario: p.precio,
        producto: { id: p.id },
      })),
      codigoDescuento: codigoDescuento
        ? { id: codigoDescuento.idCodigo }
        : undefined,
    };

    console.log("Compra JSON:", JSON.stringify(payload, null, 2));

    let idCompra: number | undefined;
    try {
      const nuevaCompra = await CompraService.create(payload);
      idCompra = nuevaCompra.id;
      console.log(" Compra creada:", nuevaCompra);
    } catch (error) {
      console.error("Error creando la compra:", error);
      return;
    }

    setLoadingRedirect(true);
    const itemsMP = mapCartItemsToMercadoPago(productos);

    console.log("Items para Mercado Pago:", itemsMP);

    const exito = await MercadoPagoService.handlePagar(
      itemsMP,idCompra,
      codigoDescuento ? codigoDescuento.idCodigo : undefined
    );

    if (exito) {
      console.log("Usuario redirigido al checkout de Mercado Pago");
    } else {
      console.warn(" No se pudo redirigir al checkout de Mercado Pago");
      setLoadingRedirect(false);
    }
  } catch (error) {
    console.error("Error general en handleCheckout:", error);
    setLoadingRedirect(false);
  }
};


  const calcularTotalConDescuento = (): {
    total: number;
    descuento: number;
  } => {
    const totalBruto = getTotal();
    let descuento = 0;

    if (codigoDescuento) {
      descuento = totalBruto * (codigoDescuento.porcentajeDescuento / 100);

      if (codigoDescuento.tope && descuento > codigoDescuento.tope) {
        descuento = codigoDescuento.tope;
      }
    }

    const totalFinal = totalBruto - descuento;

    return {
      total: parseFloat(totalFinal.toFixed(2)),
      descuento: parseFloat(descuento.toFixed(2)),
    };
  };

  return (
    <>
      <Header />
      <div className={styles.main}>
        <div className={styles.mainContainer}>
          <div className={styles.productsContainer}>
            <div className={styles.titleContainer}>
              <h3>Carrito de Compras</h3>
            </div>

            <div className={styles.productsList}>
              {productos && productos.length > 0 ? (
                productos.map((order) => (
                  <CardOrder key={order.id} order={order} />
                ))
              ) : (
                <p>El carrito está vacío</p>
              )}
            </div>
          </div>
          <div className={styles.summaryContainer}>
            <h2 className={styles.summaryTitle}>Resumen de compra</h2>

            <div className={styles.infoBuyContainer}>
              <p className={styles.totalProducts}>
                <span>Productos ({productos.length})</span>

                <span>${getTotal()}</span>
              </p>
              <hr />
              <p className={styles.totalRow}>
                {codigoDescuento ? (
                  <p className={styles.totalWithDiscount}>
                    Total:{" "}
                    <span className={styles.totalWithoutDiscount}>
                      ${getTotal()} - ${calcularTotalConDescuento().descuento}{" "}
                    </span>{" "}
                    = ${calcularTotalConDescuento().total}
                  </p>
                ) : (
                  <b>${getTotal()}</b>
                )}
              </p>
            </div>
            {user ? (
              <>
                <div className={styles.directionContainer}>
                  <h4>Dirección</h4>
                  {user && user.direcciones && user.direcciones.length > 0 ? (
                    <div className={styles.directionsList}>
                      {user.direcciones.map((dir) => (
                        <div
                          key={dir.id}
                          onClick={() => setDireccionSelect(dir)}
                          className={`${styles.directionItem} ${
                            direccionSelect?.id === dir.id
                              ? styles.directionItemSelected
                              : ""
                          }`}
                        >
                          <p>
                            <strong>Provincia:</strong> {dir.provincia}
                          </p>
                          <p>
                            <strong>Localidad:</strong> {dir.localidad}
                          </p>
                          <p>
                            <strong>Calle:</strong> {dir.calle} {dir.numero}
                          </p>
                          <p>
                            <strong>Código Postal:</strong> {dir.codigoPostal}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className={styles.directionsUser}>
                      No hay direcciones registradas.
                    </p>
                  )}

                  <button
                    className={styles.buttonNewDirection}
                    onClick={() => navigate("/user")}
                  >
                    + Agregar nueva dirección
                  </button>
                </div>

                <div className={styles.inputContainer}>
                  <input
                    value={stringCodigo}
                    onChange={(e) => setstringCodigo(e.target.value)}
                    type="text"
                    min={4}
                    max={15}
                    placeholder="Código Promocional"
                  ></input>
                  <button
                    onClick={() => handleAplicar()}
                    className={styles.buttonApplyCode}
                  >
                    Aplicar
                  </button>
                </div>

<button
  className={styles.buttonConfirmed}
  onClick={async () => {

                    await handleCheckout();
                  }}
                >
                  Confirmar compra
                </button>
              </>
            ) : (
              <button
                className={styles.buttonCheckout}
                onClick={() => navigate("/login")}
              >
                Iniciar sesión para pagar
                <FaUser className={styles.iconUser} />
              </button>
            )}
          </div>
        </div>
      </div>

      {loadingRedirect && <RedirectionOverlay />}
      <Footer />
    </>
  );
};

import axios from "axios";
import type { ItemCarrito } from "../../types/ItemsCart/ItemCarrito";
import Swal from "sweetalert2";

const API_URL = import.meta.env.VITE_URL_MERCADOPAGO;

export const MercadoPagoService = {
handlePagar: async (items: ItemCarrito[], idPedido?: number, descuento?: number): Promise<boolean> => {
    //obtenemos el user del localStorage (el autenticado)
    const usuario = JSON.parse(localStorage.getItem("user") || "{}");

    const token = localStorage.getItem("token");

    //Mapea los items a la estructura mínima que tu backend espera (title, quantity, unitPrice).
    const itemsMP = items.map((item) => ({
      codigo: item.codigo,
      title: item.title,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
    }));

    try {
      console.log("Payload que envío a backend:", {
        items: itemsMP,
        email: usuario.mail,
      });

      const response = await axios.post(
        `${API_URL}/crear-preferencia`,
        {
          items: itemsMP,
          email: usuario.mail,
          idCodigo : descuento,
          idPedido: idPedido
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      const initPoint = response.data.init_point; //es la URL que devuelve tu backend para que el usuario pague en Mercado Pago.

      if (!initPoint) {
        throw new Error("init_point no recibido");
      }

      window.location.href = initPoint; //dirige al usuario directamente al Checkout Pro de Mercado Pago.
      return true;
    } catch (error) {
      console.error("Error al iniciar pago:", error);
      Swal.fire("Error", "No se pudo iniciar el pago", "error");
      return false;
    }
  },
};

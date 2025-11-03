import React, { useState, type FC } from "react";
import styles from "./ModalProblema.module.css";
import { FaTimes, FaPaperPlane } from "react-icons/fa";
import { useUserStore } from "../../../../store/storeUser";
import type { IOrderBuyDTO } from "../../../../types/TypesUi/IOrderBuy";
import Swal from "sweetalert2";
import * as Yup from "yup";
import type { ProblemFormDTO } from "../../../../types/TypesUi/ProblemFormDTO";
import { UserService } from "../../../../services/UserService/UserService";
interface ModalProblemaOrdenProps {
  onClose: React.Dispatch<React.SetStateAction<boolean>>;
  ordenCompra: IOrderBuyDTO;
}

export const ModalProblemaOrden: FC<ModalProblemaOrdenProps> = ({
  onClose,
  ordenCompra,
}) => {
  const [mensaje, setMensaje] = useState("");
  const { user } = useUserStore();
  const schema = Yup.object().shape({
    mensaje: Yup.string()
      .required("El mensaje es obligatorio")
      .min(10, "Debe tener al menos 10 caracteres")
      .max(250, "Debe tener como máximo 250 caracteres"),
  });
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await schema.validate({ mensaje });

      const form: ProblemFormDTO = {
        idUser: user?.id!,
        message: mensaje,
        idCompra: ordenCompra.id!,
      };
      console.log(form);

      Swal.fire({
        title: "Enviando mensaje...",
        html: "Por favor espera",
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        },
      });

      const res = await UserService.sendPedidoProblema(form);

      Swal.close();
      Swal.fire({
        icon: "success",
        title: "Mensaje enviado 🎉",
        text: res || "Tu mensaje fue enviado correctamente.",
        confirmButtonColor: "#3085d6",
      });

      onClose(false);
      setMensaje("");
    } catch (err: any) {
      Swal.close();

      if (err.name === "ValidationError") {
        Swal.fire({
          icon: "warning",
          title: "Verifica el mensaje",
          text: err.message,
          confirmButtonColor: "#f39c12",
        });
        return;
      }

      Swal.fire({
        icon: "error",
        title: "Error al enviar",
        text:
          err.response?.data ||
          "No se pudo enviar el mensaje. Intenta nuevamente.",
        confirmButtonColor: "#d33",
      });
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2 className={styles.title}>Reportar un problema con la orden</h2>
        <form onSubmit={handleSubmit}>
          <textarea
            className={styles.inputField}
            placeholder="Describe tu problema..."
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            rows={4}
            required
          />
          <div className={styles.buttons}>
            <button
              type="button"
              className={styles.closeButton}
              onClick={() => onClose(false)}
            >
              <FaTimes /> Cerrar
            </button>
            <button type="submit" className={styles.sendButton}>
              <FaPaperPlane /> Enviar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

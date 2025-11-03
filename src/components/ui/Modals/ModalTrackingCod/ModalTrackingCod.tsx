import { useState, type FC } from "react";
import styles from "./ModalTrackingCod.module.css";
import type {
  IOrderBuy,
  OrderUpdateCod,
} from "../../../../types/TypesUi/IOrderBuy";
import { CompraService } from "../../../../services/CompraService/compraService";
import Swal from "sweetalert2";

interface IProps {
  order?: IOrderBuy;
  onSuccess: () => void;
  closeModal: () => void;
}

export const ModalTrackingCod: FC<IProps> = ({
  order,
  closeModal,
  onSuccess,
}) => {
  const [formValues, setFormValues] = useState<OrderUpdateCod>({
    codigoSeg: order ? order.codigoSeguimiento! : "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await CompraService.updateCodSeguimiento(
        order?.id!,
        formValues.codigoSeg
      );

      await Swal.fire({
        title: "Código de seguimiento añadido",
        icon: "success",
      });

      onSuccess();
      closeModal();
    } catch (error) {
      console.error("Error al actualizar código de seguimiento", error);
      await Swal.fire({
        title: "Error al actualizar código de seguimiento",
        icon: "error",
        text: "No se pudo completar la acción",
      });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2 className={styles.titulo}>Cargar código de seguimiento</h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            className={styles.formInput}
            type="text"
            name="codigoSeg"
            placeholder="Ingrese el código"
            onChange={handleChange}
            value={formValues.codigoSeg}
            required
          />
          <div className={styles.buttonContainer}>
            <button
              className={styles.cancelButton}
              onClick={closeModal}
              type="button"
            >
              Cancelar
            </button>
            <button className={styles.submitButton} type="submit">
              Confirmar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

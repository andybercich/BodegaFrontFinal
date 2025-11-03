import { useState, type FC } from "react";
import type {
  CodDescuento,
  CreateUpdateCodDescuento,
} from "../../../../types/Discounts/CodDescuento";
import styles from "./ModalDiscountCode.module.css";
import { TipoCodigo } from "../../../../types/Enums/TipoCodigo";
import Swal from "sweetalert2";
import { CodDiscountService } from "../../../../services/CodDiscountService/CodDiscountService";
import type { CodDescuentoForm } from "../../../../types/Forms/CodDescuentoForm";

interface IProps {
  codDescuento?: CodDescuento;
  onSuccess: () => void;
  closeModal: () => void;
}

export const ModalDiscountCode: FC<IProps> = ({
  codDescuento,
  closeModal,
  onSuccess,
}) => {
  const [formValues, setFormValues] = useState<CodDescuentoForm>({
    codigo: codDescuento ? codDescuento.codigo : "",
    fechaInicio: codDescuento
      ? new Date(codDescuento.fechaInicio).toISOString().split("T")[0]
      : "",
    fechaFin: codDescuento
      ? new Date(codDescuento.fechaFin).toISOString().split("T")[0]
      : "",
    tope: codDescuento ? codDescuento.tope : "",
    limiteUsado: codDescuento ? codDescuento.limiteUsado : "",
    porcentajeDescuento: codDescuento ? codDescuento.porcentajeDescuento : "",
    tipoCodigo: codDescuento ? codDescuento.tipoCodigo : "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      let mensaje = "";

      const dto: CreateUpdateCodDescuento = {
        codigo: formValues.codigo,
        fechaInicio: new Date(formValues.fechaInicio),
        fechaFin: new Date(formValues.fechaFin),
        tope: Number(formValues.tope) || 0,
        limiteUsado: Number(formValues.limiteUsado) || 0,
        porcentajeDescuento: Number(formValues.porcentajeDescuento) || 0,
        tipoCodigo: formValues.tipoCodigo,
      };

      if (codDescuento) {
        await CodDiscountService.update(codDescuento.id!, dto);
        mensaje = "Código de descuento editado";
      } else {
        await CodDiscountService.create(dto);
        mensaje = "Código de descuento creado";
      }

      await Swal.fire({
        title: mensaje,
        icon: "success",
      });

      onSuccess();
      closeModal();
    } catch (error) {
      console.error("Error al guardar código de descuento", error);
      await Swal.fire({
        title: "Error al guardar código de descuento",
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
        <h2 className={styles.titulo}>
          {codDescuento
            ? "Editar Código de Descuento"
            : "Crear Código de Descuento"}
        </h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.containerInputs}>
            <div className={styles.formLabel}>
              <label htmlFor="fechaInicio">Fecha de Inicio:</label>

              <input
                className={styles.formInput}
                type="date"
                name="fechaInicio"
                onChange={handleChange}
                value={formValues.fechaInicio}
                required
              />
            </div>

            <div className={styles.formLabel}>
              <label htmlFor="fechaFin">Fecha Fin:</label>

              <input
                className={styles.formInput}
                type="date"
                name="fechaFin"
                onChange={handleChange}
                value={formValues.fechaFin}
                required
              />
            </div>

            <input
              className={styles.formInput}
              type="text"
              name="codigo"
              placeholder="Ingrese el código"
              onChange={handleChange}
              value={formValues.codigo}
              required
            />

            <input
              className={styles.formInput}
              type="number"
              name="tope"
              onChange={handleChange}
              value={formValues.tope}
              placeholder="Ingrese el tope"
              required
            />

            <input
              className={styles.formInput}
              type="number"
              name="limiteUsado"
              onChange={handleChange}
              value={formValues.limiteUsado}
              placeholder="Límite de uso"
              required
            />

            <input
              className={styles.formInput}
              type="number"
              name="porcentajeDescuento"
              onChange={handleChange}
              value={formValues.porcentajeDescuento}
              placeholder="% de descuento"
              required
            />
          </div>

          <select
            className={styles.formSelect}
            name="tipoCodigo"
            value={formValues.tipoCodigo}
            onChange={(e) =>
              setFormValues((prev) => ({
                ...prev,
                tipoCodigo: e.target.value as TipoCodigo,
              }))
            }
          >
            <option disabled value={""}>
              Seleccione un Tipo de Código
            </option>
            {Object.values(TipoCodigo).map((tipoCodigo) => (
              <option
                key={tipoCodigo}
                value={tipoCodigo}
                className={styles.selectOptions}
              >
                {tipoCodigo}
              </option>
            ))}
          </select>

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

import { useEffect, useState, type FC } from "react";
import styles from "./ModalDiscounts.module.css";
import Swal from "sweetalert2";
import { productoService } from "../../../../services/ProductService/ProductsService";
import type { Descuento } from "../../../../types/Discounts/Descuento";
import type { DescuentoForm } from "../../../../types/Forms/DescuentoForm";
import type { ProductoDTO } from "../../../../types/Products/Producto";
import { DiscountService } from "../../../../services/DiscountService/DiscountService";
import Select, { type MultiValue } from "react-select";

interface IProps {
  descuento?: Descuento;
  onSuccess: () => void;
  closeModal: () => void;
}

export const ModalDiscounts: FC<IProps> = ({
  descuento,
  closeModal,
  onSuccess,
}) => {
  const [formValues, setFormValues] = useState<DescuentoForm>({
    valor: descuento ? descuento.valor : "",
    fechaInicio: descuento ? descuento.fechaInicio : "",
    fechaFin: descuento ? descuento.fechaFin : "",
  });
  const [productos, setProductos] = useState<ProductoDTO[]>([]);
  const [selectedProductos, setSelectedProductos] = useState<ProductoDTO[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productoService.getAll();
        setProductos(data);

        if (descuento?.productos) {
          setSelectedProductos(descuento.productos);
        }
      } catch (error) {
        console.log("Error al cargar productos " + error);
      }
    };

    fetchProducts();
  }, []);

  const handleChangeSelect = (newValue: MultiValue<ProductoDTO>) => {
    setSelectedProductos(newValue as ProductoDTO[]);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      let mensaje = "";

      const descuentoEntity: Descuento = {
        valor: Number(formValues.valor),
        fechaInicio: formValues.fechaInicio,
        fechaFin: formValues.fechaFin,
        productos: selectedProductos,
      };

      if (descuento) {
        await DiscountService.update(descuento.id!, descuentoEntity);
        mensaje = "Descuento editado";
      } else {
        await DiscountService.create(descuentoEntity);
        mensaje = "Descuento creado";
      }

      await Swal.fire({
        title: mensaje,
        icon: "success",
      });

      onSuccess();
      closeModal();
    } catch (error) {
      console.error("Error al guardar la descuento", error);
      await Swal.fire({
        title: "Error al guardar descuento",
        icon: "error",
        text: "No se pudo completar la acción",
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2 className={styles.titulo}>
          {descuento ? "Editar Descuento" : "Crear Descuento"}
        </h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            className={styles.formInput}
            type="number"
            name="valor"
            placeholder="Ingrese el valor"
            onChange={handleChange}
            value={formValues.valor}
            required
          />

          <div className={styles.formInputLabel}>
            <label className={styles.label} htmlFor="fechaInicio">
              Fecha de inicio
            </label>
            <input
              className={styles.formInput}
              type="date"
              name="fechaInicio"
              placeholder="Ingrese la fecha de inicio"
              onChange={handleChange}
              value={formValues.fechaInicio}
              required
            />
          </div>

          <div className={styles.formInputLabel}>
            <label className={styles.label} htmlFor="fechaFin">
              Fecha fin
            </label>
            <input
              className={styles.formInput}
              type="date"
              name="fechaFin"
              placeholder="Ingrese la fecha fin"
              onChange={handleChange}
              value={formValues.fechaFin}
              required
            />
          </div>

          <div>
            <Select<ProductoDTO, true>
              isMulti
              options={productos.map((p) => ({
                ...p,
                value: p.id,
                label: p.nombre,
              }))}
              value={selectedProductos}
              onChange={handleChangeSelect}
              getOptionLabel={(option) => option.nombre}
              getOptionValue={(option) => option.id!.toString()}
              placeholder="Selecciona productos..."
            />
          </div>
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

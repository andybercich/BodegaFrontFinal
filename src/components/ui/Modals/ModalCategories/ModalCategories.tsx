import { useState, type FC } from "react";
import styles from "./ModalCategories.module.css";
import { CategoriaService } from "../../../../services/CategoriaService/CategoriaService";
import Swal from "sweetalert2";
import type { Categoria } from "../../../../types/Categories/Categoria";

interface IProps {
  categoria?: Categoria;
  onSuccess: () => void;
  closeModal: () => void;
}

export const ModalCategories: FC<IProps> = ({
  categoria,
  closeModal,
  onSuccess,
}) => {
  const [formValues, setFormValues] = useState<Categoria>({
    nombre: categoria ? categoria.nombre : "",
    descripcion: categoria ? categoria.descripcion : "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      let mensaje = "";

      if (categoria) {
        await CategoriaService.update(categoria.id!, formValues);
        mensaje = "Categoría editada";
      } else {
        await CategoriaService.create(formValues);
        mensaje = "Categoría creada";
      }

      await Swal.fire({
        title: mensaje,
        icon: "success",
      });

      onSuccess();
      closeModal();
    } catch (error) {
      console.error("Error al guardar la categoría", error);
      await Swal.fire({
        title: "Error al guardar categoría",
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
          {categoria ? "Editar Categoría" : "Crear Categoría"}
        </h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            className={styles.formInput}
            type="text"
            name="nombre"
            placeholder="Ingrese el nombre"
            onChange={handleChange}
            value={formValues.nombre}
            required
          />
          <textarea
            className={styles.formTextArea}
            name="descripcion"
            onChange={handleChange}
            value={formValues.descripcion}
            placeholder="Ingrese la descripción"
            required
          ></textarea>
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

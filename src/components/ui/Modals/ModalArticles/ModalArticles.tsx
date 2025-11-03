import { useState, type FC } from "react";
import styles from "./ModalArticles.module.css";
import Swal from "sweetalert2";
import { ArticuloService } from "../../../../services/ArticleService/ArticleService";
import type {
  Articulo,
  ArtiuloCreateUpdate,
} from "../../../../types/Articles/Articulo";
import { Tags } from "../../../../types/Enums/Tags";

interface IProps {
  articulo?: Articulo;
  onSuccess: () => void;
  closeModal: () => void;
}

export const ModalArticles: FC<IProps> = ({
  articulo,
  closeModal,
  onSuccess,
}) => {
  const [formValues, setFormValues] = useState<ArtiuloCreateUpdate>({
    titulo: articulo ? articulo.titulo : "",
    tag: articulo ? articulo.tag : "",
    texto: articulo ? articulo.texto : "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      let mensaje = "";

      if (articulo) {
        await ArticuloService.update(articulo.id!, formValues);
        mensaje = "Artículo editado";
      } else {
        await ArticuloService.create(formValues);
        mensaje = "Artículo creado";
      }

      await Swal.fire({
        title: mensaje,
        icon: "success",
      });

      onSuccess();
      closeModal();
    } catch (error) {
      console.error("Error al guardar el artículo", error);
      await Swal.fire({
        title: "Error al guardar artículo",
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
          {articulo ? "Editar Artículo" : "Crear Artículo"}
        </h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            className={styles.formInput}
            type="text"
            name="titulo"
            placeholder="Ingrese el título"
            onChange={handleChange}
            value={formValues.titulo}
            required
          />

          <select
            className={styles.formSelect}
            name="tag"
            value={formValues.tag}
            onChange={(e) =>
              setFormValues((prev) => ({
                ...prev,
                tag: e.target.value as Tags,
              }))
            }
          >
            <option disabled value={""}>
              Seleccione un Tag
            </option>
            {Object.values(Tags).map((tag) => (
              <option key={tag} value={tag} className={styles.selectOptions}>
                {tag}
              </option>
            ))}
          </select>

          <textarea
            className={styles.formTextArea}
            name="texto"
            onChange={handleChange}
            value={formValues.texto}
            placeholder="Ingrese el contenido"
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

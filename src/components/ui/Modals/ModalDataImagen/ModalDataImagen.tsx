import { useState, type FC } from "react";
import styles from "./ModalDataImagen.module.css";
import Swal from "sweetalert2";
import type { Producto } from "../../../../types/Products/Producto";
import type { Imagen } from "../../../../types/Images/Imagen";
import { ImagenService } from "../../../../services/ImageService/ImageService";
import type { UpdateImagen } from "../../../../types/Images/UpdateImagen";
import type { Articulo } from "../../../../types/Articles/Articulo";

interface IProps {
  producto?: Producto;
  articulo?: Articulo;
  imagen?: Imagen;
  onImagenCreada: () => void;
  closeModal: () => void;
}

export const ModalDataImagen: FC<IProps> = ({
  closeModal,
  producto,
  articulo,
  onImagenCreada,
  imagen,
}) => {
  const [formValues, setFormvalues] = useState<UpdateImagen>({
    id: imagen ? imagen.id : undefined,
    alt: imagen ? imagen.alt : "",
    file: undefined,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormvalues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    Swal.fire({
      title: "Subiendo imagen...",
      didOpen: () => Swal.showLoading(),
      allowOutsideClick: false,
    });

    try {
      let mensaje = "";

      if (articulo) {
        if (imagen) {
          await ImagenService.update(formValues.id!, {
            alt: formValues.alt,
            file: formValues.file,
          });
          mensaje = "Imagen del artículo editada";
        } else {
          await ImagenService.addToArticle(
            articulo.id!,
            formValues.file!,
            formValues.alt
          );
          mensaje = "Imagen del artículo creada";
        }
      } else if (producto) {
        if (imagen) {
          await ImagenService.update(formValues.id!, {
            alt: formValues.alt,
            file: formValues.file,
          });
          mensaje = "Imagen del producto editada";
        } else {
          await ImagenService.addToProduct(
            producto.id!,
            formValues.file!,
            formValues.alt
          );
          mensaje = "Imagen del producto creada";
        }
      }

      await Swal.fire({ title: mensaje, icon: "success" });
      closeModal();
      onImagenCreada();
    } catch (error) {
      console.error("Error al guardar imagen", error);
      Swal.fire(
        "Error al guardar imagen",
        "No se pudo completar la acción",
        "error"
      );
    }
  };
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2 className={styles.titulo}>
          {imagen ? "Editar imagen" : "Crear imagen"}
        </h2>

        <form onSubmit={handleSubmit} className={styles.formulario}>
          <input
            className={styles.formInput}
            onChange={handleChange}
            type="text"
            name="alt"
            value={formValues.alt}
            placeholder="Ingrese la alt de la imagen"
            required
          />
          <input
            type="file"
            className={styles.formInput}
            accept="image/*"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                setFormvalues((prev) => ({
                  ...prev,
                  file: e.target.files![0],
                }));
              }
            }}
          />

          <div className={styles.containerNota}>
            <p className={styles.notaText}>
              <b>Nota:</b> Al editar, si no selecciona una imagen, solo se edita
              el <b>texto alternativo</b> (alt).
            </p>
          </div>

          <div className={styles.buttonContainer}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={closeModal}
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

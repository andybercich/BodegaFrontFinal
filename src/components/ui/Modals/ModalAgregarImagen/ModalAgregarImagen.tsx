import { useEffect, useState, type FC } from "react";
import styles from "./ModalAgregarImagen.module.css";
import Swal from "sweetalert2";
import { FaPlus } from "react-icons/fa";
import { ModalDataImagen } from "../ModalDataImagen/ModalDataImagen";
import type { Producto } from "../../../../types/Products/Producto";
import type { Imagen } from "../../../../types/Images/Imagen";
import { ImagenService } from "../../../../services/ImageService/ImageService";
import type { Articulo } from "../../../../types/Articles/Articulo";
import { ImageCard } from "../../Cards/ImageCard/ImageCard";

interface IProps {
  producto?: Producto;
  articulo?: Articulo;
  closeModal: () => void;
}

export const ModalAgregarImagen: FC<IProps> = ({
  producto,
  closeModal,
  articulo,
}) => {
  const [modal, setModal] = useState<boolean>(false);
  const [imagenes, setImagenes] = useState(producto?.imagenes ?? []);
  const [imagenSeleccionada, setImagenSeleccionada] = useState<Imagen | null>(
    null
  );
  const [imagen, setImagen] = useState<Imagen | null>(articulo?.imagen ?? null);

  useEffect(() => {
    cargarImagenes();
  }, [producto]);

  const handleDeleteImg = async (id: number) => {
    try {
      const result = await Swal.fire({
        title: "¿Estás seguro?",
        text: "Esta acción no se puede revertir",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar",
      });

      if (result.isConfirmed) {
        await ImagenService.delete(id);

        if (articulo) {
          setImagen(imagen?.id === id ? { ...imagen, estado: false } : imagen);
        } else {
          setImagenes((prev) =>
            prev.map((img) => (img.id === id ? { ...img, estado: false } : img))
          );
        }
        await Swal.fire({
          title: "¡Eliminado!",
          text: "Imagen eliminada",
          icon: "success",
        });
      }
    } catch (error) {
      console.log("Errror al eliminar imagen", error);
      await Swal.fire({
        title: "Error al eliminar imagen",
        text: "No se pudo completar la acción",
        icon: "error",
      });
    }
  };

  const handleEditImg = (imagen: Imagen) => {
    try {
      setImagenSeleccionada(imagen);
      setModal(true);
    } catch (error) {
      console.log("Errror al actualizar imagen", error);
    }
  };

  const handleCreate = () => {
    setImagenSeleccionada(null);
    setModal(true);
  };

  const cargarImagenes = async () => {
    try {
      if (articulo) {
        const imagenArt = await ImagenService.getByArticulo(articulo.id!);
        setImagen(imagenArt);
        return;
      }
      if (!producto) return;
      const imgs = await ImagenService.getByProducto(producto.id!);
      setImagenes(imgs);
    } catch (error) {
      console.error("Error cargando imágenes", error);
    }
  };

  const activateImg = async (id: number) => {
    try {
      await ImagenService.activate(id);
      await Swal.fire({
        title: "Activada!",
        text: "Imagen activada",
        icon: "success",
      });

      if (articulo) {
        setImagen(imagen?.id === id ? { ...imagen, estado: true } : imagen);
      } else {
        setImagenes((prev) =>
          prev.map((img) => (img.id === id ? { ...img, estado: true } : img))
        );
      }
    } catch (error) {
      console.error("Ocurrió un error al activar la imagen:", error);
      await Swal.fire({
        title: "Error al activar imagen",
        text: "No se pudo completar la acción",
        icon: "error",
      });
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>Imágenes</h2>
        <div className={styles.containerImagen}>
          {imagenes.map((img) => (
            <ImageCard
              key={img.id}
              imagen={img}
              onEdit={handleEditImg}
              onDelete={handleDeleteImg}
              onActivate={activateImg}
            />
          ))}

          {imagen && (
            <ImageCard
              onEdit={handleEditImg}
              onDelete={handleDeleteImg}
              onActivate={activateImg}
              imagen={imagen}
            />
          )}
          <div
            className={`${styles.cuadroImagen}
            ${imagenes.length >= 3 || imagen ? styles.disabled : ""}`}
            onClick={() => {
              if (imagenes.length < 3) handleCreate();
            }}
          >
            <span className={styles.addImg}>
              <FaPlus size={36} />
            </span>
          </div>
        </div>

        <div className={styles.containerNota}>
          <p className={styles.notaText}>
            <b>Nota:</b> Un {articulo ? "articulo" : "producto"} solo puede
            tener {articulo ? "1 imagen activa" : "3 imágenes activas"}. Las
            imágenes inactivas se muestran con{" "}
            <b>borde rojo y pueden ser reactivadas</b>. Para cambiar una imagen,
            haga clic en el botón de
            <b>"editar"</b>.
          </p>
        </div>
        <div className={styles.buttonContainer}>
          <button
            type="submit"
            className={styles.cancelButton}
            onClick={closeModal}
          >
            Cancelar
          </button>
        </div>
      </div>
      {modal && (
        <ModalDataImagen
          imagen={imagenSeleccionada || undefined}
          onImagenCreada={cargarImagenes}
          articulo={articulo}
          producto={producto}
          closeModal={() => {
            setModal(false);
          }}
        />
      )}
    </div>
  );
};

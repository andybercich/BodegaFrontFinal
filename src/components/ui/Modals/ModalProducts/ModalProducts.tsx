import { useEffect, useState, type FC } from "react";
import styles from "./ModalProducts.module.css";
import { CategoriaService } from "../../../../services/CategoriaService/CategoriaService";
import { productoService } from "../../../../services/ProductService/ProductsService";
import Swal from "sweetalert2";
import type { Categoria } from "../../../../types/Categories/Categoria";
import type { ProductoForm } from "../../../../types/Forms/ProductoForm";
import type { ProductoCreateUpdateDTO } from "../../../../types/Products/ProductoCreateUpdateDTO";
import type { ProductoDTO } from "../../../../types/Products/Producto";

interface IProps {
  producto?: ProductoDTO;
  closeModal: () => void;
  onSuccess: () => void;
  productoPadreId?: number;
  refreshProductHijos: (idPadre: number, force: boolean) => Promise<void>;
}

export const ModalProducts: FC<IProps> = ({
  producto,
  closeModal,
  productoPadreId,
  refreshProductHijos,
  onSuccess,
}) => {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [formValues, setFormValues] = useState<ProductoForm>({
    nombre: producto?.nombre || "",
    codigo: producto?.codigo || "",
    descripcion: producto?.descripcion || "",
    precio: producto?.precio || "",
    stock: producto?.stock || "",
    cantidad: producto?.cantidad || "",
    categoriaId: producto?.categoria?.id || "",
    destacado: producto?.destacado ?? "",
    productoPadreId:
      producto?.productoPadre?.id || productoPadreId || undefined,
  });

  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const categoriasData = await CategoriaService.getAll();
        setCategorias(categoriasData);
      } catch (error) {
        console.error("Error al cargar categorías", error);
      }
    };

    fetchCategorias();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      let mensaje = "";

      const dto: ProductoCreateUpdateDTO = {
        nombre: formValues.nombre,
        codigo: formValues.codigo,
        descripcion: formValues.descripcion,
        precio: Number(formValues.precio) || 0,
        stock: Number(formValues.stock) || 0,
        cantidad: Number(formValues.cantidad) || 0,
        categoria: { id: Number(formValues.categoriaId) },
        destacado: formValues.destacado === true,
        productoPadre: formValues.productoPadreId
          ? { id: formValues.productoPadreId }
          : undefined,
      };

      if (producto) {
        await productoService.updateProductPadre(producto.id!, dto);
        mensaje = "Producto editado";
      } else {
        await productoService.createProductPadre(dto);
        mensaje = "Producto creado";
      }

      await Swal.fire({
        title: mensaje,
        icon: "success",
      });

      if (formValues.productoPadreId) {
        await refreshProductHijos(formValues.productoPadreId, true);
      }

      onSuccess();
      closeModal();
    } catch (error) {
      console.error("Error al guardar el producto", error);
      await Swal.fire({
        title: "Error al guardar producto",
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
          {producto
            ? producto.productoPadre
              ? "Editar Producto hijo"
              : "Editar Producto"
            : productoPadreId
            ? "Crear Producto hijo"
            : "Crear Producto"}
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

          <div className={styles.containerInputs}>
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
              name="precio"
              placeholder="Ingrese el precio"
              onChange={handleChange}
              value={formValues.precio}
              required
            />

            <input
              className={styles.formInput}
              type="number"
              name="stock"
              placeholder="Ingrese el stock"
              value={formValues.stock}
              onChange={handleChange}
              required
            />

            <input
              className={styles.formInput}
              type="number"
              name="cantidad"
              placeholder="Ingrese la cantidad"
              value={formValues.cantidad}
              onChange={handleChange}
              required
            />

            <select
              className={styles.formSelect}
              value={formValues.categoriaId}
              onChange={(e) =>
                setFormValues((prev) => ({
                  ...prev,
                  categoriaId: Number(e.target.value),
                }))
              }
              required
            >
              <option disabled value={""}>
                Seleccione categoría
              </option>
              {categorias.map((cat) => (
                <option
                  key={cat.id}
                  value={cat.id}
                  className={styles.selectOptions}
                >
                  {cat.nombre}
                </option>
              ))}
            </select>

            <select
              className={styles.formSelect}
              value={String(formValues.destacado)}
              onChange={(e) =>
                setFormValues((prev) => ({
                  ...prev,
                  destacado: e.target.value === "true",
                }))
              }
              required
            >
              <option disabled value={""}>
                Seleccione Destacado
              </option>
              <option value="true">Sí</option>
              <option value="false">No</option>
            </select>
          </div>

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

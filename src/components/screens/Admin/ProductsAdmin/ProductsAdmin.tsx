import { useEffect, useState } from "react";
import styles from "./ProductsAdmin.module.css";
import Swal from "sweetalert2";
import { ModalProducts } from "../../../ui/Modals/ModalProducts/ModalProducts";
import { productoService } from "../../../../services/ProductService/ProductsService";
import type { ProductoDTO } from "../../../../types/Products/Producto";
import { ModalAgregarImagen } from "../../../ui/Modals/ModalAgregarImagen/ModalAgregarImagen";
import { Pagination } from "../../../ui/Pagination/Pagination";
import { ProductRow } from "../../../ui/Product/ProductRow/ProductRow";
import { SearchAdmin } from "../../../ui/SearchAdmin/SearchAdmin";
import { useFiltroStore } from "../../../../store/useFiltroStore";

export const ProductsAdmin = () => {
  const [productos, setProductos] = useState<ProductoDTO[]>([]);
  const [productosHijos, setProductosHijos] = useState<{
    [padreId: number]: ProductoDTO[];
  }>({});
  const [modal, setModal] = useState<boolean>(false);
  const [modalImagen, setModalImagen] = useState<boolean>(false);
  const [productoSeleccionado, setProductoSeleccionado] =
    useState<ProductoDTO | null>(null);
  const [page, setPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [productoPadreId, setProductoPadreId] = useState<number | undefined>();
  const [expandedParents, setExpandedParents] = useState<number[]>([]);
  const [refresh, setRefresh] = useState(false);
  const {
    destacado,
    nuevo,
    descuento,
    categorias,
    palabraClave,
    stockMax,
    stockMin,
    estado,
  } = useFiltroStore();

  const handleRefreshProductos = () => setRefresh((prev) => !prev);

  const handleDelete = async (idProduct: number) => {
    try {
      const result = await Swal.fire({
        title: "¿Estás seguro?",
        text: "Esta acción no se puede revertir!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Sí, eliminar!",
        cancelButtonText: "Cancelar",
      });

      if (result.isConfirmed) {
        await productoService.delete(idProduct);
        await Swal.fire({
          title: "Eliminado!",
          text: "Producto eliminado",
          icon: "success",
        });
        handleRefreshProductos();
      }
    } catch (error) {
      console.error("Ocurrió un error al eliminar producto:", error);
      await Swal.fire({
        title: "Error al eliminar producto",
        text: "No se pudo completar la acción",
        icon: "error",
      });
    }
  };

  const getProductosHijos = async (idPadre: number, force = false) => {
    if (force || !productosHijos[idPadre]) {
      const hijos = await productoService.getHijosByPadre(idPadre);
      setProductosHijos((prev) => ({ ...prev, [idPadre]: hijos }));
    }
  };

  const handleEdit = (product: ProductoDTO) => {
    setProductoSeleccionado(product);
    setModal(true);
  };

  const handleCreate = () => {
    setProductoSeleccionado(null);
    setModal(true);
  };

  const handleAddImagen = (product: ProductoDTO) => {
    setProductoSeleccionado(product);
    setModalImagen(true);
  };

  const handleAddProductHijo = (product: ProductoDTO) => {
    setProductoSeleccionado(null);
    setProductoPadreId(product.id);
    setModal(true);
  };

  const toggleHijos = async (idPadre: number) => {
    if (expandedParents.includes(idPadre)) {
      setExpandedParents((prev) => prev.filter((id) => id !== idPadre));
    } else {
      await getProductosHijos(idPadre);
      setExpandedParents((prev) => [...prev, idPadre]);
    }
  };

  const activateProduct = async (idProduct: number) => {
    try {
      await productoService.activate(idProduct);
      await Swal.fire({
        title: "Activado!",
        text: "Producto activado",
        icon: "success",
      });
      handleRefreshProductos();
    } catch (error) {
      console.error("Ocurrió un error al activar producto:", error);
      await Swal.fire({
        title: "Error al activar producto",
        text: "No se pudo completar la acción",
        icon: "error",
      });
    }
  };

  const quitarDescuento = async (idProduct: number) => {
    try {
      await productoService.quitarDescuento(idProduct);
      await Swal.fire({
        title: "Deshabilitado",
        text: "Descuento deshabilitado",
        icon: "success",
      });
      handleRefreshProductos();
    } catch (error) {
      console.log("Ocurrió un error al deshabilitar un descuento");
      await Swal.fire({
        title: "Error al deshabilitar descuento",
        text: "No se pudo completar la acción",
        icon: "error",
      });
    }
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await productoService.getFilterFather({
          categorias,
          destacado,
          nuevo,
          estado,
          stockMax,
          stockMin,
          conDescuento: descuento,
          keyword: palabraClave ?? undefined,
          page,
          size: 10,
        });
        setProductos(res.content);
        setTotalPages(res.totalPages);
      } catch (e) {
        console.error(e);
      }
    };

    fetchProducts();
  }, [
    nuevo,
    categorias,
    destacado,
    descuento,
    palabraClave,
    page,
    stockMax,
    stockMin,
    estado,
    page,
    refresh,
  ]);

  return (
    <div className={styles.containerProducts}>
      <div className={styles.header}>
        <h2>Gestionar Productos</h2>
      </div>
      <div className={styles.contentTable}>
        <div className={styles.headerTable}>
          <div className={styles.contentInput}>
            <div></div>
            <SearchAdmin></SearchAdmin>
          </div>
          <div className={styles.contentButton}>
            <button
              title="Crear producto padre"
              className={styles.addButton}
              onClick={handleCreate}
            >
              Agregar Producto
            </button>
          </div>
        </div>

        <table className={styles.table}>
          <thead className={styles.thead}>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Cantidad</th>
              <th>Stock</th>
              <th>Descuento</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody className={styles.tbody}>
            {productos ? productos.map((prod) => (
              <ProductRow
                key={prod.id}
                prod={prod}
                expandedParents={expandedParents}
                productosHijos={productosHijos}
                toggleHijos={toggleHijos}
                handleEdit={handleEdit}
                handleAddImagen={handleAddImagen}
                handleAddProductHijo={handleAddProductHijo}
                handleDelete={handleDelete}
                activateProduct={activateProduct}
                quitarDescuento={quitarDescuento}
              />
            )): <p>No hay categorias disponibles</p>}
          </tbody>
        </table>
        <div className={styles.pagination}>
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      </div>
      {modal && (
        <ModalProducts
          producto={productoSeleccionado || undefined}
          onSuccess={handleRefreshProductos}
          refreshProductHijos={getProductosHijos}
          productoPadreId={productoPadreId}
          closeModal={() => {
            setModal(false);
            setProductoPadreId(undefined);
          }}
        />
      )}
      {modalImagen && (
        <ModalAgregarImagen
          producto={productoSeleccionado!}
          closeModal={() => {
            setModalImagen(false);
          }}
        />
      )}
    </div>
  );
};

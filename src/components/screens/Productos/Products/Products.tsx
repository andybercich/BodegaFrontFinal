import { BiSearch } from "react-icons/bi";
import styles from "./Products.module.css";
import { useEffect, useState } from "react";
import type { ProductoPageDTO } from "../../../../types/Products/Producto";
import { useFiltroStore } from "../../../../store/useFiltroStore";
import { productoService } from "../../../../services/ProductService/ProductsService";
import { Header } from "../../../ui/Headers/Header/Header";
import { SidebarFilter } from "../../../ui/Slidebar/SidebarFilter/SidebarFilter";
import { CardProduct } from "../../../ui/Cards/CardProduct/CardProduct";
import { Pagination } from "../../../ui/Pagination/Pagination";
import { Footer } from "../../../ui/Footer/Footer";

export const Products = () => {
  const [page, setPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [pageProduct, setPageProduct] = useState<ProductoPageDTO>();
  const {
    setPalabraClave,
    valorMinimo,
    valorMaximo,
    destacado,
    nuevo,
    descuento,
    categorias,
    palabraClave,
    resetFiltros,
  } = useFiltroStore();
  const [nameProd, setNameProd] = useState<string>(palabraClave ?? "");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await productoService.getFilter({
          valorMinimo,
          valorMaximo,
          categorias,
          destacado,
          nuevo,
          conDescuento: descuento,
          keyword: palabraClave ?? undefined,
          page,
          size: 5,
        });
        setPageProduct(res);
        setTotalPages(res.totalPages);
      } catch (e) {
        console.error(e);
      }
    };

    fetchProducts();
  }, [
    nuevo,
    valorMinimo,
    valorMaximo,
    categorias,
    destacado,
    descuento,
    palabraClave,
    page,
  ]);

  useEffect(() => {
  const handler = setTimeout(() => {
    setPalabraClave(nameProd);
    setNameProd(nameProd);
  }, 300); 

  return () => clearTimeout(handler); 
}, [nameProd]);

  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={styles.banner}>
          <img src="/banner/BannerProductos1.webp" alt="Banner productos 1" />
          <img src="/banner/BannerProductos2.jpg" alt="Banner productos 2" />
          <img src="/banner/BannerProductos3.png" alt="Banner productos 3" />
        </div>

        <div className={styles.bodyContainer}>
          <div className={styles.containerInput}>
            <div className={styles.input}>
              <input
                type="text"
                required
                placeholder="Buscar un producto..."
                value={nameProd}
                onChange={(e) => setNameProd(e.target.value)}
              />
              <BiSearch
                onClick={() => {
                  resetFiltros();
                  setPalabraClave(nameProd);
                }}
                size={24}
              />
            </div>
          </div>
          <div className={styles.content}>
            <div className={styles.containerSlidebar}>
              <SidebarFilter />
            </div>
            <div className={styles.contentPaginationProducts}>
              {pageProduct?.content.length === 0 ? (
                <h2 className={styles.noProducts}>
                  No se encontraron productos...
                </h2>
              ) : (
                <div className={styles.containerProducts}>
                  {pageProduct?.content.map((product) => (
                    <CardProduct key={product.id} product={product} />
                  ))}
                </div>
              )}
              <div className={styles.pagination}>
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  onPageChange={setPage}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

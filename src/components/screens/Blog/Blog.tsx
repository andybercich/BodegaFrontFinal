import styles from "./Blog.module.css";
import { Footer } from "../../ui/Footer/Footer";
import { useEffect, useState } from "react";
import { useBlogStore } from "../../../store/storeBlog";
import { Pagination } from "../../ui/Pagination/Pagination";
import { ArticuloService } from "../../../services/ArticleService/ArticleService";
import type { Articulo } from "../../../types/Articles/Articulo";
import { SlidebarBlog } from "../../ui/Slidebar/SlidebarBlog/SlidebarBlog";
import { Header } from "../../ui/Headers/Header/Header";
import { CardBlog } from "../../ui/Cards/CardBlog/CardBlog";

export const Blog = () => {
  const { articulos } = useBlogStore();
  const [page, setPage] = useState<number>(0);
  const [articulosPaginados, setArticulosPaginados] = useState<Articulo[]>([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  useEffect(() => {
    const fetchArticulos = async () => {
      try {
        const res = await ArticuloService.getArticulosPaginado(page, 3);
        if (articulos) {
          setArticulosPaginados(res.content);
          setTotalPages(res.totalPages);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchArticulos();
  }, [page]);

  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={styles.containerTittle}>
          <h2>Historias de la Bodega</h2>
        </div>

        <div className={styles.containerBody}>
          <div className={styles.slideBarContainer}>
            <SlidebarBlog />
          </div>

          <div className={styles.cardContainer}>
            <div className={styles.contentCards}>
              {articulosPaginados.filter((art) => art.estado).length > 0 ? (
                articulosPaginados
                  .filter((art) => art.estado)
                  .map((art) => (
                    <div key={art.id} className={styles.blogCard}>
                      <CardBlog articulo={art} />
                    </div>
                  ))
              ) : (
                <p>No hay artículos disponibles por el momento.</p>
              )}
            </div>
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
      <Footer />
    </>
  );
};

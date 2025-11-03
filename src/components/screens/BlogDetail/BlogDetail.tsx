import { useEffect, useState } from "react";
import { useBlogStore } from "../../../store/storeBlog";
import styles from "./BlogDetail.module.css";
import { useParams } from "react-router-dom";
import { SharePost } from "../../ui/SharePost/SharePost";
import { Footer } from "../../ui/Footer/Footer";
import { ArticuloService } from "../../../services/ArticleService/ArticleService";
import { Header } from "../../ui/Headers/Header/Header";
import { SlidebarBlog } from "../../ui/Slidebar/SlidebarBlog/SlidebarBlog";

export const BlogDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { articulos, setArticulos } = useBlogStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticulo = async () => {
      try {
        const articulo = await ArticuloService.getById(parseInt(id!));
        if (articulo && !articulos.find((a) => a.id === articulo.id)) {
          setArticulos([...articulos, articulo]);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchArticulo();
  }, []);

  if (loading) return <p>Cargando...</p>;

  const articulo = articulos.find((art) => art.id === parseInt(id!));
  if (!articulo) return <p>Artículo no encontrado</p>;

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

          <div className={styles.blogDetail}>
            <div className={styles.blogHeader}>
              <img
                src={articulo.imagen?.url ?? "/default/default.jpg"}
                alt={articulo.imagen?.alt ?? "Imagen del artículo"}
                className={styles.blogImage}
              />
              <h1 className={styles.blogTitle}>{articulo.titulo}</h1>
              <p className={styles.blogMeta}>
                <span>{articulo.fechaCreacion}</span> /{" "}
                <span style={{ color: "#777", textDecoration: "underline" }}>
                  Bodega Tierra Noble
                </span>
              </p>
            </div>
            <div className={styles.blogContent}>
              <p>{articulo.texto}</p>
            </div>
            <div className={styles.contentShare}>
              <p>{articulo.tag}</p>
              <SharePost articulo={articulo} />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

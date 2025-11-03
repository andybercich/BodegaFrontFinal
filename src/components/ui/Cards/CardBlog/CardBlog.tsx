import type { FC } from "react";
import styles from "./CardBlog.module.css";
import { useNavigate } from "react-router-dom";
import type { Articulo } from "../../../../types/Articles/Articulo";
import { SharePost } from "../../SharePost/SharePost";

interface IProps {
  articulo: Articulo;
}

export const CardBlog: FC<IProps> = ({ articulo }) => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`/blogs/${articulo.id}`);
  };

  return (
    <div key={articulo.id} className={styles.blogCard}>
      <img
        onClick={handleNavigate}
        src={articulo.imagen?.url ?? "/default/default.jpg"}
        alt={articulo.imagen?.alt ?? "Imagen del artículo"}
        className={styles.blogImage}
      />
      <div className={styles.blogContent}>
        <h2 className={styles.blogTitle} onClick={handleNavigate}>
          {articulo.titulo}
        </h2>
        <p className={styles.blogMeta}>
          <span>{articulo.fechaCreacion}</span> /{" "}
          <span style={{ color: "#777", textDecoration: "underline" }}>
            Bodega Tierra Noble
          </span>
        </p>
        <p className={styles.blogExcerpt}>{articulo.texto.slice(0, 100)}...</p>
        <div className={styles.contentReadMore}>
          <p onClick={handleNavigate} className={styles.readMore}>
            Leer más
          </p>

          <div className={styles.shareContainer}>
            <SharePost articulo={articulo} />
          </div>
        </div>
      </div>
    </div>
  );
};

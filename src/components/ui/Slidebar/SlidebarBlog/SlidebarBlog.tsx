import { useNavigate } from "react-router-dom";
import styles from "./SlidebarBlog.module.css";
import { useEffect } from "react";
import { BsInstagram, BsTwitterX } from "react-icons/bs";
import { FaFacebookF } from "react-icons/fa";
import { useBlogStore } from "../../../../store/storeBlog";
import { Tags } from "../../../../types/Enums/Tags";
import { ArticuloService } from "../../../../services/ArticleService/ArticleService";

export const SlidebarBlog = () => {
  const navigate = useNavigate();
  const { articulos, setArticulos } = useBlogStore();
  const tagValues = Object.values(Tags);

  useEffect(() => {
    const fetchArticulos = async () => {
      try {
        const articulos = await ArticuloService.getAll();
        if (articulos) {
          setArticulos(articulos);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchArticulos();
  }, []);

  return (
    <div className={styles.containerMenu}>
      <div className={styles.cotainerRecentPosts}>
        <div className={styles.titlePosts}>
          <h4>Posts Recientes</h4>
        </div>
        {articulos
          .sort(
            (a, b) =>
              new Date(b.fechaCreacion!).getTime() -
              new Date(a.fechaCreacion!).getTime()
          )
          .slice(0, 3)
          .map((art) => (
            <div key={art.id} className={styles.contentRecentPost}>
              <img
                onClick={() => navigate(`/blog/${art.id}`)}
                style={{ width: "70px", height: "40px" }}
                src={art.imagen?.url ?? "/default/default.jpg"}
                alt={art.imagen?.alt ?? "Imagen del artículo"}
              />
              <div className={styles.infoRecentPost}>
                <p
                  onClick={() => navigate(`/blogs/${art.id}`)}
                  className={styles.tittleRecentPost}
                >
                  {art.titulo.length > 13
                    ? art.titulo.slice(0, 13) + "..."
                    : art.titulo}
                </p>
                <p className={styles.fechaRecentPost}>
                  {new Date(art.fechaCreacion!).toLocaleDateString("es-AR", {
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          ))}
      </div>
      <div className={styles.cotainerArchive}>
        <div className={styles.containerTittleArchive}>
          <h4 className={styles.tittleArchive}>Archivo</h4>
        </div>
        <p className={styles.fechaArchive}>
          {new Date()
            .toLocaleDateString("es-AR", {
              month: "long",
              year: "numeric",
            })
            .toUpperCase()}
        </p>
        <div className={styles.containerElements}>
          {articulos.map((art) => (
            <div
              key={art.id}
              onClick={() => {
                navigate(`/blogs/${art.id}`);
              }}
            >
              <span>
                »{" "}
                {art.titulo.trim().length > 25
                  ? art.titulo.slice(0, 23) + "..."
                  : art.titulo}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.cotainerTags}>
        <div className={styles.tittleTag}>
          <h4>Tags</h4>
        </div>
        <div className={styles.tags}>
          {tagValues.map((tag) => (
            <div key={tag} className={styles.elementTag}>
              <span>{tag}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.cotainerNetworks}>
        <div className={styles.tittleNetworks}>
          <h4>Siguenos</h4>
        </div>
        <div className={styles.networks}>
          <BsInstagram className={styles.icon} size={22} />
          <FaFacebookF className={styles.icon} size={22} />
          <BsTwitterX className={styles.icon} size={22} />
        </div>
      </div>
    </div>
  );
};

import { useEffect, useState } from "react";
import { Carrusel } from "../../ui/Carrusel/Carrusel";
import { Footer } from "../../ui/Footer/Footer";
import styles from "./Home.module.css";
import {
  mapProductosToCarouselItems,
  type ProductoDTO,
} from "../../../types/Products/Producto";
import { productoService } from "../../../services/ProductService/ProductsService";
import { Item } from "../../../types/Enums/Item";
import { Header } from "../../ui/Headers/Header/Header";
import { useUserStore } from "../../../store/storeUser";

export const Home = () => {
  const [destacados, setDestacados] = useState<ProductoDTO[]>([]);
  const usuarioString = localStorage.getItem("user");
  const usuario = usuarioString ? JSON.parse(usuarioString) : null;
  const { setUser } = useUserStore();

  useEffect(() => {
    const fetchDestacados = async () => {
      try {
        const productoPage = await productoService.getDestacados();
        setDestacados(productoPage.content);
      } catch (error) {
        console.error("Error al cargar productos destacados:", error);
      }
    };
    if (usuario) {
      setUser(usuario);
    }

    fetchDestacados();
  }, []);

  return (
    <>
      <Header />
      <section className={styles.hero}></section>

      <section className={styles.contentProducts}>
        {destacados && destacados.length > 0 && (
          <Carrusel
            item={Item.Productos}
            items={mapProductosToCarouselItems(destacados)}
          />
        )}
      </section>

      <section className={styles.contentHistory}>
        <div className={styles.imageContainer}>
          <img src="/banner/BannerBarril.webp" alt="Imagen barriles" />
        </div>
        <div className={styles.textContainer}>
          <h5 className={styles.subtitle}>NUESTRA HISTORIA</h5>
          <h2 className={styles.title}>Un recorrido por Bodega Tierra Noble</h2>
          <p className={styles.description}>
            Bodega Tierra Noble nació del encuentro entre tradición y
            innovación, en un rincón privilegiado de Mendoza donde la tierra, el
            sol y la montaña se unen para dar vida a uvas únicas. Desde nuestros
            primeros viñedos, cada cosecha fue guiada por la paciencia, el
            respeto por la naturaleza y el deseo de compartir vinos que
            transmiten identidad y carácter.
          </p>
          <p className={styles.description}>
            Nuestra historia es la de una familia que convirtió la pasión en
            legado. Hoy, cada botella refleja el espíritu de estas tierras:
            noble, auténtico y lleno de vida. En Tierra Nobler creemos que el
            vino no es solo para degustar, sino para celebrar, unir y crear
            memorias que perduren.
          </p>
        </div>
      </section>

      <section className={styles.contentHistory}>
        <div className={styles.textContainer}>
          <h5 className={styles.subtitle}>NUESTRA FILOSOFÍA</h5>
          <h2 className={styles.title}>El alma de nuestros vinos</h2>
          <p className={styles.description}>
            Elaboramos cada vino respetando los tiempos de la naturaleza,
            cuidando cada detalle desde la vid hasta la copa. Creemos en un
            proceso artesanal, donde la nobleza de la tierra se transforma en
            aromas y sabores que cuentan una historia propia.
          </p>
          <p className={styles.description}>
            Tierra Noble no solo es una bodega, es una invitación a experimentar
            lo mejor de Mendoza: sus paisajes, sus frutos y su gente. Cada sorbo
            es un homenaje a nuestra tierra y a quienes la trabajan con pasión.
          </p>
        </div>
        <div className={styles.imageContainer}>
          <img src="/banner/BannerRacimo.jpg" alt="Imagen racimos" />
        </div>
      </section>

      <section className={styles.bannerSection}>
        <div className={styles.overlay}></div>
        <div className={styles.bannerContent}>
          <h2>Bodega Tierra Noble</h2>
          <p>
            De nuestra tierra a tu mesa, cada botella cuenta una historia.
            Descubrí el sabor auténtico de la tradición en cada sorbo.
          </p>
        </div>
      </section>

      <section className={styles.contentInfo}>
        <div className={styles.containerLocation}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1671.889330525257!2d-68.48795549714858!3d-33.06229358291595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses!2sar!4v1760300936215!5m2!1ses!2sar"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
          <div className={styles.containerData}>
            <h4>¿Dónde encontrarnos?</h4>
            <p>Estamos esperándote en San Martín, Mendoza. </p>
            <p>
              Podrás disfrutar de una experencia unica! <br /> <br /> ¡Te
              encantará conocernos!
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

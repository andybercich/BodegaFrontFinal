import { useUserStore } from "../../../store/storeUser";
import { CardProduct } from "../../ui/Cards/CardProduct/CardProduct";
import { Footer } from "../../ui/Footer/Footer";
import { Header } from "../../ui/Headers/Header/Header";
import styles from "./Favorites.module.css";

export const Favorites = () => {
  const { user } = useUserStore();
  const favorites = user?.favoritos || [];
  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={styles.contentTitle}>
          <h2 className={styles.title}>Tus Favoritos</h2>
        </div>

        <div className={styles.containerBody}>
          <div className={styles.contentProducts}>
            {favorites.length > 0 ? (
              favorites.map((product) => (
                <CardProduct key={product.id} product={product}></CardProduct>
              ))
            ) : (
              <p className={styles.text}>Aún no tienes favoritos</p>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Carrusel.module.css";
import { useNavigate } from "react-router-dom";
import type { Item } from "../../../types/Enums/Item";
import { BiZoomIn } from "react-icons/bi";

export type CarouselItem = {
  id?: number;
  image: string;
  title: string;
  description: string;
  subtitle: string;
};

type CarouselProps = {
  items: CarouselItem[];
  item: Item;
  interval?: number;
};

export const Carrusel = ({ items, interval = 6000 }: CarouselProps) => {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, interval);

    return () => clearInterval(timer);
  }, [items.length, interval]);

  const currentItem = items[index];

  const onClickZoom = () => {
    navigate(`/product/${currentItem.id}`);
  };

  return (
    <div className={styles.carruselContainer}>
      <div className={styles.carruselItem}>
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            className={styles.carruselContent}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.imageContainer}>
              <img
                src={currentItem.image}
                alt={currentItem.title}
                className={styles.carruselImage}
              />
            </div>

            <div className={styles.textContainer}>
              <div className={styles.containerTitles}>
                <h4 className={styles.carruselSubtitle}>
                  {currentItem.subtitle}
                </h4>
                <h2 className={styles.carruselTitle}>{currentItem.title}</h2>
              </div>
              <p className={styles.carruselDescription}>
                {currentItem.description}
              </p>
              <div className={styles.iconContainer}>
                <button
                  title="Ver todos los productos"
                  className={styles.carruselButton}
                  onClick={() => {
                    navigate("/products");
                  }}
                >
                  Ver todos
                </button>

                <span
                  title="Ver más"
                  onClick={onClickZoom}
                  className={styles.carruselButton}
                >
                  <BiZoomIn size={30} />
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

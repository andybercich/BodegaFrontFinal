import type { FC } from "react";
import styles from "./Pagination.module.css";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

interface IProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination: FC<IProps> = ({ page, totalPages, onPageChange }) => {
  return (
    <div className={styles.pagination}>
      <button
        title="Página anterior"
        disabled={page === 0}
        onClick={() => onPageChange(page - 1)}
        className={styles.arrowButton}
      >
        <BsArrowLeft className={styles.arrow} />
      </button>

      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          className={`${styles.pageButton} ${page === i ? styles.active : ""}`}
          onClick={() => onPageChange(i)}
        >
          {i + 1}
        </button>
      ))}

      <button
        title="Página siguiente"
        disabled={page + 1 === totalPages}
        onClick={() => onPageChange(page + 1)}
        className={styles.arrowButton}
      >
        <BsArrowRight className={styles.arrow} />
      </button>
    </div>
  );
};

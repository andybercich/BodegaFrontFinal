import { useState, type FC } from "react";
import styles from "./AccordionItem.module.css";

type AccordionItemProps = {
  title: string;
  content: React.ReactNode;
};

export const AccordionItem: FC<AccordionItemProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.accordion}>
      <div className={styles.header} onClick={() => setIsOpen(!isOpen)}>
        <span>{title}</span>
        <span className={styles.icon}>{isOpen ? "-" : "+"}</span>
      </div>
      <div className={`${styles.content} ${isOpen ? styles.contentOpen : ""}`}>
        <span>{content}</span>
      </div>
    </div>
  );
};

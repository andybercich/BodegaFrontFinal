import { Accordion } from "../../ui/Accordion/Accordion";
import { Footer } from "../../ui/Footer/Footer";
import { Header } from "../../ui/Headers/Header/Header";
import styles from "./Information.module.css";

export const Information = () => {
  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={styles.containerTittle}>
          <h2 className={styles.tittle}>Información / Preguntas frecuentes</h2>
        </div>

        <div className={styles.containerAccordion}>
          <Accordion />
        </div>
      </div>
      <Footer />
    </>
  );
};

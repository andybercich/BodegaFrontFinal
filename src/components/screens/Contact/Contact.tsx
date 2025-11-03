import { useState } from "react";
import { Footer } from "../../ui/Footer/Footer";
import { Header } from "../../ui/Headers/Header/Header";
import styles from "./Contact.module.css";
import { IoLocationOutline } from "react-icons/io5";
import { MdMailOutline, MdPhone } from "react-icons/md";
import type { ContactForm } from "../../../types/Forms/ContactForm";
import Swal from "sweetalert2";
import { UserService } from "../../../services/UserService/UserService";

export const Contact = () => {
  const initialFormValues: ContactForm = {
    nombre: "",
    apellido: "",
    asunto: "",
    email: "",
    mensaje: "",
  };
  const [formValues, setFormValues] = useState<ContactForm>(initialFormValues);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await UserService.sendEmail(formValues);
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Mensaje enviado",
        showConfirmButton: false,
        timer: 2500,
      });
      setFormValues(initialFormValues);
    } catch (error) {
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "error",
        title: "Ocurrió un error al mandar el mensaje",
        showConfirmButton: false,
        timer: 2500,
      });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={styles.contentTitle}>
          <h2 className={styles.title}>Contacto</h2>
        </div>

        <div className={styles.containerBody}>
          <div className={styles.containerInfo}>
            <div className={styles.data}>
              <div className={styles.containerTitleData}>
                <h4>Información de contacto</h4>
              </div>

              <p>
                <span>
                  <IoLocationOutline size={22} />
                </span>
                Calle Falsa 123
              </p>

              <p>
                <span>
                  <MdMailOutline size={22} />
                </span>
                tierranoble@gmail.com
              </p>

              <p>
                <span>
                  <MdPhone size={22} />
                </span>
                +542634895678
              </p>
            </div>

            <div className={styles.containerMap}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1671.889330525257!2d-68.48795549714858!3d-33.06229358291595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses!2sar!4v1760300936215!5m2!1ses!2sar"
                width="500"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div className={styles.formContainer}>
            <div className={styles.contentTittle}>
              <h2>Envianos un mensaje</h2>
              <p>
                <span>*</span> Indica que el campo es obligatorio
              </p>
            </div>
            <form onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <div className={styles.containerInput}>
                  <label htmlFor="nombre">
                    Nombre <span>*</span>
                  </label>
                  <input
                    value={formValues.nombre}
                    type="text"
                    name="nombre"
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className={styles.containerInput}>
                  <label htmlFor="apellido">
                    Apellido <span>*</span>
                  </label>
                  <input
                    value={formValues.apellido}
                    type="text"
                    name="apellido"
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className={styles.containerInput}>
                <label htmlFor="email">
                  Email <span>*</span>
                </label>
                <input
                  value={formValues.email}
                  type="email"
                  name="email"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.containerInput}>
                <label htmlFor="asunto">
                  Asunto <span>*</span>
                </label>
                <input
                  value={formValues.asunto}
                  type="asunto"
                  name="asunto"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.containerInput}>
                <label htmlFor="mensaje">
                  Escribe un mensaje <span>*</span>
                </label>
                <textarea
                  value={formValues.mensaje}
                  name="mensaje"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formFooter}>
                <button type="submit">Enviar</button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

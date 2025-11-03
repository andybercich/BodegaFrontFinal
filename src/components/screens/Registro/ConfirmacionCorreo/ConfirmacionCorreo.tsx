import { Footer } from "../../../ui/Footer/Footer";
import styles from "./ConfirmacionCorreo.module.css";
import { useNavigate, useParams } from "react-router-dom";
import { UserService } from "../../../../services/UserService/UserService";
import { useState } from "react";
import type { ValidacionDTO } from "../../../../types/IUser";
import Swal from "sweetalert2";
import axios from "axios";
import { Header } from "../../../ui/Headers/Header/Header";

export const ConfirmacionCorreo = () => {
  const navigate = useNavigate();
  const { mail } = useParams<{ mail: string }>();
  const [codigo, setCodigo] = useState("");
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      Swal.fire({
        title: "Comprobando codigo...",
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        },
      });
      const validation: ValidacionDTO = {
        mail: mail ? mail : " ",
        codVerificacion: codigo,
      };

      await UserService.validarMail(validation);
      Swal.close();
        Swal.fire(
          "¡Listo! Ya verificamos tu correo, ya puedes acceder a tu nueva cuenta"
        ).then(() => {
          navigate("/login");
        });
      
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        const mensaje = error.response?.data;

        if (status === 400) {
          Swal.fire("Error", "El código no coincide con este mail", "error");
        } else {
          Swal.fire("Error", mensaje || "Ocurrió un error inesperado", "error");
        }
      } else {
        Swal.fire("Error", "Ocurrió un error inesperado", "error");
      }
    }
  };
  return (
    <>
      <Header />
      <div className={styles.mainContainer}>
        <h2>Ingresa el código de verificación enviado a tu mail </h2>
        <form onSubmit={onSubmit}>
          <div className={styles.cotainerInput}>
            <input
              type="text"
              value={codigo}
              placeholder="Código"
              className={styles.input}
              onChange={(e) => setCodigo(e.target.value)}
            />
            <button className={styles.button} type="submit">
              Validar código
            </button>
          </div>
        </form>
      </div>
      <Footer />
    </>
  );
};

import styles from "./Login.module.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { MdMailOutline } from "react-icons/md";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Footer } from "../../../ui/Footer/Footer";
import { useForm, type SubmitHandler } from "react-hook-form";
import type { ILogin } from "../../../../types/IUser";
import { UserService } from "../../../../services/UserService/UserService";
import Swal from "sweetalert2";
import axios from "axios";
import { useUserStore } from "../../../../store/storeUser";
import { Header } from "../../../ui/Headers/Header/Header";

export const Login = () => {
  const navigate = useNavigate();
  const [viewPassword, setViewPassword] = useState(false);
  const { setUser, setToken } = useUserStore();

  const {
    register,
    handleSubmit,
  } = useForm<ILogin>();
  const onSubmit: SubmitHandler<ILogin> = async (data) => {
    try {
      Swal.fire({
        title: "Iniciando sesión...",
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        },
      });

      const response = await UserService.login(data);

      Swal.close();

      console.log("Respuesta del servidor:", response);

      if (response.status === 200) {
        setToken(response.data.token);
        setUser(response.data);
        Swal.fire("¡Bienvenido!", "Inicio de sesión exitoso", "success").then(
          () => {
            navigate("/");
          }
        );
      }
    } catch (error: any) {
      Swal.close();

      if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        const mensaje = error.response?.data;

        if (status === 401) {
          Swal.fire("Error", "Credenciales incorrectas", "error");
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

      <div className={styles.container}>
        <div className={styles.formContainer}>
          <div className={styles.containerTitle}>
            <h2 className={styles.title}>Inicio Sesión</h2>
          </div>

          <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
            <div className={styles.containerInput}>
              <div className={styles.input}>
                <input
                  type="email"
                  placeholder="Email"
                  {...register("mail", { required: "El email es obligatorio" })}
                />
                <MdMailOutline size={30} />
              </div>
            </div>

            <div className={styles.containerInput}>
              <div className={styles.input}>
                <input
                  type={viewPassword ? "text" : "password"}
                  placeholder="Contraseña"
                  {...register("password", {
                    required: "La contraseña es obligatoria",
                  })}
                />
                <span onClick={() => setViewPassword(!viewPassword)}>
                  {viewPassword ? <FiEye size={26} /> : <FiEyeOff size={26} />}
                </span>
              </div>
            </div>

            <div className={styles.containerButton}>
              <button type="submit" className={styles.button}>
                Enviar
              </button>
            </div>
          </form>

          <p className={styles.text}>
            ¿No tienes cuenta?{" "}
            <strong onClick={() => navigate("/register")}>
              ¡Regístrate aquí!
            </strong>
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
};

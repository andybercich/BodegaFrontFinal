import styles from "./Register.module.css";
import { Footer } from "../../../ui/Footer/Footer";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { MdMailOutline } from "react-icons/md";
import { BiUser } from "react-icons/bi";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { UserService } from "../../../../services/UserService/UserService";
import type { IUserNew } from "../../../../types/IUser";
import Swal from "sweetalert2";
import { Header } from "../../../ui/Headers/Header/Header";

const schema = yup.object().shape({
  nombre: yup.string().required("El nombre es obligatorio"),
  apellido: yup.string().required("El apellido es obligatorio"),
  email: yup
    .string()
    .email("El email no es válido")
    .required("El email es obligatorio"),
  dni: yup
    .string()
    .matches(/^\d+$/, "El DNI debe contener solo números")
    .length(8, "El DNI debe tener 8 dígitos")
    .required("El DNI es obligatorio"),
  password: yup
    .string()
    .min(8, "Mínimo 8 caracteres")
    .matches(/[A-Z]/, "Debe tener al menos una mayúscula")
    .matches(/[0-9]/, "Debe tener al menos un número")
    .matches(/[@$!%*?&]/, "Debe tener un caracter especial (@$!%*?&)")
    .required("La contraseña es obligatoria"),
  repeatPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Las contraseñas no coinciden")
    .required("Repite la contraseña"),
});

type FormData = yup.InferType<typeof schema>;

export const Register = () => {
  const navigate = useNavigate();
  const [viewPassword, setViewPassword] = useState(false);
  const [viewRepeatPassword, setViewRepeatPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });
  const onSubmit = async (data: FormData) => {
    const userService = UserService;
    let newUser: IUserNew = {
      nombre: data.nombre + " " + data.apellido,
      password: data.password,
      mail: data.email,
      dni: Number(data.dni),
    };

   try {
    // Mostrar mensaje inmediato
    Swal.fire(
      "¡Listo!",
      "Ya enviamos el mail de verificación a tu correo",
      "success"
    ).then(() => {
      navigate(`/confirmacionCorreo/${newUser.mail}`);
    });

    // Enviar la solicitud al backend sin bloquear la UI
    userService.registrarUsuario(newUser).catch((error) => {
      console.error("Error al registrar usuario:", error);
      // Opcional: mostrar alerta si falla
      Swal.fire("Error", "Ocurrió un error inesperado", "error");
    });
  } catch (error) {
    console.error(error);
    Swal.fire("Error", "Ocurrió un error inesperado", "error");
  }
  };

  return (
    <>
      <Header />

      <div className={styles.container}>
        <div className={styles.formContainer}>
          <div className={styles.containerTitle}>
            <h2 className={styles.title}>Registro</h2>
          </div>

          <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
            {/* Nombre */}
            <div className={styles.containerInput}>
              <div className={styles.input}>
                <input
                  type="text"
                  placeholder="Nombre"
                  {...register("nombre")}
                />
                <BiUser size={30} />
              </div>
              {errors.nombre && (
                <p className={styles.error}>{errors.nombre.message}</p>
              )}
            </div>

            {/* Apellido */}
            <div className={styles.containerInput}>
              <div className={styles.input}>
                <input
                  type="text"
                  placeholder="Apellido"
                  {...register("apellido")}
                />
                <BiUser size={30} />
              </div>
              {errors.apellido && (
                <p className={styles.error}>{errors.apellido.message}</p>
              )}
            </div>

            {/*DNI*/}
            <div className={styles.containerInput}>
              <div className={styles.input}>
                <input type="number" placeholder="DNI" {...register("dni")} />
                <BiUser size={30} />
              </div>
              {errors.dni && (
                <p className={styles.error}>{errors.dni.message}</p>
              )}
            </div>

            {/* Email */}
            <div className={styles.containerInput}>
              <div className={styles.input}>
                <input
                  type="email"
                  placeholder="Email"
                  {...register("email")}
                />
                <MdMailOutline size={30} />
              </div>
              {errors.email && (
                <p className={styles.error}>{errors.email.message}</p>
              )}
            </div>

            {/* Contraseña */}
            <div className={styles.containerInput}>
              <div className={styles.input}>
                <input
                  type={viewPassword ? "text" : "password"}
                  placeholder="Contraseña"
                  {...register("password")}
                />
                <span onClick={() => setViewPassword(!viewPassword)}>
                  {viewPassword ? <FiEye size={26} /> : <FiEyeOff size={26} />}
                </span>
              </div>
              {errors.password && (
                <p className={styles.error}>{errors.password.message}</p>
              )}
            </div>

            {/* Repetir contraseña */}
            <div className={styles.containerInput}>
              <div className={styles.input}>
                <input
                  type={viewRepeatPassword ? "text" : "password"}
                  placeholder="Repetir contraseña"
                  {...register("repeatPassword")}
                />
                <span
                  onClick={() => setViewRepeatPassword(!viewRepeatPassword)}
                >
                  {viewRepeatPassword ? (
                    <FiEye size={26} />
                  ) : (
                    <FiEyeOff size={26} />
                  )}
                </span>
              </div>
              {errors.repeatPassword && (
                <p className={styles.error}>{errors.repeatPassword.message}</p>
              )}
            </div>

            {/* Botón */}
            <div className={styles.containerButton}>
              <button type="submit" className={styles.button}>
                Registrarte
              </button>
            </div>
          </form>

          <p className={styles.text}>
            ¿Ya tienes cuenta?{" "}
            <strong onClick={() => navigate("/login")}>Inicia Sesión!</strong>
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
};

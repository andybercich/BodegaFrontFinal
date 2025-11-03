import React from "react";
import Swal from "sweetalert2";
import { FaUserCircle } from "react-icons/fa";
import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { UserService } from "../../../../services/UserService/UserService";
import styles from "./ModalDataUser.module.css";
import type { IUserDTO } from "../../../../types/IUser";
import { useUserStore } from "../../../../store/storeUser";

interface ModalDataUserProps {
  user: IUserDTO;
  onClose: React.Dispatch<React.SetStateAction<boolean>>;
}

interface FormData {
  nombre: string;
  dni: string;
}

const schema = yup.object().shape({
  nombre: yup
    .string()
    .required("El nombre es obligatorio")
    .min(3, "Mínimo 3 caracteres")
    .max(45, "Máximo 45 caracteres"),
  dni: yup
    .string()
    .required("El DNI es obligatorio")
    .matches(/^\d{7,8}$/, "DNI debe tener 7 u 8 dígitos"),
});

export const ModalDataUser: React.FC<ModalDataUserProps> = ({
  user,
  onClose,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    defaultValues: { nombre: user.nombre, dni: String(user.dni) },
    resolver: yupResolver(schema),
  });
  const { setUser } = useUserStore();

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    try {
      const response = await UserService.updateDataUser({
        nombre: data.nombre,
        dni: Number(data.dni),
      });
      Swal.fire({
        icon: "success",
        title: "¡Actualizado!",
        text: "Los datos del usuario se actualizaron correctamente.",
        confirmButtonColor: "#3085d6",
      });
      setUser(response);
      console.log(response);
      onClose(false);
    } catch (error) {
      console.error("Error al actualizar usuario:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudieron actualizar los datos. Verifica el nombre y DNI.",
        confirmButtonColor: "#d33",
      });
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.iconContainer}>
          <FaUserCircle className={styles.icon} />
        </div>
        <h3 className={styles.title}>Editar Usuario</h3>

        <form onSubmit={handleSubmit(onSubmit)}>
          <label className={styles.label}>
            Nombre:
            <input
              type="text"
              {...register("nombre")}
              className={styles.input}
            />
            {errors.nombre && (
              <p className={styles.error}>{errors.nombre.message}</p>
            )}
          </label>

          <label className={styles.label}>
            DNI:
            <input
              type="number"
              {...register("dni")}
              className={styles.input}
            />
            {errors.dni && (
              <p style={{ color: "red" }} className={styles.error}>
                {errors.dni.message}
              </p>
            )}
          </label>

          <div className={styles.buttons}>
            <button
              type="button"
              className={`${styles.button} ${styles.cancel}`}
              onClick={() => onClose(false)}
              disabled={isSubmitting}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className={`${styles.button} ${styles.accept}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Guardando..." : "Aceptar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

import { useState, type FC } from "react";
import styles from "./ModalUsers.module.css";
import Swal from "sweetalert2";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { UserService } from "../../../../services/UserService/UserService";
import type { UpdateUserDTO } from "../../../../types/Users/UpdateUserDTO";
import type { CreateAdmin } from "../../../../types/Users/CreateAdmin";
import type { User } from "../../../../types/Users/User";

interface IProps {
  usuario?: User;
  onSuccess: () => void;
  closeModal: () => void;
}
export const ModalUsers: FC<IProps> = ({ usuario, closeModal, onSuccess }) => {
  const [adminForm, setAdminForm] = useState<CreateAdmin>({
    nombre: "",
    mail: "",
    password: "",
  });
  const [updateForm, setUpdateForm] = useState<UpdateUserDTO>({
    nombre: usuario ? usuario.nombre : "",
    mail: usuario ? usuario.mail : "",
  });
  const [viewPass, setViewPass] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      let mensaje = "";

      if (usuario) {
        await UserService.updateByAdmin(usuario.id!, updateForm);
        mensaje = "Usuario editado";
      } else {
        await UserService.createAdmin(adminForm);
        mensaje = "Usuario creado";
      }

      await Swal.fire({
        title: mensaje,
        icon: "success",
      });

      onSuccess();
      closeModal();
    } catch (error) {
      console.error("Error al guardar el usuario", error);
      await Swal.fire({
        title: "Error al guardar usuario",
        icon: "error",
        text: "No se pudo completar la acción",
      });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    if (usuario) {
      setUpdateForm((prev) => ({ ...prev, [name]: value }));
    } else {
      setAdminForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2 className={styles.titulo}>
          {usuario ? "Editar Usuario" : "Crear Usuario Admin"}
        </h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            className={styles.formInput}
            type="text"
            name="nombre"
            placeholder="Ingrese el nombre"
            onChange={handleChange}
            value={usuario ? updateForm.nombre : adminForm.nombre}
            required
          />

          <input
            className={styles.formInput}
            type="email"
            name="mail"
            placeholder="Ingrese el mail"
            onChange={handleChange}
            value={usuario ? updateForm.mail : adminForm.mail}
            required
          />

          {!usuario && (
            <div className={styles.containerInputPass}>
              <input
                className={styles.formInput}
                type={viewPass ? "text" : "password"}
                name="password"
                placeholder="Ingrese la contraseña"
                onChange={handleChange}
                value={adminForm.password}
                required
              />
              <span
                onClick={() => {
                  setViewPass(!viewPass);
                }}
              >
                {viewPass ? <FiEye size={22} /> : <FiEyeOff size={22} />}
              </span>
            </div>
          )}

          <div className={styles.buttonContainer}>
            <button
              className={styles.cancelButton}
              onClick={closeModal}
              type="button"
            >
              Cancelar
            </button>
            <button className={styles.submitButton} type="submit">
              Confirmar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

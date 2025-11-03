import { useEffect, useState } from "react";
import styles from "./UsersAdmin.module.css";
import Swal from "sweetalert2";
import { ModalUsers } from "../../../ui/Modals/ModalUsers/ModalUsers";
import { Pagination } from "../../../ui/Pagination/Pagination";
import { MdModeEdit } from "react-icons/md";
import { FaRegTrashAlt } from "react-icons/fa";
import { FiRefreshCw } from "react-icons/fi";
import { UserService } from "../../../../services/UserService/UserService";
import type { User } from "../../../../types/Users/User";

export const UsersAdmin = () => {
  const [usuarios, setUsuarios] = useState<User[]>([]);
  const [modal, setModal] = useState<boolean>(false);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState<User | null>(
    null
  );
  const [page, setPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await UserService.getUsuariosPaginado(page, 10);
        setUsuarios(data.content);
        setTotalPages(data.totalPages);
      } catch (error) {
        console.log("Error al cargar categorías ", error);
      }
    };

    fetchUsers();
  }, [refresh, page]);

  const handleRefreshUsuarios = () => setRefresh((prev) => !prev);

  const handleDelete = async (idUser: number) => {
    try {
      const result = await Swal.fire({
        title: "¿Estás seguro?",
        text: "Esta acción no se puede revertir!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Sí, eliminar!",
        cancelButtonText: "Cancelar",
      });

      if (result.isConfirmed) {
        await UserService.delete(idUser);
        await Swal.fire({
          title: "Eliminado!",
          text: "Usuario eliminado",
          icon: "success",
        });
        handleRefreshUsuarios();
      }
    } catch (error) {
      console.error("Ocurrió un error al eliminar usuario:", error);
      await Swal.fire({
        title: "Error al eliminar usuario",
        text: "No se pudo completar la acción",
        icon: "error",
      });
    }
  };

  const handleEdit = (user: User) => {
    setUsuarioSeleccionado(user);
    setModal(true);
  };

  const handleCreate = () => {
    setUsuarioSeleccionado(null);
    setModal(true);
  };

  const activateUser = async (idUser: number) => {
    try {
      await UserService.activate(idUser);
      await Swal.fire({
        title: "Activado!",
        text: "Usuario activado",
        icon: "success",
      });
      handleRefreshUsuarios();
    } catch (error) {
      console.error("Ocurrió un error al activar usuario:", error);
      await Swal.fire({
        title: "Error al activar usuario",
        text: "No se pudo completar la acción",
        icon: "error",
      });
    }
  };
  return (
    <div className={styles.containerUsers}>
      <div className={styles.header}>
        <h2>Gestionar Usuarios</h2>
      </div>
      <div className={styles.contentTable}>
        <div className={styles.contentButton}>
          <button
            title="Crear usuario"
            className={styles.addButton}
            onClick={handleCreate}
          >
            Agregar Admin
          </button>
        </div>
        <table className={styles.table}>
          <thead className={styles.thead}>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Rol</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody className={styles.tbody}>
            {usuarios ? usuarios.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.nombre}</td>
                <td>{user.rol}</td>
                <td>
                  {user.estado ? (
                    <span className={styles.buttonActivo}>Activo</span>
                  ) : (
                    <span className={styles.buttonInactivo}>Inactivo</span>
                  )}
                </td>
                <td>
                  <button
                    title="Editar usuario"
                    className={styles.buttonEdit}
                    onClick={() => handleEdit(user)}
                  >
                    <MdModeEdit size={22} />
                  </button>
                  {user.estado ? (
                    <button
                      title="Eliminar usuario"
                      className={styles.buttonDelete}
                      onClick={() => handleDelete(user.id!)}
                    >
                      <FaRegTrashAlt size={19} />
                    </button>
                  ) : (
                    <button
                      title="Reactivar usuario"
                      className={styles.buttonActivate}
                      onClick={() => activateUser(user.id!)}
                    >
                      <FiRefreshCw size={19} />
                    </button>
                  )}
                </td>
              </tr>
            )): <p>No hay usuarios disponibles</p>}
          </tbody>
        </table>
        <div className={styles.pagination}>
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      </div>
      {modal && (
        <ModalUsers
          usuario={usuarioSeleccionado || undefined}
          onSuccess={handleRefreshUsuarios}
          closeModal={() => {
            setModal(false);
          }}
        />
      )}
    </div>
  );
};

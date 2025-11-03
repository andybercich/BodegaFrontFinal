import { useState, type FC } from "react";
import type { Direction } from "../../../../types/Directions/Direction";
import styles from "./ContainerDirecciones.module.css";
import { ModalDirecciones } from "../../Modals/ModalDirecciones/ModalDirecciones";

interface ContainerDireccion {
  direcciones: Direction[];
}

export const ContainerDirecciones: FC<ContainerDireccion> = ({
  direcciones,
}) => {
  const [editar, setEditar] = useState<boolean>(false);
  const [direccion, setDireccion] = useState<Direction>();

  return (
    <div className={styles.containerDirections}>
      {direcciones.length === 0 ? (
        <p>No tienes direcciones guardadas</p>
      ) : (
        <>
          <h4>Tus Direcciones</h4>
          <div className={styles.direction}>
            {direcciones.map((direccion) => (
              <div
                onClick={() => {
                  setEditar(!editar);
                  setDireccion(direccion);
                }}
                className={styles.divDirection}
                key={direccion.id}
              >
                <p>
                  {direccion.provincia}, {direccion.localidad} , {direccion.codigoPostal}
                </p>
              </div>
            ))}
            {editar && direccion ? (
              <ModalDirecciones
                direccionInicial={direccion}
                onClose={setEditar}
              ></ModalDirecciones>
            ) : null}
          </div>
        </>
      )}
    </div>
  );
};

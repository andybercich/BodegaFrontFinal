import React, { useState, useEffect, useCallback } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import Map, { Marker } from "react-map-gl/maplibre";
import styles from "./ModalDirecciones.module.css";
import type { Direction } from "../../../../types/Directions/Direction";
import { useUserStore } from "../../../../store/storeUser";
import { DirectionService } from "../../../../services/DirectionService/DirectionService";
import Swal from "sweetalert2";

interface Address {
  country?: string;
  state?: string;
  city?: string;
  town?: string;
  village?: string;
  road?: string;
  house_number?: string;
  postcode?: string;
}

interface Suggestion {
  lat: string;
  lon: string;
  address: Address;
}

const INITIAL_POS = { lat: -34.6037, lng: -58.3816 };

interface ModalProps {
  onClose: (value: boolean) => void;
  direccionInicial?: Direction;
}

export const ModalDirecciones: React.FC<ModalProps> = ({
  onClose,
  direccionInicial,
}) => {
  const [direccionInput, setDireccionInput] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [selectedSuggestion, setSelectedSuggestion] =
    useState<Suggestion | null>(null);
  const { user, addDireccion, removeDireccion } = useUserStore();
  const [codigoPostalInput, setCodigoPostalInput] = useState(
    direccionInicial && Number(direccionInicial?.codigoPostal) !== 0
      ? direccionInicial.codigoPostal.toString()
      : ""
  );
  const [markerPos, setMarkerPos] = useState(INITIAL_POS);
  const [viewState, setViewState] = useState({ ...INITIAL_POS, zoom: 15 });

  const onDelete = async () => {
    console.log(user);
    if (!user || !direccionInicial) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No hay dirección seleccionada o usuario logueado.",
        confirmButtonColor: "#d33",
      });
      return;
    }

    const result = await Swal.fire({
      title: "¿Eliminar dirección?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      try {
        console.log(direccionInicial.id);
        await DirectionService.delete(direccionInicial.id);
        Swal.fire({
          icon: "success",
          title: "Eliminada",
          text: "La dirección fue eliminada correctamente.",
          confirmButtonColor: "#3085d6",
        });
        removeDireccion(direccionInicial.id);
        onClose(false);
      } catch (error) {
        console.error("Error al eliminar dirección", error);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "No se pudo eliminar la dirección. Intenta nuevamente.",
          confirmButtonColor: "#d33",
        });
      }
    }
  };

  const onSubmit = async () => {
    if (!user?.id) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No hay usuario logueado",
        confirmButtonColor: "#d33",
      });
      return;
    }

    if (!selectedSuggestion && !direccionInicial) {
      Swal.fire({
        icon: "warning",
        title: "Atención",
        text: "Selecciona una dirección válida del buscador",
        confirmButtonColor: "#3085d6",
      });
      return;
    }

    const source = selectedSuggestion || {
      lat: markerPos.lat.toString(),
      lon: markerPos.lng.toString(),
      address: {
        country: "Argentina",
        state: direccionInicial?.provincia,
        city: direccionInicial?.localidad,
        road: direccionInicial?.calle,
        house_number: direccionInicial?.numero.toString(),
        postcode: direccionInicial?.codigoPostal.toString(),
      },
    };

    const nuevaDireccion: Direction = {
      id: direccionInicial?.id || 0,
      estado: true,
      pais: source.address.country || "Argentina",
      provincia: source.address.state || "",
      localidad: source.address.city || "",
      calle: source.address.road || "",
      numero: Number(source.address.house_number) || 0,
      codigoPostal: codigoPostalInput,
      usuarios: [],
    };

    try {
      let response: Direction;
      if (direccionInicial) {
        response = await DirectionService.update(
          direccionInicial.id,
          nuevaDireccion
        );
        Swal.fire({
          icon: "success",
          title: "Dirección actualizada",
          text: "La dirección fue editada correctamente.",
          confirmButtonColor: "#3085d6",
        });
        addDireccion(response);
      } else {
        response = await DirectionService.save(nuevaDireccion);
        Swal.fire({
          icon: "success",
          title: "Dirección guardada",
          text: "La dirección fue agregada correctamente.",
          confirmButtonColor: "#3085d6",
        });
      }
      addDireccion(response);
      console.log("Dirección guardada/actualizada:", response);
      onClose(false);
    } catch (error) {
      console.error("Error al guardar dirección", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo guardar la dirección. Intenta nuevamente.",
        confirmButtonColor: "#d33",
      });
    }
  };

  useEffect(() => {
    if (!direccionInicial) return;

    const fetchInitial = async () => {
      const query = [
        direccionInicial.calle,
        direccionInicial.numero,
        direccionInicial.localidad,
        direccionInicial.provincia,
        direccionInicial.pais,
      ]
        .filter(Boolean)
        .join(", ");
      setDireccionInput(query);

      Swal.fire({
        title: "Cargando dirección...",
        html: "Por favor espera",
        didOpen: () => {
          Swal.showLoading();
        },
        allowOutsideClick: false,
        allowEscapeKey: false,
        showConfirmButton: false,
      });

      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
            query
          )}&addressdetails=1`
        );
        const data = await res.json();
        if (data.length) {
          const first = data[0];
          const lat = parseFloat(first.lat);
          const lng = parseFloat(first.lon);
          setMarkerPos({ lat, lng });
          setViewState((prev) => ({ ...prev, latitude: lat, longitude: lng }));
        }
      } catch (e) {
        console.error(e);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "No se pudo obtener la dirección",
          confirmButtonColor: "#d33",
        });
      } finally {
        Swal.close(); // cerrar loading
      }
    };

    fetchInitial();
  }, [direccionInicial]);

  const formatAddress = useCallback((address: Address) => {
    return [
      address.state,
      address.city || address.town || address.village,
      address.road,
      address.house_number,
      address.postcode,
    ]
      .filter(Boolean)
      .join(", ");
  }, []);

  const handleInputChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setDireccionInput(value);
      if (value.length < 3) return setSuggestions([]);
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&q=${encodeURIComponent(
            value
          )}&countrycodes=ar`
        );
        const data = await res.json();
        setSuggestions(data.slice(0, 10));
      } catch (e) {
        console.error(e);
      }
    },
    []
  );

  const handleSelect = useCallback(
    (s: Suggestion) => {
      const lat = parseFloat(s.lat);
      const lng = parseFloat(s.lon);
      setMarkerPos({ lat, lng });
      setViewState((prev) => ({ ...prev, latitude: lat, longitude: lng }));
      setDireccionInput(formatAddress(s.address));
      setSuggestions([]);
      setSelectedSuggestion(s);
      setCodigoPostalInput(s.address.postcode || "");
    },
    [formatAddress]
  );

  const handleMarkerDrag = useCallback(
    async (e: any) => {
      const { lng, lat } = e.target.getLngLat();
      setMarkerPos({ lat, lng });
      setViewState((prev) => ({ ...prev, latitude: lat, longitude: lng }));
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&addressdetails=1`
        );
        const data = await res.json();
        setDireccionInput(formatAddress(data.address || {}));
        setSelectedSuggestion({
          lat: lat.toString(),
          lon: lng.toString(),
          address: data.address || {},
        });
        setCodigoPostalInput(data.address?.postcode || "");
      } catch (e) {
        console.error(e);
      }
    },
    [formatAddress]
  );

  return (
    <div className={styles.modal_backdrop} onClick={() => onClose(false)}>
      <div
        className={styles.modal_content}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{direccionInicial ? "Editar Dirección" : "Buscar Dirección"}</h2>

        <div className={styles.suggestionsWrapper}>
          <input
            type="text"
            value={direccionInput}
            onChange={handleInputChange}
            placeholder="Escribí la calle..."
            className={styles.input}
            aria-label="Buscar dirección"
          />
          {suggestions.length > 0 && (
            <div className={styles.suggestions} role="listbox">
              {suggestions.map((s, i) => (
                <div
                  key={i}
                  className={styles.suggestion}
                  onClick={() => handleSelect(s)}
                  role="option"
                  tabIndex={0}
                  onKeyPress={(e) => e.key === "Enter" && handleSelect(s)}
                >
                  {formatAddress(s.address)}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={styles.mapContainer}>
          <Map
            {...viewState}
            initialViewState={{
              latitude: markerPos.lat,
              longitude: markerPos.lng,
              zoom: 15,
            }}
            onMove={(evt) =>
              setViewState({
                lat: evt.viewState.latitude,
                lng: evt.viewState.longitude,
                zoom: evt.viewState.zoom,
              })
            }
            style={{ width: "100%", height: "100%" }}
            mapStyle="https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json"
            mapLib={import("maplibre-gl")}
          >
            <Marker
              longitude={markerPos.lng}
              latitude={markerPos.lat}
              color="red"
              draggable
              onDragEnd={handleMarkerDrag}
            />
          </Map>
        </div>

        <input
          type="text"
          required
          value={codigoPostalInput === "" ? "" : codigoPostalInput}
          onChange={(e) => setCodigoPostalInput(e.target.value)}
          placeholder="Código Postal"
          className={styles.codigoPostalInput}
          aria-label="Código postal"
        />

        <div className={styles.modal_actions}>
          <button
            className={`${styles.modal_btn} ${styles.modal_btn_close}`}
            onClick={() => onClose(false)}
          >
            Cerrar
          </button>

          {direccionInicial && (
            <button
              className={`${styles.modal_btn} ${styles.modal_btn_delete}`}
              onClick={onDelete}
            >
              Eliminar
            </button>
          )}

          <button
            className={`${styles.modal_btn} ${styles.modal_btn_save}`}
            onClick={onSubmit}
          >
            {direccionInicial ? "Guardar Cambios" : "Guardar Dirección"}
          </button>
        </div>
      </div>
    </div>
  );
};

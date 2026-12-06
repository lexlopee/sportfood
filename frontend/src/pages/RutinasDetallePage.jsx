import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axiosClient from "../api/axiosClient";

function RutinasDetallePage() {
    const { id } = useParams();
    const [ejercicios, setEjercicios] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(false);

    const cargarEjercicios = async () => {
        setCargando(true);
        setError(null);

        try {
            const respuesta = await axiosClient.get(`/routines/${id}/exercises`);
            setEjercicios(respuesta.data || []);
        } catch (e) {
            setError("No se han podido cargar los detalles de las rutinas")
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarEjercicios() ;
    }, [id]);

    return (
        <div>
            <h2>Rutina {id}</h2>
            {error && <p>{error}</p>}
            {cargando && <p>Cargando...</p>}

            <ul>
                {ejercicios.map((e) => (
                    <li key={e.idEjercicio}>
                        {e.idExterno}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default RutinasDetallePage;
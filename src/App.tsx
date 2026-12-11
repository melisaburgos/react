import { useState } from "react";
import { DataTable } from "./components/DataTable";

import type { Estudiante } from "./types/estudiante";
import type { Asignatura } from "./types/asignatura";

import {
    estudiantes,
    columnasEstudiantes
} from "./data/datos-estudiantes";

import {
    asignaturas,
    columnasAsignaturas
} from "./data/datos-asignaturas";

import { calcularDiferenciaDias } from "./utils/fechas";

import "./App.css";

function App() {

    const [datosEstudiantes, setDatosEstudiantes] =
        useState<Estudiante[]>(estudiantes);

    const [datosAsignaturas, setDatosAsignaturas] =
        useState<Asignatura[]>(asignaturas);

    const diferenciaDias = calcularDiferenciaDias(
        new Date(2026, 11, 1),
        new Date(2026, 11, 11)
    );

    return (
        <main>
            <h1>Sistema de Gestión Universitaria</h1>

            <p>Días transcurridos desde el inicio: {diferenciaDias}</p>

            <section>
                <h2>Estudiantes</h2>

                <DataTable<Estudiante>
                    datos={datosEstudiantes}
                    columnas={columnasEstudiantes}
                    onGuardar={(id, cambios) => {
                        setDatosEstudiantes(anterior =>
                            anterior.map(fila =>
                                fila.id === id
                                    ? { ...fila, ...cambios, id: fila.id }
                                    : fila
                            )
                        );
                    }}
                />
            </section>

            <section>
                <h2>Asignaturas</h2>

                <DataTable<Asignatura>
                    datos={datosAsignaturas}
                    columnas={columnasAsignaturas}
                    onGuardar={(id, cambios) => {
                        setDatosAsignaturas(anterior =>
                            anterior.map(fila =>
                                fila.id === id
                                    ? { ...fila, ...cambios, id: fila.id }
                                    : fila
                            )
                        );
                    }}
                />
            </section>
        </main>
    );
}

export default App;
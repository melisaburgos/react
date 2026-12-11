import type { Asignatura } from "../types/asignatura";
import type { Columna } from "../types/data-table";

export const asignaturas: Asignatura[] = [
    {
        id: "A001",
        nombre: "Programación",
        creditos: 6,
        profesor: "Daniel Pérez",
        curso: 1
    },
    {
        id: "A002",
        nombre: "Base de datos",
        creditos: 8,
        profesor: "Ana López",
        curso: 2
    }
];

export const columnasAsignaturas: Columna<Asignatura>[] = [
    { clave: "id", titulo: "ID" },
    {
        clave: "nombre",
        titulo: "Asignatura",
        editar: valor => ({ nombre: valor })
    },
    {
        clave: "creditos",
        titulo: "Créditos",
        tipoEntrada: "number",
        editar: valor => ({ creditos: Number(valor) })
    },
    {
        clave: "profesor",
        titulo: "Profesor",
        editar: valor => ({ profesor: valor })
    },
    {
        clave: "curso",
        titulo: "Curso",
        tipoEntrada: "number",
        editar: valor => ({ curso: Number(valor) })
    }
];
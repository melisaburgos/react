import type { Estudiante } from "../types/estudiante";
import type { Columna } from "../types/data-table";

export const estudiantes: Estudiante[] = [
    {
        id: "E001",
        nombre: "Laura",
        apellidos: "García López",
        email: "laura@example.com",
        fechaNacimiento: new Date("2003-05-15"),
        carrera: "Ingeniería Informática"
    },
    {
        id: "E002",
        nombre: "Carlos",
        apellidos: "Martínez Ruiz",
        email: "carlos@example.com",
        fechaNacimiento: new Date("2004-03-20"),
        carrera: "Matemáticas"
    }
];

export const columnasEstudiantes: Columna<Estudiante>[] = [
    { clave: "id", titulo: "ID" },
    {
        clave: "nombre",
        titulo: "Nombre",
        editar: valor => ({ nombre: valor })
    },
    {
        clave: "apellidos",
        titulo: "Apellidos",
        editar: valor => ({ apellidos: valor })
    },
    {
        clave: "email",
        titulo: "Correo electrónico",
        tipoEntrada: "email",
        editar: valor => ({ email: valor })
    },
    {
        clave: "carrera",
        titulo: "Carrera",
        editar: valor => ({ carrera: valor })
    }
];
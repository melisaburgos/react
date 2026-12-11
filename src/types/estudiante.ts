export interface Estudiante {
    readonly id: string;
    nombre: string;
    apellidos: string;
    email: string;
    fechaNacimiento: Date;
    carrera: string;
}
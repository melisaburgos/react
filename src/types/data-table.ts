export interface Columna<T> {
    clave: keyof T;
    titulo: string;
    tipoEntrada?: "text" | "number" | "email";
    editar?: (valor: string) => Partial<T>;
}

export interface DataTableProps<T> {
    datos: T[];
    columnas: Columna<T>[];
    onGuardar: (id: string | number, cambios: Partial<T>) => void;
}
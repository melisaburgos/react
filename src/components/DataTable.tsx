import { useState } from "react";
import type { DataTableProps }  from "../types/data-table";

export function DataTable<T extends {readonly id: string | number}>({
    datos,
    columnas,
    onGuardar

} : DataTableProps<T>) {

    const [idEditando, setIdEditando] =
    useState<string | number | null>(null);

    const [borrador, setBorrador] =
    useState<Partial<T>>({});

    function iniciarEdicion(fila: T): void {
    setIdEditando(fila.id);
    setBorrador({});
}
function cancelarEdicion(): void {
    setIdEditando(null);
    setBorrador({});
}
       
   function guardarEdicion(): void {
      if (idEditando !== null) {
        onGuardar(idEditando, borrador);
        cancelarEdicion();
    }
}    

    return (
        <form onSubmit={(evento) => {
            evento.preventDefault();
            guardarEdicion();
        }}>
            <table>
                <thead>
                    <tr>
                        {columnas.map((columna) => (
                            <th key={String(columna.clave)}>
                                {columna.titulo}
                            </th>
                        ))}
                        <th>Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {datos.map((fila) => (
                        <tr key={fila.id}>
                            {columnas.map((columna) => (
                             <td key={String(columna.clave)}>

                                {idEditando === fila.id &&
                                columna.clave !== "id" &&
                                columna.editar ? (

                                    <input
                                    type={columna.tipoEntrada ?? "text"}
                                    aria-label={columna.titulo}
                                    required
                                    defaultValue={
                                        String(fila[columna.clave] ?? "")
                                    }
                                    onChange={(evento) => {
                                        const cambios = columna.editar?.(
                                            evento.currentTarget.value
                                        );
                                        setBorrador(anterior => ({
                                            ...anterior,
                                            ...cambios
                                        }));
                                    }}
                                    />
                                ) : (
                                    String(fila[columna.clave] ?? "")
                                )}
                             </td>   
                            ))}
                            <td>
                                {idEditando === fila.id ? (
                                    <>
                                    <button key="guardar" type="submit">
                                   Guardar
                               </button>

                                    <button
                                        type="button"
                                        onClick={cancelarEdicion}
                                    >
                                        Cancelar
                                    </button>
                                    </>
                                ) : (
                                  <button
                                  key="editar"
                                  type="button"
                                  disabled={idEditando !== null}
                                  onClick={(evento) => {
                                  evento.preventDefault();
                                  iniciarEdicion(fila);
                                  }}
                                  >
                                  Editar
                                </button>  
                                )}
                                 </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </form>
        );
    }

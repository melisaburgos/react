# Laboratorio práctico 3 – Desarrollo de UI estricta y documentación final

## 1. Objetivo

Desarrollar una interfaz de usuario mediante React y TypeScript, aplicando los conocimientos adquiridos en los laboratorios anteriores.

El proyecto consiste en un sistema de gestión universitaria que permite visualizar y editar información de estudiantes y asignaturas mediante un componente genérico reutilizable.

El objetivo principal es comprobar cómo el tipado estático de TypeScript permite reducir errores, mejorar la mantenibilidad del código y facilitar la escalabilidad de una aplicación frente al desarrollo con JavaScript estándar.

## 2. Tecnologías utilizadas

- React.
- TypeScript.
- JavaScript.
- Vite.
- Node.js.
- npm.
- ESLint.
- date-fns.
- HTML y CSS.
- Visual Studio Code.
- Git y GitHub.

## 3. Arquitectura y organización del proyecto

La Actividad 4 se ha organizado en dos repositorios independientes:

- `typescript`: laboratorios 1 y 2, incluyendo la refactorización mediante análisis exhaustivo del laboratorio 3.
- `react`: desarrollo de la interfaz de usuario, componentes genéricos, edición de datos, librerías externas y documentación final.

### 3.1. Estructura principal del repositorio React

```text
react/
├── docs/
│   └── arquitectura-final.md
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── DataTable.tsx
│   ├── data/
│   │   ├── datos-asignaturas.ts
│   │   └── datos-estudiantes.ts
│   ├── types/
│   │   ├── asignatura.ts
│   │   ├── data-table.ts
│   │   └── estudiante.ts
│   ├── utils/
│   │   └── fechas.ts
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

### 3.2. Separación de responsabilidades

Se ha elegido una arquitectura modular, organizando los archivos según su finalidad.

| Archivo | Responsabilidad |
|---|---|
| estudiante.ts | Definición del modelo de estudiante. |
| asignatura.ts | Definición del modelo de asignatura. |
| data-table.ts | Contratos y propiedades del componente genérico. |
| datos-estudiantes.ts | Datos de prueba y columnas de estudiantes. |
| datos-asignaturas.ts | Datos de prueba y columnas de asignaturas. |
| DataTable.tsx | Visualización y edición de registros. |
| fechas.ts | Funciones utilitarias relacionadas con fechas. |
| App.tsx | Gestión de estados y composición de la interfaz. |
| App.css | Estilos específicos de la aplicación. |
| index.css | Estilos generales y configuración visual. |
| main.tsx | Punto de entrada de React. |
| index.html | Documento HTML principal. |
| favicon.svg | Icono personalizado de la aplicación. |

Se ha optado por mantener las entidades en archivos independientes en lugar de agrupar todas las definiciones en un único archivo.

Esta decisión facilita la localización de errores, la reutilización de las interfaces, el mantenimiento y la incorporación de nuevas funcionalidades.

Durante la revisión final del proyecto se han separado los datos de prueba y la configuración de las columnas en una carpeta independiente denominada `data/`.

Esta reorganización permite diferenciar las definiciones de tipos de los datos utilizados por la aplicación, reduciendo el contenido de `App.tsx` y mejorando la separación de responsabilidades.

También se han eliminado los recursos de demostración generados inicialmente por Vite que no eran utilizados por la aplicación.

### 3.3. Diseño de la interfaz de usuario

Se ha personalizado la interfaz mediante CSS estándar, sin incorporar frameworks ni dependencias adicionales de diseño.

Se ha elegido una estética institucional basada en una combinación de azul oscuro, blanco y gris claro.

Las principales mejoras realizadas son:

- Encabezado principal personalizado.
- Tablas organizadas con filas alternas.
- Diferenciación visual de los botones de edición, guardado y cancelación.
- Campos de edición con estilos personalizados.
- Adaptación mediante media queries y desplazamiento horizontal de las tablas en pantallas pequeñas.
- Indicadores visuales de enfoque para la navegación mediante teclado.
- Personalización del título del navegador.
- Creación de un favicon universitario en formato SVG.
- Configuración del idioma de la aplicación en español.

Estas mejoras mantienen la lógica funcional del componente genérico y favorecen la legibilidad y la usabilidad de la aplicación.

Mediante `import` y `export`, cada módulo puede utilizar las definiciones necesarias sin duplicar código.

## 4. Refactorización y análisis exhaustivo mediante never

En el laboratorio 2 se desarrolló la función `generarReporte`, encargada de generar un mensaje descriptivo según el estado de una matrícula universitaria.

Durante el laboratorio 3 se ha mejorado esta función incorporando el análisis exhaustivo mediante el tipo `never`.

```typescript
default:
    const comprobacionExhaustiva: never = estado;
    throw new Error(
        `Estado no contemplado: ${comprobacionExhaustiva}`
    );
```

El tipo `never` permite comprobar que todos los estados posibles de la unión discriminada han sido contemplados.

### 4.1. Prueba de escalabilidad

Para comprobar su funcionamiento, se añadió temporalmente una cuarta interfaz denominada `MatriculaCancelada` a la unión discriminada.

Como el nuevo estado no estaba contemplado en el `switch`, TypeScript detectó un error de tipado.

Después de comprobar este comportamiento, se eliminó el estado temporal y se restauraron los tres estados originales:

- ACTIVA.
- SUSPENDIDA.
- FINALIZADA.

La comprobación final se realizó sin errores.

En JavaScript estándar, un estado no contemplado podría pasar inadvertido hasta la ejecución de la aplicación. TypeScript permite detectar este problema durante el desarrollo.

## 5. Uniones discriminadas

La unión discriminada `EstadoMatricula`, desarrollada en el laboratorio 2, permite representar diferentes estructuras mediante una propiedad común denominada `tipo`.

```typescript
export type EstadoMatricula =
    | MatriculaActiva
    | MatriculaSuspendida
    | MatriculaFinalizada;
```

Cada estado contiene únicamente las propiedades necesarias para representar su situación.

| Estado | Información asociada |
|---|---|
| ACTIVA | Array de asignaturas. |
| SUSPENDIDA | Motivo de suspensión. |
| FINALIZADA | Nota media. |

TypeScript identifica las propiedades disponibles mediante el discriminante, evitando acceder accidentalmente a propiedades que no corresponden al estado seleccionado.

Este mecanismo reduce combinaciones de datos incompatibles y facilita la comprobación exhaustiva mediante `never`.

## 6. Desarrollo del componente genérico DataTable

Se ha desarrollado desde cero un componente React denominado `DataTable<T>`.

Su finalidad es representar diferentes entidades utilizando una misma estructura de tabla.

El componente recibe mediante props un array de datos, un array de columnas y una función para guardar las modificaciones.

```typescript
export interface DataTableProps<T> {
    datos: T[];
    columnas: Columna<T>[];
    onGuardar: (
        id: string | number,
        cambios: Partial<T>
    ) => void;
}
```

Cada columna utiliza `keyof T` para garantizar que la clave seleccionada pertenece al modelo de datos correspondiente.

```typescript
export interface Columna<T> {
    clave: keyof T;
    titulo: string;
    tipoEntrada?: "text" | "number" | "email";
    editar?: (valor: string) => Partial<T>;
}
```

El componente se ha utilizado con dos entidades diferentes:

- `DataTable<Estudiante>`.
- `DataTable<Asignatura>`.

Se ha establecido una restricción genérica que requiere un identificador de tipo `string` o `number`, permitiendo identificar las filas de forma estable.

### 6.1. Ventajas de los genéricos

Los genéricos permiten reutilizar un componente sin perder la información sobre los tipos de datos que recibe.

Gracias a esta implementación, no ha sido necesario desarrollar una tabla independiente para cada entidad.

Además, TypeScript permite detectar claves inexistentes, propiedades obligatorias ausentes y tipos incompatibles antes de ejecutar la aplicación.

## 7. Edición de filas mediante Partial

Para gestionar la edición se ha utilizado el tipo de utilidad `Partial<T>` junto con el hook `useState` de React.

```typescript
const [idEditando, setIdEditando] =
    useState<string | number | null>(null);

const [borrador, setBorrador] =
    useState<Partial<T>>({});
```

El estado `idEditando` permite identificar la fila seleccionada.

El estado `borrador` almacena temporalmente las modificaciones realizadas por el usuario.

`Partial<T>` convierte las propiedades de la entidad en opcionales, permitiendo almacenar únicamente los campos modificados sin exigir que el usuario introduzca todos los datos nuevamente.

### 7.1. Funcionalidades implementadas

- Edición de estudiantes.
- Edición de asignaturas.
- Guardado de modificaciones.
- Cancelación de modificaciones.
- Conversión de campos numéricos.
- Validación básica mediante campos HTML.
- Protección de los identificadores.
- Bloqueo de otras filas de la misma tabla durante la edición.

Al guardar los cambios, se combinan los datos originales con el estado temporal, conservando el identificador de la entidad.

Los cambios se almacenan en memoria mediante `useState`. Al recargar la página, se recuperan los valores originales, ya que el laboratorio no requiere implementar persistencia.

## 8. Manejo de librerías externas

Se ha instalado la librería `date-fns`, versión 4.4.0, para realizar operaciones relacionadas con fechas.

```bash
npm install date-fns
```

Esta librería incluye sus propias definiciones de tipos, por lo que no ha sido necesario instalar un paquete adicional de declaraciones TypeScript.

Se ha creado una función utilitaria independiente en `src/utils/fechas.ts`.

```typescript
import {
    differenceInCalendarDays,
    isValid
} from "date-fns";

export function calcularDiferenciaDias(
    fechaInicio: Date,
    fechaFin: Date
): number {
    if (!isValid(fechaInicio) || !isValid(fechaFin)) {
        throw new Error(
            "Las fechas introducidas no son válidas"
        );
    }

    return differenceInCalendarDays(
        fechaFin,
        fechaInicio
    );
}
```

La función recibe dos parámetros de tipo `Date` y devuelve un resultado de tipo `number`.

Se ha elegido calcular la diferencia en días naturales, independientemente de las horas.

### 8.1. Verificación del funcionamiento

Se ha integrado la función en `App.tsx`, utilizando las siguientes fechas:

- Fecha de inicio: 1 de diciembre de 2026.
- Fecha de finalización: 11 de diciembre de 2026.
- Resultado obtenido: 10 días.

El resultado se ha visualizado correctamente en el navegador.

La función también incorpora una validación para detectar fechas inválidas, aunque este caso específico no se ha probado todavía.

## 9. Depuración y resolución de incidencias

Durante el desarrollo del componente `DataTable` se detectó una incidencia relacionada con la edición de filas.

Al pulsar el botón Editar, el estado de edición se activaba, pero inmediatamente volvía a su valor inicial, impidiendo modificar los datos.

### 9.1. Proceso de diagnóstico

Se utilizaron las herramientas de desarrollo de Chrome y las instrucciones `console.log` y `console.trace` para comprobar la ejecución de las funciones.

La secuencia detectada fue:

1. Activación de la edición.
2. Actualización del estado con el identificador de la fila.
3. Envío involuntario del formulario.
4. Ejecución de la función de guardado.
5. Restablecimiento del estado de edición.

### 9.2. Solución aplicada

Se incorporó `evento.preventDefault()` al evento del botón Editar y se utilizaron claves diferenciadas para los botones Editar y Guardar.

```tsx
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
```

Después de aplicar la corrección, se verificó correctamente la edición, el guardado y la cancelación de modificaciones.

Finalmente, se eliminaron las instrucciones temporales de diagnóstico.

Esta incidencia demuestra que TypeScript permite detectar numerosos errores de tipado, pero no sustituye las pruebas funcionales ni la depuración de errores de comportamiento en tiempo de ejecución.

## 10. Comparación entre TypeScript y JavaScript estándar

| Característica | JavaScript | TypeScript |
|---|---|---|
| Tipado estático | No incorporado | Sí |
| Interfaces | No incorporadas | Sí |
| Genéricos | No incorporados | Sí |
| Uniones discriminadas | Sin comprobación estática nativa | Sí |
| Análisis exhaustivo mediante never | No incorporado | Sí |
| Tipos de utilidad Partial | No incorporados | Sí |
| Validación de claves mediante keyof | No incorporada | Sí |
| Detección anticipada de incompatibilidades | Requiere herramientas adicionales | Mediante el compilador |
| Reutilización de componentes | Posible | Posible con contratos tipados |
| Validaciones en tiempo de ejecución | Necesarias | También necesarias |

TypeScript permite establecer contratos entre los diferentes componentes de una aplicación.

La utilización de genéricos evita duplicar estructuras, las uniones discriminadas permiten representar estados válidos, el tipo `never` detecta casos no contemplados y `Partial<T>` facilita la gestión de modificaciones temporales.

Estas herramientas reducen la posibilidad de determinados errores en tiempo de ejecución, aunque no los eliminan completamente.

Los tipos de TypeScript desaparecen durante la transformación a JavaScript, por lo que siguen siendo necesarias las validaciones de datos y las pruebas funcionales.

## 11. Pruebas funcionales

Se han realizado pruebas utilizando el servidor de desarrollo de Vite y el navegador Google Chrome.

| Prueba realizada | Resultado |
|---|---|
| Inicio de la aplicación React | Correcto |
| Visualización de estudiantes | Correcto |
| Visualización de asignaturas | Correcto |
| Reutilización del componente genérico | Correcto |
| Edición de estudiantes | Correcto |
| Edición de asignaturas | Correcto |
| Modificación de campos numéricos | Correcto |
| Guardado de modificaciones | Correcto |
| Cancelación de modificaciones | Correcto |
| Protección de identificadores | Correcto |
| Recuperación de datos originales al recargar | Correcto |
| Corrección del envío involuntario del formulario | Correcto |
| Cálculo de diferencia entre fechas | Correcto |
| Análisis exhaustivo mediante never | Correcto |

## 12. Verificación del tipado

Se ha ejecutado el comando solicitado en el enunciado:

```bash
npx tsc --noEmit
```

Además, debido a la organización de los archivos de configuración de Vite, se han realizado comprobaciones específicas:

```bash
npx tsc --noEmit -p tsconfig.app.json
```

```bash
npx tsc --noEmit -p tsconfig.node.json
```

### Resultados obtenidos

- Errores de tipado: 0.
- Errores en Visual Studio Code: 0.
- Advertencias en Visual Studio Code: 0.
- Pruebas funcionales realizadas: satisfactorias.

## 13. Control de versiones

Durante el desarrollo se ha utilizado Git y GitHub para gestionar los cambios mediante ramas de trabajo, commits y Pull Requests.

También se ha utilizado un tablero Kanban para organizar las tareas correspondientes a cada laboratorio y registrar su progreso mediante Issues.

Esta metodología permite mantener un historial de desarrollo, facilitar la revisión de los cambios y conservar una estructura organizada del proyecto.

## 14. Conclusión

La realización de los tres laboratorios ha permitido aplicar progresivamente diferentes conceptos de TypeScript, desde el tipado estricto y la lógica matemática hasta el desarrollo de una interfaz de usuario mediante React.

La utilización de interfaces, genéricos, uniones discriminadas, análisis exhaustivo y tipos de utilidad ha permitido construir una aplicación reutilizable y organizada.

La separación de responsabilidades mediante archivos independientes facilita el mantenimiento y la escalabilidad del proyecto.

Asimismo, las pruebas funcionales y la resolución de incidencias han demostrado la importancia de combinar el tipado estático con la depuración y la verificación del comportamiento real de la aplicación.

Los resultados obtenidos muestran las ventajas de utilizar TypeScript en proyectos de desarrollo de software frente a JavaScript estándar, especialmente en aplicaciones que requieren mantenibilidad, reutilización y seguridad de tipos.

## 15. Repositorios del proyecto

- [TypeScript – Laboratorios 1 y 2](https://github.com/melisaburgos/typescript)
- [React – Laboratorio 3](https://github.com/melisaburgos/react)

## Autora

Melisa Estefanía Burgos López

Bootcamp Corner Estudios – Actividad 4.

# Actividad 4 – React y TypeScript

## Sistema de Gestión Universitaria

Bootcamp Corner Estudios – Laboratorio práctico 3.

## Descripción

Aplicación web desarrollada mediante React, TypeScript y Vite para visualizar y editar información de estudiantes y asignaturas.

El proyecto aplica los conocimientos adquiridos en los laboratorios anteriores, utilizando tipado estricto, componentes genéricos, tipos de utilidad y una arquitectura modular basada en la separación de responsabilidades.

## Tecnologías utilizadas

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![date-fns](https://img.shields.io/badge/date--fns-770C56?style=for-the-badge&logoColor=white)
![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)
![Visual Studio Code](https://img.shields.io/badge/Visual_Studio_Code-007ACC?style=for-the-badge&logoColor=white)


- **React:** desarrollo de la interfaz de usuario.
- **TypeScript:** tipado estático y estricto.
- **Vite:** entorno de desarrollo y compilación.
- **CSS3:** diseño visual y adaptación a diferentes pantallas.
- **Node.js:** entorno de ejecución.
- **ESLint:** análisis y calidad del código.
- **Git:** control de versiones.
- **GitHub:** alojamiento del código y gestión del proyecto.
- **JavaScript:** lógica de programación.
- **HTML5:** estructura de la aplicación.
- **date-fns:** cálculo y validación de fechas.
- **npm:** gestión de dependencias.
- **Visual Studio Code:** entorno de desarrollo.


## Funcionalidades

- Visualización de estudiantes y asignaturas.
- Componente genérico reutilizable `DataTable<T>`.
- Definición de columnas mediante `keyof T`.
- Edición de filas mediante `Partial<T>`.
- Guardado y cancelación de modificaciones.
- Protección de identificadores mediante `readonly`.
- Validación básica de los campos de edición.
- Cálculo de diferencia entre fechas mediante `date-fns`.
- Diseño adaptable mediante CSS estándar.
- Título y favicon personalizados.

## Estructura del proyecto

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

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/melisaburgos/react.git
cd react
```

### 2. Instalar las dependencias

```bash
npm install
```

### 3. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Acceder a la dirección local indicada en la terminal, normalmente:

http://localhost:5173/

## Verificación del tipado

```bash
npx tsc --noEmit
```

Comprobaciones específicas de la aplicación y de la configuración de Vite:

```bash
npx tsc --noEmit -p tsconfig.app.json
npx tsc --noEmit -p tsconfig.node.json
```

## Compilación para producción

```bash
npm run build
```

## Arquitectura

El proyecto mantiene una separación de responsabilidades entre los componentes visuales, los modelos de datos, los datos de prueba y las funciones utilitarias.

Las interfaces de estudiantes y asignaturas proceden del laboratorio 2 del repositorio TypeScript y se han reutilizado manteniendo ambos repositorios independientes.

## Gestión de datos

La aplicación utiliza datos ficticios y gestiona las modificaciones mediante el hook `useState` de React.

Los cambios se almacenan temporalmente en memoria. Al recargar la página se recuperan los datos originales.

No requiere una base de datos ni un servidor backend.

## Librería externa

Se utiliza `date-fns` para calcular la diferencia en días naturales entre dos fechas.

La librería incorpora sus propias definiciones de tipos de TypeScript.

## Documentación técnica

[Laboratorio práctico 3 – Arquitectura final](docs/arquitectura-final.md)

La documentación incluye:

- Arquitectura y separación de responsabilidades.
- Genéricos y componentes reutilizables.
- Uniones discriminadas.
- Análisis exhaustivo mediante `never`.
- Tipos de utilidad `Partial<T>`.
- Integración de librerías externas.
- Depuración y resolución de incidencias.
- Comparación entre TypeScript y JavaScript.
- Pruebas funcionales y comprobaciones de tipado.

## Repositorio relacionado

[TypeScript – Laboratorios prácticos 1 y 2](https://github.com/melisaburgos/typescript)

## Estado de la Actividad 4

- [x] Laboratorio 1 – Inicialización y lógica pura.
- [x] Laboratorio 2 – Arquitectura de acceso a datos.
- [x] Laboratorio 3 – Refactorización y análisis exhaustivo.
- [x] Laboratorio 3 – Desarrollo de UI estricta con React.
- [x] Laboratorio 3 – Manejo de librerías externas.
- [x] Laboratorio 3 – Documentación final.

## Autora

Melisa Estefanía Burgos López

Bootcamp Corner Estudios – Actividad 4.
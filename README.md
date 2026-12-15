# react-ts-generic-ui-aspnetcore

Conjunto de componentes genéricos reutilizables en **React + TypeScript** junto con una aplicación de demostración Full Stack conectada a una Web API en **ASP.NET Core** y **SQL Server**.

El objetivo de esta arquitectura es estandarizar el desarrollo de interfaces de gestión, evitar la duplicación de código en formularios y grillas, y facilitar el mantenimiento mediante el desacoplamiento de la capa de presentación.

---

## Estructura del Repositorio

```text
react-ts-generic-ui-aspnetcore/
│
├── _Generic UI/                     # Componentes reutilizables de interfaz
│   ├── MessageModal                 # Gestión centralizada de notificaciones del sistema
│   ├── DynamicForm                  # Formularios dinámicos con validación por esquema
│   └── Datagrid                     # Grilla de datos con soporte CRUD integrado
│
└── _Demo-React-TS-ASPNetCore/       # Aplicación base de demostración
    ├── _Database/                   # Scripts SQL Server
    ├── Server/                      # Backend Web API en ASP.NET Core
    └── Client/                      # Frontend cliente que implementa _Generic UI
```

---

## Componentes Principales (`_Generic UI`)

- **`MessageModal`**: Componente modal reutilizable para notificaciones del sistema, estilizado con **Bootstrap**.
- **`DynamicForm`**: Generador dinámico de formularios tipados con **React, TypeScript y Bootstrap**, con reglas de validación estrictas definidas mediante **React Hook Form** y **Zod**.
- **`Datagrid`**: Grilla de datos en **React y TypeScript** con ordenamiento, paginación y filtrado dinámico por estado y columna. Integra nativamente `DynamicForm` y `MessageModal` para resolver operaciones de alta, edición y baja.

---

## Aplicación Demo (`_Demo-React-TS-ASPNetCore`)

- **Database (`SQL Server`)**: Scripts de creación de base de datos, tablas, _Triggers_ y _Stored Procedures_ para la gestión e integridad de los datos.
- **Server (`ASP.NET Core`)**: API RESTful encargada de la lógica de negocio, validaciones de servidor y persistencia en **SQL Server**, documentada y testeable mediante **Swagger**.
- **Client (`React + TypeScript`)**: Aplicación web que consume los endpoints de la API e implementa los componentes de `_Generic UI` en un caso práctico de gestión.

---

## Demostración Funcional

[Ver video de demostración funcional](./_Video/React-TS-ASPNETCore-CRU.mp4)

# Lab Backend — Node.js & MySQL

Laboratorio de desarrollo backend construido con **Node.js** y **MySQL 8** sobre Docker, con operaciones CRUD completas mediante consultas parametrizadas y manejo de pools de conexiones (`mysql2/promise`).

## Stack Tecnológico

* **Runtime:** Node.js
* **Base de datos:** MySQL 8 (contenedor Docker `mysql-lab`)
* **Driver:** `mysql2/promise`
* **Variables de entorno:** `dotenv`

## Estructura del Proyecto

    lab-backend/
    ├── db.js            # Configuración y creación del pool de conexiones a MySQL
    ├── usuarios.js      # Módulo CRUD (crearTabla, crearUsuario, listarUsuarios, actualizarUsuario, eliminarUsuario)
    ├── index.js         # Script de prueba del ciclo de vida completo
    ├── .env.example     # Plantilla de variables de entorno requeridas
    └── package.json     # Dependencias y configuración del proyecto

## Requisitos Previos

* Node.js (v18 o superior)
* Docker y Docker Compose (o contenedor MySQL 8 activo)

## Instalación y Uso

1. **Clonar el repositorio e instalar dependencias:**

       git clone [https://github.com/Frios1905/lab-backend.git](https://github.com/Frios1905/lab-backend.git)
       cd lab-backend
       npm install

2. **Configurar las variables de entorno:**

       cp .env.example .env

   Completá `DB_PASSWORD` y los datos de tu instancia en `.env`.

3. **Levantar la base de datos en Docker (si no existe el contenedor):**

       docker run -d --name mysql-lab -e MYSQL_ROOT_PASSWORD=tu_password -e MYSQL_DATABASE=laboratorio -p 3306:3306 mysql:8

4. **Ejecutar el flujo de prueba CRUD:**

       node index.js

## Próximos Pasos

* [ ] Exponer los endpoints CRUD mediante una API REST con **Express**.
* [ ] Agregar validación de datos de entrada y manejo centralizado de errores HTTP.

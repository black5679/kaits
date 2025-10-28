Este proyecto consta de dos aplicaciones principales:

Frontend: desarrollado en React (Vite), compilado y servido con Nginx.

Backend: desarrollado en .NET 9 Web API, expuesto para consumo del frontend.

Base de datos: SQL Server como servicio adicional.

El despliegue se realiza con Docker Compose, lo que permite levantar todo el stack con un solo comando.

🏗️ Estructura del proyecto
/project-root
│── frontend/          # Aplicación React (Vite)
│   ├── src/
│   ├── package.json
│   ├── vite.config.ts
│   └── Dockerfile
│
│── backend/           # API .NET
│   ├── src/Kaits.Api/
│   ├── Kaits.sln
│   └── Dockerfile
│
│── docker-compose.yml # Orquestador de servicios

⚙️ Requisitos previos

Antes de comenzar asegúrate de tener instalado:

Docker

Docker Compose

🚀 Pasos para levantar el proyecto

Clonar el repositorio

git clone https://github.com/tuusuario/tu-repo.git
cd tu-repo


Construir las imágenes
Este comando compila los Dockerfiles del frontend y backend:

docker compose build


Levantar los contenedores en segundo plano

docker compose up -d


Verificar que los servicios estén corriendo

docker ps

Ejecutar el script InitData.sql en el servidor de base de datos

🌐 Acceso a los servicios

Frontend (React + Nginx) → http://localhost:5173

Backend (.NET API) → http://localhost:5000/swagger

Base de datos SQL Server → localhost:1433

🛑 Apagar los contenedores

Para detener todos los servicios:

docker compose down


Si además quieres eliminar volúmenes (datos de la BD):

docker compose down -v

📝 Notas

El frontend usa Vite, por lo que la carpeta de build generada es /dist.

El Nginx está configurado para redirigir todas las rutas al index.html y evitar errores 404 en React Router.

El backend está en modo Development por defecto. Puedes cambiar a Production modificando la variable de entorno en docker-compose.yml.

Las credenciales de acceso al sistema son:
black56717@gmail.com
admin
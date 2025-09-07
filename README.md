# Documentación del Repositorio: Colaborapp
URL del repositorio: https://gitlab.com/4ndrese16-group/colaborapp

# 1. Descripción General
Colaborapp es una aplicación de gestión de proyectos colaborativos que permite a los usuarios crear, organizar y gestionar tableros de tareas de manera eficiente. La plataforma está diseñada para facilitar la colaboración en equipo, proporcionando herramientas para la planificación, seguimiento y ejecución de proyectos.

Proyecto Universitario.
 
# 2. Tecnologías Utilizadas
•	Backend: Node.js, Express, Sequelize, PostgreSQL
•	Frontend: Vue.js, Vuex, Vue Router
•	Autenticación: JSON Web Tokens (JWT)
•	Estilo y Diseño: CSS3, Flexbox, Grid
•	Pruebas: Vitest, Supertest


# 3. Instalación y Configuración

# Backend
1.	Clonar el repositorio:
git clone https://gitlab.com/4ndrese16-group/colaborapp.git
cd colaborapp/backend
2.	Instalar dependencias:
npm install
3.	Configurar variables de entorno:
Crear un archivo .env en la raíz del directorio backend/ con el siguiente contenido:
DB_HOST=localhost
DB_USER=usuario
DB_PASS=contraseña
DB_NAME=colaborapp
JWT_SECRET=secreto
4.	Iniciar el servidor:
npm run dev


# Frontend
1.	Navegar al directorio del frontend:
cd ../frontend
2.	Instalar dependencias:
npm install
3.	Iniciar la aplicación:
npm run serve
5. Uso de la API
La API RESTful del backend está documentada en el archivo backend/README.md. Incluye detalles sobre las rutas disponibles, métodos HTTP, parámetros y ejemplos de respuestas.
6. Contribuciones
Las contribuciones son bienvenidas. Para contribuir:
1.	Crear una rama desde main:
git checkout -b nombre-de-la-rama
2.	Realizar cambios y confirmar:
git add .
git commit -m "Descripción de los cambios"
3.	Subir la rama al repositorio remoto:
git push origin nombre-de-la-rama
4.	Crear un Merge Request a la rama main.
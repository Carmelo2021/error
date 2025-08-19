# Flujo paso a paso del proyecto GeoApp

## 1. Configuración inicial
- Clona el repositorio y navega a la carpeta del proyecto.
- Instala las dependencias con `npm install`.
- Crea un archivo `.env` con tus credenciales de MongoDB Atlas y correo.

## 2. Estructura de datos
- Cada usuario tiene: nombre, correo y ubicación (GeoJSON Point).
- El archivo JSON de usuarios debe tener la estructura:
  ```json
  {
    "nombre": "Juan Pérez",
    "correo": "juan@email.com",
    "location": { "type": "Point", "coordinates": [longitud, latitud] }
  }
  ```

## 3. Backend (Express + Mongoose)
- Define el modelo `User` con Mongoose y un índice 2dsphere en `location`.
- Carga los usuarios desde el JSON y guárdalos en MongoDB.
- Expón rutas para:
  - Renderizar el mapa con usuarios (`/`).
  - Buscar usuarios cercanos (`/cercanos/:id`).
  - Enviar correos (`/contactar`, `/promocionar`).

## 4. Frontend (EJS + Leaflet)
- Muestra un mapa con los usuarios como marcadores.
- Al hacer click en un marcador, muestra un panel lateral con menú:
  - **Info:** muestra datos del usuario.
  - **Contactar:** muestra formulario de correo.
  - **Promocionar:** resalta usuarios cercanos y muestra formulario con sus correos.

## 5. Interactividad
- El panel lateral se actualiza según la opción seleccionada.
- El formulario de correo usa Nodemailer en el backend.

## 6. Variables de entorno
- Guarda credenciales y URIs en `.env`.

## 7. Ejecución
- Inicia el servidor con `npm start` o `node app.js`.
- Accede a `http://localhost:3000` para ver la app.

---

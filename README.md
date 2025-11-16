# 🎧 Spotify Auth Backend (NestJS)

Este proyecto es un backend construido con **NestJS** que maneja la autenticación con **Spotify OAuth 2.0**, permitiendo obtener el **access token** y el **refresh token** para consumir la API de Spotify desde aplicaciones frontend.

El backend expone endpoints para:
- Redirigir al usuario a Spotify para autorización  
- Recibir el `code` de Spotify  
- Intercambiar el `code` por un `access_token` válido  
- Refrescar el token usando el `refresh_token`  

---

## 🚀 Tecnologías Utilizadas

- **NestJS**
- **Axios**
- **Spotify Web API**
- **Typescript**

---

## 📂 Estructura del Proyecto
```
src/
│── main.ts
│── app.module.ts
└── spotify/
├── spotify.controller.ts
└── spotify.service.ts
```

---

## ⚙️ Instalación

Clona el repositorio:

```bash
git clone <tu-repositorio>
cd backend
```

Instala dependencias:
```
npm install
```

## 🔐 Variables de Entorno
Crea un archivo .env en la raíz del backend:
```
SPOTIFY_CLIENT_ID=tu_client_id
SPOTIFY_CLIENT_SECRET=tu_client_secret
SPOTIFY_REDIRECT_URI=https://tudominio.com/callback
PORT=3000
```

> [!TIP]
> 🎯 Importante: Spotify no acepta redirect URIs sin HTTPS.
> Puedes usar:
> ✔️ https://localhost
> ✔️ https://127.0.0.1
> ✔️ https://tu-dominio.com
> ✔️ https://tusubdominio.vercel.app
> ✔️ https://tusubdominio.netlify.app
> Cualquier URI debe agregarse exactamente igual en el Dashboard de Spotify.

## ▶️ Ejecutar el servidor
```
npm run start:dev
```

## 📡 Endpoints Disponibles
1. GET /spotify/login

Redirige al usuario a la página de autorización de Spotify.

Ejemplo:
```
https://localhost:3000/spotify/login

```
2. GET /spotify/callback?code=XXXX

Spotify redirige aquí después de iniciar sesión.

El backend intercambia ese code por:

- **access_token**
- **refresh_token**
- **expires_in**

Ejemplo de respuesta:
```
{
  "access_token": "BQD123...",
  "refresh_token": "AQB345...",
  "expires_in": 3600
}
```

3. GET /spotify/refresh?token=XXXX
Refresca el access token usando el refresh_token.

## 🔄 Flujo de Autenticación Spotify
```
flowchart TD
    A[Frontend] --> B[/spotify/login/]
    B --> C[Spotify Login Page]
    C -->|User Accepts| D[/spotify/callback?code=XYZ/]
    D --> E[Backend troca el code por access_token]
    E --> F[Frontend recibe token listo para usar]
```

## ✨ Autor
```
Fabian Andrade
💻 Fullstack Developer – JavaScript, Angular, NestJS
📌 GitHub: https://github.com/FabianAndrade14
```

# Futurjob
 
Plataforma web que conecta **estudiantes** y **empresas** para encontrar y ofrecer prácticas (FCT). El alumno puede buscar prácticas, empresas y personas de su sector; la empresa puede publicar ofertas y ver candidatos.
 
Este repositorio contiene el **frontend**, hecho con [Astro](https://astro.build).
 
## Tecnologías
 
- [Astro](https://astro.build) 7
- HTML, CSS y JavaScript (TypeScript en los scripts de los componentes)
- Datos de ejemplo en archivos JSON
- Fuente [Montserrat](https://fonts.google.com/specimen/Montserrat) (Google Fonts)
 
## Requisitos
 
- [Node.js](https://nodejs.org) 22 o superior
- npm
 
## Puesta en marcha
 
```bash
# 1. Clonar el repositorio
git clone https://github.com/futurclab/futurjobAstro.git
cd futurjobAstro
 
# 2. Instalar dependencias
npm install
 
# 3. Arrancar el servidor de desarrollo
npm run dev
```
 
La web quedará disponible en `http://localhost:4321`.
 
## Scripts
 
| Comando           | Descripción                                   |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga automática |
| `npm run build`   | Genera la versión de producción en `dist/`    |
| `npm run preview` | Sirve en local la versión generada            |
 
## Cuentas de prueba
 
Mientras no haya backend, el login funciona con estas cuentas:
 
| Tipo       | Correo                 | Contraseña |
| ---------- | ---------------------- | ---------- |
| Estudiante | `alumno@futurjob.com`  | `123456`   |
| Empresa    | `empresa@futurjob.com` | `123456`   |
 
También puedes crear una cuenta nueva desde `/registro`; se guarda en el `localStorage` del navegador.
 
## Páginas
 
| Ruta                 | Descripción                                          |
| -------------------- | ---------------------------------------------------- |
| `/`                  | Página de inicio pública                             |
| `/login`             | Iniciar sesión                                       |
| `/registro`          | Crear cuenta (estudiante o empresa)                  |
| `/inicio-estudiante` | Panel del alumno (requiere sesión de estudiante)     |
| `/inicio-empresa`    | Panel de la empresa (requiere sesión de empresa)     |
| `/practicas`         | Prácticas recomendadas según el perfil               |
| `/empleos`           | Listado de ofertas con detalle y botón de solicitar  |
| `/empresas`          | Directorio de empresas con buscador                  |
| `/personas`          | Directorio de personas con buscador                  |
| `/perfil`            | Perfil del alumno                                    |
 
## Estructura del proyecto
 
```text
futurjobAstro/
├── public/              # Imágenes, logos y favicon
├── src/
│   ├── components/      # Header, Footer, Hero, LoginCard, SignupCard, ListaEmpleos, Directorio...
│   ├── data/            # JSON de ejemplo: empleos, empresas, personas, menú, footer, perfil
│   ├── layouts/         # Layout base, AppLayout y AuthLayout
│   ├── pages/           # Cada archivo es una ruta de la web
│   └── styles/          # Estilos globales
├── astro.config.mjs
└── package.json
```
 
## Cómo funciona la sesión
 
De momento no hay servidor. Al iniciar sesión se guarda en el navegador el correo, el tipo de usuario (`estudiante` o `empresa`) y el nombre:
 
- `sessionStorage` si el usuario no marca «mantener sesión».
- `localStorage` si lo marca.
 
Las páginas `/inicio-estudiante` y `/inicio-empresa` comprueban ese tipo y, si no coincide, redirigen a `/login`.
 
>  Esto es solo una simulación para desarrollo: las contraseñas se guardan en claro en el navegador y no ofrece seguridad real.
 
## Conexión con el backend (pendiente)
 
La idea es conectar el login con una API en **Spring Boot**. En `src/components/LoginCard.astro`, la función `comprobarUsuario` ya incluye el código comentado para hacerlo: solo hay que borrar la comprobación local y descomentar el `fetch` a `http://localhost:8080/api/auth/login`, que debe devolver `{ tipo, nombre }`.
 
## Flujo de trabajo con Git
 
- `main`: versión estable.
- `develop`: rama de integración.
- `feature/*`: una rama por funcionalidad (`feature/signup`, `feature/empleos`, `feature/paginas-de-inicio`...), que se fusionan en `develop` mediante Pull Request.
 
## Licencia
 
Este proyecto se distribuye bajo la licencia incluida en el archivo [LICENSE](./LICENSE).
 
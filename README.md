# 🕵️ El Impostor - Social Game

¡Bienvenido a **El Impostor**! Un emocionante juego de deducción social para jugar cara a cara con amigos. ¿Quién será capaz de mentir sin parpadear?

Este proyecto ha evolucionado de un simple HTML a una aplicación multiplataforma con una experiencia de usuario premium.

## 🚀 Versiones Disponibles en este Repositorio

### 🌐 Web (PWA)
Ubicada en la carpeta `/Web`. Es la versión base del juego, optimizada como **Progressive Web App**.
- **Características**: Soporte offline, instalación en pantalla de inicio y diseño responsive.
- **Cómo usar**: Abre `index.html` en cualquier navegador moderno.

### 💻 Desktop (Electron)
Ubicada en la carpeta `/Desktop`. Convierte el juego en una aplicación de escritorio completa.
- **Características**: Modo pantalla completa nativo, icono personalizado y ventana sin bordes.
- **Tecnología**: Electron.

---

## 🛠️ Tecnologías Utilizadas

- **Frontend**: HTML5, CSS3 (Vanilla + Tailwind CSS), JavaScript ES6+.
- **Desktop**: [Electron](https://www.electronjs.org/) para la versión `.exe`.
- **Multimedia**:
  - Música de fondo Lofi integrada.
  - Efectos de sonido (Pop) para interactividad.
  - Video de introducción cinemático al iniciar.
- **PWA**: Service Workers y Web App Manifest para funcionamiento sin conexión.

---

## 📦 Contenido y Categorías
El juego incluye una base de datos enriquecida con más de 200 palabras divididas en:
- 🎬 **Películas y Series** (Clásicos y modernos).
- 🌟 **Estrellas de Cine** (Actores y directores internacionales).
- 🇪🇸 **Famosos de España** (Relacionados con el mundo del espectáculo).
- 🍔 **Comida, Objetos y más.**

---

## 🛠️ Cómo compilar la versión Desktop

Si quieres generar tu propio `.exe`:

1. Ve a la carpeta `Desktop`:
   ```bash
   cd Desktop
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Ejecuta el modo desarrollo:
   ```bash
   npm start
   ```
4. Genera el ejecutable (.exe):
   ```bash
   npm run build
   ```

---

## 🎨 Diseño y Experiencia
El juego cuenta con un diseño **Dark Mode** elegante, utilizando degradados modernos y tipografía Montserrat para una lectura clara. La interactividad sonora y el video de intro proporcionan una atmósfera inmersiva desde el primer segundo.

---

Desarrollado con ❤️ para disfrutar con amigos.

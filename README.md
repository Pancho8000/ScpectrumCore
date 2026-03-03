# SpectrumCore 🎵🎬

SpectrumCore es un visualizador de música y video en tiempo real, moderno y estilizado, construido con tecnologías web. Transforma tus archivos de audio y video locales en una experiencia visual dinámica y vibrante directamente en tu navegador.

## ✨ Características

*   **Visualización en Tiempo Real:** Utiliza la Web Audio API para analizar las frecuencias de audio y renderizar un espectro visual sincronizado.
*   **Soporte Multimedia:** Compatible con archivos de audio (MP3, WAV, etc.) y video.
*   **Estética Neón:** Diseño visual atractivo con gradientes de colores (rosa, azul, verde) y efectos de resplandor.
*   **Diseño Simétrico:** Visualización centrada y simétrica para una experiencia estética equilibrada.
*   **PWA (Progressive Web App):** Puede instalarse como una aplicación nativa en dispositivos compatibles gracias a su Service Worker y Manifiesto.
*   **Responsive:** Se adapta al tamaño de la ventana del navegador.

## 🚀 Tecnologías Utilizadas

*   **HTML5 & CSS3:** Estructura y estilos modernos.
*   **JavaScript (ES6+):** Lógica de la aplicación.
*   **Web Audio API:** Análisis y procesamiento de audio.
*   **HTML5 Canvas API:** Renderizado de gráficos de alto rendimiento.

## 🛠️ Instalación y Uso

### Prerrequisitos
Para ejecutar la aplicación localmente y evitar restricciones de seguridad del navegador (CORS), se recomienda usar un servidor web local. El proyecto incluye un script para facilitar esto si tienes Python instalado.

### Pasos
1.  **Clonar el repositorio:**
    ```bash
    git clone https://github.com/Pancho8000/ScpectrumCore.git
    cd SpectrumCore
    ```

2.  **Ejecutar la aplicación:**

    *   **Opción A (Windows con Python instalado):**
        Haz doble clic en el archivo `iniciar_app.bat`. Esto iniciará un servidor local en el puerto 8000 y abrirá tu navegador automáticamente.

    *   **Opción B (Servidor Web Genérico):**
        Si usas VS Code, puedes instalar la extensión "Live Server", abrir el archivo `index.html` y hacer clic en "Go Live".
        Alternativamente, puedes colocar la carpeta del proyecto en tu servidor web favorito (XAMPP, Apache, Nginx, etc.).

3.  **Usar la App:**
    *   Haz clic en el botón **"Seleccionar Canción o Video"**.
    *   Elige un archivo multimedia de tu computadora.
    *   ¡Disfruta de la visualización!

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Si tienes ideas para mejorar el visualizador o añadir nuevas características, no dudes en abrir un issue o enviar un pull request.

## 📄 Licencia

Este proyecto es de código abierto y está disponible para su uso y modificación.

# Code & Play: Interfaces y Multimedia (Canvas 2D + WebGL)

Este repositorio contiene el material de clase, ejercicios y ejemplos prácticos para la lección de gráficos en la web.

## 🚀 Instalación y Uso

Este proyecto es una web estática. No requiere Node.js ni bases de datos para correr, pero se recomienda un servidor local para cargar módulos de ES6 correctamente (Three.js).

### Opción A: Extension Live Server (VS Code) - **Recomendado**
1. Abre esta carpeta en Visual Studio Code.
2. Instala la extensión **Live Server**.
3. Click derecho en `index.html` -> **Open with Live Server**.

### Opción B: Python Simple Server
Si tienes Python instalado:
```bash
python3 -m http.server
# Abre http://localhost:8000
```

## 📚 Estructura de la Clase

### Hora 1: Física 2D (Canvas API)
- **Archivo**: `module1.html`, `js/lab_physics.js`
- **Conceptos**: Game Loop, `requestAnimationFrame`, Sistemas de Partículas.
- **Actividad**: Crear efecto de estela y cambiar comportamiento de partículas.

### Hora 2: Visualización de Datos (Dashboards)
- **Archivo**: `module2.html`, `js/dashboard.js`
- **Conceptos**: Lógica dentro del renderizado, Integración de Librerías (Chart.js).
- **Actividad**: Coloreado condicional de barras.

### Hora 3: 3D con Three.js
- **Archivo**: `module3.html`, `js/solar_system.js`
- **Conceptos**: Escena, Cámara, Renderer, Grafo de Escena.
- **Actividad**: Análisis de demos en threejs.org.

## 🛠 Tecnologías
- **HTML5 & CSS3**: Diseño moderno y responsivo.
- **Canvas API**: Renderizado 2D nativo.
- **Three.js**: Librería estándar para WebGL.
- **Chart.js**: Librería para gráficos de negocio.

---
Creado para la asignatura de Interfaces y Multimedia.

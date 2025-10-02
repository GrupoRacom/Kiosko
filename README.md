# 🖥️ Publicidad Quiosco

<div align="center">

![Electron](https://img.shields.io/badge/Electron-27.0-47848F?style=for-the-badge&logo=electron&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-14+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Windows](https://img.shields.io/badge/Windows-10%2F11-0078D6?style=for-the-badge&logo=windows&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

**Aplicación de escritorio para reproducir publicidad en modo quiosco (pantalla completa)**

</div>

---

## 📋 Descripción

**Publicidad Quiosco** es una aplicación de escritorio desarrollada con Electron que permite reproducir imágenes y videos en modo pantalla completa de forma automática y continua. Ideal para pantallas digitales en tiendas, salas de espera, ferias, gimnasios, restaurantes y más.

## ✨ Características

- 🖥️ **Modo Quiosco**: Pantalla completa sin controles visibles
- 🔄 **Reproducción Continua**: Bucle infinito de contenido multimedia
- 📁 **Plug and Play**: Auto-configuración mediante carpeta local
- 🎬 **Multi-formato**: Soporte para imágenes (JPG, PNG) y videos (MP4, AVI, MOV)
- ⌨️ **Atajos Globales**: Activación con F11 o Enter
- 🖱️ **Salida Fácil**: Un solo clic para salir del modo quiosco
- 🎨 **Transiciones Suaves**: Fundidos cruzados entre contenidos (0.5s)
- 💾 **Versión Portable**: No requiere instalación
- 🔒 **Privacidad Total**: Sin conexión a internet, sin recopilación de datos

## 🚀 Instalación

### Desde el código fuente

```bash
# Clonar el repositorio
git clone https://github.com/TU_USUARIO/publicidad-quiosco.git

# Entrar al directorio
cd publicidad-quiosco

# Instalar dependencias
npm install

# Iniciar la aplicación
npm start
```

### Compilar ejecutable

```bash
# Generar instalador y versión portable
npm run build
```

Los archivos compilados estarán en `dist/`:

- `Publicidad Quiosco Setup 1.0.0.exe` - Instalador completo
- `Publicidad-Quiosco-Portable.exe` - Versión portable ⭐ (recomendada)

## 📥 Uso Rápido (Versión Portable)

1. Crea una carpeta: `C:\PublicidadQuiosco\`
2. Copia `Publicidad-Quiosco-Portable.exe` a esa carpeta
3. Crea subcarpeta `publicidad_contenido\`
4. Agrega tus imágenes (.jpg, .png) y videos (.mp4) ahí
5. Ejecuta el programa
6. Presiona **F11** para activar modo quiosco

```
C:\PublicidadQuiosco\
  ├── Publicidad-Quiosco-Portable.exe
  └── publicidad_contenido\
      ├── 01_imagen1.jpg
      ├── 02_imagen2.png
      ├── 03_video.mp4
      └── ...
```

## 🎮 Controles

### Activar Modo Quiosco

- Presiona **F11**
- Presiona **Enter**
- Clic en **"Iniciar Modo Quiosco"**

### Salir del Modo Quiosco

- **Clic** en cualquier parte de la pantalla
- Presiona **ESC**

## 📂 Configuración

### Formatos Soportados

- **Imágenes**: `.jpg`, `.jpeg`, `.png`
- **Videos**: `.mp4`, `.avi`, `.mov`

### Tiempos de Reproducción

- **Imágenes**: 10 segundos cada una
- **Videos**: Duración completa del video
- **Transiciones**: 0.5 segundos (fade)

### Orden de Reproducción

Alfabético. Usa prefijos numéricos para controlar el orden:

```
01_primera.jpg
02_segunda.png
03_video.mp4
```

## 🛠️ Desarrollo

### Estructura del Proyecto

```
publicidad-quiosco/
├── main.js              # Proceso principal Electron
├── index.html           # Interfaz de control
├── kiosk.html           # Interfaz modo quiosco
├── package.json         # Configuración
├── publicidad_contenido/# Contenido multimedia
└── dist/                # Archivos compilados
```

### Tecnologías

- Electron 27.0
- HTML5 Video/Image
- JavaScript ES6+
- CSS3

## 📊 Requisitos del Sistema

**Mínimo**:

- Windows 10 (64-bit)
- 4 GB RAM
- 100 MB espacio en disco

**Recomendado**:

- Windows 10/11 (64-bit)
- 8 GB RAM
- Pantalla Full HD (1920x1080)

## 🐛 Solución de Problemas

**No se abre la aplicación**

- Ejecuta como administrador
- En Windows SmartScreen: "Más información" → "Ejecutar de todas formas"

**No detecta archivos**

- Verifica extensiones de archivo
- Clic en "Recargar Archivos"
- Usa la versión portable

**Pantalla negra**

- Verifica que haya archivos en la carpeta
- Clic para salir y agrega contenido

Ver [SOLUCION_PROBLEMAS.txt](SOLUCION_PROBLEMAS.txt) para más ayuda.

## 📄 Licencia

MIT License - Uso libre para fines comerciales y personales.

## 🙏 Agradecimientos

Desarrollado con ❤️ usando Electron Framework.

---

<div align="center">

**⭐ Si te fue útil, dale una estrella ⭐**

</div>

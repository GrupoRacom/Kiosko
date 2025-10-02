const { app, BrowserWindow, ipcMain, globalShortcut } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;
let kioskWindow = null;

// Determinar la ruta correcta del contenido según el entorno
function getContentDir() {
  // En producción (app empaquetada)
  if (app.isPackaged) {
    // Intentar primero en la carpeta del ejecutable (portable)
    const exePath = process.execPath;
    const exeDir = path.dirname(exePath);
    const portableDir = path.join(exeDir, 'publicidad_contenido');
    
    // Si existe en la carpeta del ejecutable, usarla
    if (fs.existsSync(portableDir)) {
      return portableDir;
    }
    
    // Si no, usar la carpeta de recursos extraídos
    const resourcesPath = process.resourcesPath;
    return path.join(resourcesPath, 'publicidad_contenido');
  } else {
    // En desarrollo, usar la ruta normal
    return path.join(__dirname, 'publicidad_contenido');
  }
}

// Ruta del contenido
const CONTENT_DIR = getContentDir();

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 400,
    height: 300,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    },
    resizable: false,
    title: 'Control de Publicidad'
  });

  mainWindow.loadFile('index.html');
  
  mainWindow.on('closed', () => {
    mainWindow = null;
    if (kioskWindow) {
      kioskWindow.close();
    }
  });
}

function createKioskWindow() {
  if (kioskWindow) {
    kioskWindow.focus();
    return;
  }

  kioskWindow = new BrowserWindow({
    fullscreen: true,
    frame: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    },
    backgroundColor: '#000000'
  });

  kioskWindow.loadFile('kiosk.html');
  kioskWindow.setAlwaysOnTop(true, 'screen-saver');
  
  // Ocultar cursor después de cargar
  kioskWindow.webContents.on('did-finish-load', () => {
    kioskWindow.webContents.insertCSS('* { cursor: none !important; }');
  });

  kioskWindow.on('closed', () => {
    kioskWindow = null;
  });
}

function closeKioskWindow() {
  if (kioskWindow) {
    kioskWindow.close();
    kioskWindow = null;
  }
}

// Crear directorio de contenido si no existe
function ensureContentDirectory() {
  try {
    if (!fs.existsSync(CONTENT_DIR)) {
      console.log(`Creando directorio: ${CONTENT_DIR}`);
      fs.mkdirSync(CONTENT_DIR, { recursive: true });
    } else {
      console.log(`Directorio encontrado: ${CONTENT_DIR}`);
    }
  } catch (error) {
    console.error('Error al crear/verificar directorio de contenido:', error);
  }
}

// Obtener lista de archivos de contenido
function getContentFiles() {
  ensureContentDirectory();
  
  const validExtensions = ['.jpg', '.jpeg', '.png', '.mp4', '.avi', '.mov'];
  
  try {
    const files = fs.readdirSync(CONTENT_DIR)
      .filter(file => {
        const ext = path.extname(file).toLowerCase();
        return validExtensions.includes(ext);
      })
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
      .map(file => ({
        name: file,
        path: path.join(CONTENT_DIR, file),
        type: ['.jpg', '.jpeg', '.png'].includes(path.extname(file).toLowerCase()) ? 'image' : 'video'
      }));
    
    return files;
  } catch (error) {
    console.error('Error al leer el directorio de contenido:', error);
    return [];
  }
}

app.whenReady().then(() => {
  console.log('Aplicación iniciada');
  console.log('Modo:', app.isPackaged ? 'PRODUCCIÓN' : 'DESARROLLO');
  console.log('Directorio del ejecutable:', process.execPath);
  console.log('Directorio de contenido:', CONTENT_DIR);
  
  ensureContentDirectory();
  createMainWindow();

  // Registrar atajo global F11 para activar modo quiosco
  try {
    const f11Registered = globalShortcut.register('F11', () => {
      createKioskWindow();
    });
    console.log('F11 registrado:', f11Registered);
  } catch (error) {
    console.error('Error registrando F11:', error);
  }

  // Registrar Enter como atajo alternativo
  try {
    const enterRegistered = globalShortcut.register('Return', () => {
      createKioskWindow();
    });
    console.log('Enter registrado:', enterRegistered);
  } catch (error) {
    console.error('Error registrando Enter:', error);
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

// IPC Handlers
ipcMain.handle('get-content-files', () => {
  return getContentFiles();
});

ipcMain.handle('get-content-dir', () => {
  return CONTENT_DIR;
});

ipcMain.on('start-kiosk', () => {
  createKioskWindow();
});

ipcMain.on('stop-kiosk', () => {
  closeKioskWindow();
});

ipcMain.on('close-kiosk-from-inside', () => {
  closeKioskWindow();
});

const { app, BrowserWindow, shell } = require('electron');
const path = require('node:path');
const { pathToFileURL, fileURLToPath } = require('node:url');

const startPage = path.resolve(__dirname, '..', 'index.html');
const startPageUrl = pathToFileURL(startPage).href;

function openApprovedLink(rawUrl) {
  try {
    const url = new URL(rawUrl);
    if (url.protocol !== 'https:' || url.hostname !== 'www.xbox.com' || !['/play', '/'].includes(url.pathname)) return;
    shell.openExternal(url.href);
  } catch {
    // Ignore malformed links rather than navigating away from the local launcher.
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 360,
    minHeight: 560,
    title: 'Xbox Home Concept',
    backgroundColor: '#0a0c0e',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true
    }
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    openApprovedLink(url);
    return { action: 'deny' };
  });

  win.webContents.on('will-navigate', (event, target) => {
    try {
      const targetPath = fileURLToPath(target);
      if (path.resolve(targetPath) === startPage) return;
    } catch {
      // Non-file links are always blocked in the app window and opened externally only if approved.
    }
    event.preventDefault();
    openApprovedLink(target);
  });

  win.loadFile(startPage);
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

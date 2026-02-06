import { app, BrowserWindow } from 'electron'
import path from 'node:path'

// The built directory structure
//
// ├─┬─┬ dist
// │ │ └── index.html
// │ │
// │ ├─┬ dist-electron
// │ │ ├── main.js
// │ │ └── preload.js
// │
const DIST = path.join(__dirname, '../dist')
process.env.DIST = DIST
process.env.VITE_PUBLIC = app.isPackaged ? DIST : path.join(DIST, '../public')
const VITE_PUBLIC = process.env.VITE_PUBLIC || ''

let win: BrowserWindow | null
// 🚧 Use ['ENV_NAME'] avoid vite:define plugin - Vite@2.x
const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL']

function createWindow() {
    win = new BrowserWindow({
        width: 1200,
        height: 800,
        icon: path.join(VITE_PUBLIC, 'icon.png'), // Placeholder icon path
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            nodeIntegration: false,
            contextIsolation: true,
        },
        // Custom title bar settings
        titleBarStyle: 'hidden',
        titleBarOverlay: {
            color: '#00000000', // Transparent overlay
            symbolColor: '#74b1be', // Icon color (matching theme)
            height: 30
        },
    })

    // Test active push message to Renderer-process.
    win.webContents.on('did-finish-load', () => {
        win?.webContents.send('main-process-message', (new Date).toLocaleString())
    })

    if (VITE_DEV_SERVER_URL) {
        win.loadURL(VITE_DEV_SERVER_URL)
    } else {
        // win.loadFile('dist/index.html')
        win.loadFile(path.join(DIST, 'index.html'))
    }
}

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
// File System IPC Handlers
import { ipcMain, dialog } from 'electron'
import fs from 'node:fs/promises'

ipcMain.handle('dialog:openFile', async () => {
    if (!win) return null;
    const { canceled, filePaths } = await dialog.showOpenDialog(win, {
        properties: ['openFile'],
        filters: [{ name: 'All Files', extensions: ['*'] }]
    })
    if (canceled) {
        return null
    } else {
        const filePath = filePaths[0];
        try {
            const content = await fs.readFile(filePath, 'utf-8');
            return { filePath, content };
        } catch (e) {
            console.error('Failed to read file', e);
            return null;
        }
    }
})

ipcMain.handle('dialog:saveFile', async () => {
    if (!win) return null;
    const { canceled, filePath } = await dialog.showSaveDialog(win, {
        title: 'Save File',
        defaultPath: 'Untitled.tsx',
        filters: [{ name: 'All Files', extensions: ['*'] }]
    })
    if (canceled || !filePath) {
        return null
    }
    return filePath;
})

ipcMain.handle('fs:saveFile', async (_event, filePath: string, content: string) => {
    try {
        await fs.writeFile(filePath, content, 'utf-8');
        return true;
    } catch (e) {
        console.error('Failed to save file', e);
        return false;
    }
})

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit()
    }
})

app.on('activate', () => {
    // On OS X it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow()
    }
})

app.whenReady().then(createWindow)

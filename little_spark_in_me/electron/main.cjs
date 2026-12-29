const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

// With --dev-url=<url> (npm run electron:dev) load the Vite dev server,
// otherwise load the production build from dist/.
const devArg = process.argv.find((arg) => arg.startsWith('--dev-url='));
const devUrl = devArg ? devArg.slice('--dev-url='.length) : null;

function createWindow() {
    const win = new BrowserWindow({
        // 16:9 to match the game's fixed 1920x1080 resolution (no letterbox bars).
        width: 1280,
        height: 720,
        minWidth: 640,
        minHeight: 360,
        useContentSize: true,
        backgroundColor: '#000000',
        title: 'Little Spark In Me',
        icon: path.join(__dirname, '..', 'public', 'favicon.png'),
        autoHideMenuBar: true,
        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: true,
            devTools: !app.isPackaged // only during development
        }
    });

    // Keep the window 16:9 while resizing; fullscreen on other monitor ratios
    // is handled by Phaser's Scale.FIT (black bars).
    win.setAspectRatio(16 / 9);

    if (devUrl) {
        win.loadURL(devUrl);
    } else {
        win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
    }

    // F11 toggles fullscreen, F12 opens DevTools (not in the packaged game).
    win.webContents.on('before-input-event', (event, input) => {
        if (input.type !== 'keyDown') return;
        if (input.key === 'F11') {
            win.setFullScreen(!win.isFullScreen());
            event.preventDefault();
        } else if (input.key === 'F12') {
            win.webContents.toggleDevTools();
            event.preventDefault();
        }
    });
}

app.whenReady().then(() => {
    // The default menu has shortcuts like Ctrl+R, which would reload the game
    if (app.isPackaged) Menu.setApplicationMenu(null);

    createWindow();
    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});

const { app, BrowserWindow, Menu, session, shell } = require("electron");
const path = require("path");

if (!app.requestSingleInstanceLock()) app.quit();

function create() {
  const w = new BrowserWindow({
    width: 600, height: 900, minWidth: 380, minHeight: 600,
    backgroundColor: "#101419", title: "mAIspotter",
    icon: path.join(__dirname, "icon.ico"),
    webPreferences: { contextIsolation: true, nodeIntegration: false }
  });
  Menu.setApplicationMenu(null);
  w.loadFile(path.join(__dirname, "index.html"));
  w.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: "deny" }; });
}

app.whenReady().then(() => {
  // L'app e' un file locale: permette le richieste verso l'API (la chiave la inserisce l'utente).
  session.defaultSession.webRequest.onHeadersReceived({ urls: ["https://api.anthropic.com/*"] }, (d, cb) => {
    const h = d.responseHeaders || {};
    Object.keys(h).forEach(k => { if (/^access-control-/i.test(k)) delete h[k]; });
    h["access-control-allow-origin"] = ["*"];
    h["access-control-allow-headers"] = ["*"];
    h["access-control-allow-methods"] = ["POST, OPTIONS"];
    cb({ responseHeaders: h });
  });
  create();
  app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) create(); });
});
app.on("window-all-closed", () => app.quit());

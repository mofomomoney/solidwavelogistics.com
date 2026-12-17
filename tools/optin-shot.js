/* The sign-up picture for the texting provider (Twilio asks how drivers sign up): driver-texts.html from the top through the Text JOIN
   band, in a hidden window, into assets/img/driver-texts-signup.png. Run it again if that band changes:
     ..\ProjectTrackerDesktop\node_modules\electron\dist\electron.exe tools\optin-shot.js */
"use strict";
const { app, BrowserWindow } = require("electron");
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), out = path.join(root, "assets/img/driver-texts-signup.png");
app.setPath("userData", path.join(require("os").tmpdir(), "solidwave-optin-shot"));
const wait = ms => new Promise(r => setTimeout(r, ms));
app.whenReady().then(async () => {
  const W = 1440, win = new BrowserWindow({ show: false, width: W, height: 900, useContentSize: true, enableLargerThanScreen: true, webPreferences: { backgroundThrottling: false } });
  win.webContents.on("will-navigate", e => e.preventDefault()); win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  await win.loadFile(path.join(root, "driver-texts.html"));
  await win.webContents.insertCSS("html::-webkit-scrollbar{display:none} html{scrollbar-width:none}");
  const js = c => win.webContents.executeJavaScript("(async()=>{" + c + "})()", true);
  const info = await js(`await Promise.race([document.fonts.ready, new Promise(r=>setTimeout(r,8000))]); await new Promise(r=>setTimeout(r,500));
    const b=document.querySelector(".join").getBoundingClientRect(); return {bottom:Math.ceil(b.bottom+window.scrollY), fonts:document.fonts.check('800 40px "Plus Jakarta Sans"'), num:document.querySelector(".join h2").textContent.trim(), words:document.querySelector(".join-r p").textContent.trim()};`);
  const dbg = win.webContents.debugger; dbg.attach("1.3");
  await dbg.sendCommand("Emulation.setDeviceMetricsOverride", { width: W, height: info.bottom, deviceScaleFactor: 1, mobile: false }); win.setContentSize(W, info.bottom);
  await wait(800); await win.webContents.capturePage(undefined, { stayHidden: true }); await wait(300);
  const im = await win.webContents.capturePage({ x: 0, y: 0, width: W, height: info.bottom }, { stayHidden: true });
  fs.writeFileSync(out, im.toPNG());
  console.log(JSON.stringify(Object.assign(info, { size: im.getSize(), kb: Math.round(fs.statSync(out).size / 1024) })));
  app.exit(0);
}).catch(e => { console.error("FAILED", e && e.stack || e); app.exit(1); });

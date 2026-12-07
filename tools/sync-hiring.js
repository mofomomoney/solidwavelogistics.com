/* Makes hiring.html, the page an applicant opens from the documents request in SolidWave Tracker (their personal link:
   solidwavelogistics.com/hiring?t=...), from the app's own app/form.html, so the address they see is the company's website (the owner,
   2026-12-06: "i cant have the website name link at the top being mofomomoney.github.io how do we mask that or hide that??").
   The app's Firebase settings go in, its Firebase code goes to assets/js/firebase.js, and the logo comes from assets/img.
   Run after app/form.html changes:  node tools/sync-hiring.js   (then save and push the website as usual) */
"use strict";
const fs = require("fs"), path = require("path");
const site = path.join(__dirname, ".."), app = "C:/Users/mohan.MOFOMOMONEY/ProjectTrackerDesktop";
const page = fs.readFileSync(path.join(app, "app", "index.html"), "utf8"), form = fs.readFileSync(path.join(app, "app", "form.html"), "utf8");
const cfg = (page.match(/const FIREBASE_CONFIG=\{[\s\S]*?\};/) || [])[0];
if (!cfg) throw new Error("the app's Firebase settings aren't in app/index.html");
const swap = (t, a, b) => { if (t.split(a).length !== 2) throw new Error("app/form.html changed: " + a + " isn't there once"); return t.split(a).join(b); };
let h = swap(form, "/*FIREBASE_CONFIG*/", cfg);
h = swap(h, '<script src="vendor/firebase.js"></script>', '<script src="assets/js/firebase.js"></script>');
h = swap(h, 'src="brand/logo-dark.png"', 'src="assets/img/logo-dark.png"');
fs.writeFileSync(path.join(site, "hiring.html"), h);
/* (2026-12-06) the drivers' morning check-in (solidwavelogistics.com/checkin?t=...), made the same way from the app's app/checkin.html */
const ck = fs.readFileSync(path.join(app, "app", "checkin.html"), "utf8");
let c = swap(ck, "/*FIREBASE_CONFIG*/", cfg);
c = swap(c, '<script src="vendor/firebase.js"></script>', '<script src="assets/js/firebase.js"></script>');
c = swap(c, 'src="brand/logo-dark.png"', 'src="assets/img/logo-dark.png"');
fs.writeFileSync(path.join(site, "checkin.html"), c);
fs.copyFileSync(path.join(app, "app", "vendor", "firebase.js"), path.join(site, "assets", "js", "firebase.js"));
console.log("hiring.html and checkin.html made from the app's pages");

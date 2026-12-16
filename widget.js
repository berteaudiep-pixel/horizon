// Horizon · code du widget (chargé automatiquement par le script « Horizon » dans Scriptable)
module.exports = async function () {
// Horizon · widget pour Scriptable (iPhone / iPad) · v7
// Choisis le contenu avec le champ « Parameter » du widget (appui long › Modifier le widget) :
//   (vide) ou jour   → la journée, à venir, budget
//   semaine          → les 7 prochains jours
//   budget           → dépenses du mois par catégorie
//   objectifs        → objectifs en cours et avancement
//   compte           → compte à rebours (voyages, France, Safran)
//   revision         → cartes de révision
//   voyage           → vols et programme du jour en voyage
//   todo             → rendez-vous du jour + à faire (to-do Horizon, créneaux, Rappels iOS) + budget
//   planning         → grandes étapes sur 4 mois (mini-Gantt, idéal en grand)
//   annee            → grandes étapes sur 12 mois
//   sante            → pilule, eau, pas, sommeil, humeur (7 derniers jours en moyen/grand)
// Se met à jour tout seul : lit widget.json dans ton dépôt GitHub privé (écrit par Horizon à chaque synchro).
// 1re fois : lance le script dans l’app Scriptable et colle ta clé GitHub (la même que dans Horizon).
// Elle reste dans le trousseau de l’appareil. Hors ligne : dernière copie gardée sur l’appareil.
// Le jour affiché change tout seul : le fichier contient les 14 prochains jours.

const FILE = "horizon-widget.json";
const APP_URL = "https://berteaudiep-pixel.github.io/horizon/";

const C = {
  bg: Color.dynamic(new Color("#faf6f2"), new Color("#1a1615")),
  card: Color.dynamic(new Color("#ffffff"), new Color("#2a2321")),
  ink: Color.dynamic(new Color("#3b161a"), new Color("#f3ece8")),
  mute: Color.dynamic(new Color("#8a817c"), new Color("#a89c97")),
  acc: Color.dynamic(new Color("#c9727b"), new Color("#e3a0a7")),
  line: Color.dynamic(new Color("#efe5e2"), new Color("#3a302d")),
  red: new Color("#d9485f"),
  green: new Color("#3fae5a"),
};
const MO_FR = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const MO_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAY_FR = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
const DAY_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function iso(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function parseIso(s) { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); }
function daysBetween(a, b) { return Math.round((parseIso(b) - parseIso(a)) / 864e5); }

const KT = "horizon_gh_token", KR = "horizon_gh_repo", REPO0 = "berteaudiep-pixel/horizon-data";
async function askKey() {
  const a = new Alert();
  a.title = "Horizon · clé GitHub";
  a.message = "Colle la clé (token) de ton dépôt privé, la même que dans Horizon › Réglages › Synchronisation. Elle reste sur cet appareil.";
  a.addSecureTextField("github_pat_…", Keychain.contains(KT) ? Keychain.get(KT) : "");
  a.addTextField("compte/dépôt", Keychain.contains(KR) ? Keychain.get(KR) : REPO0);
  a.addAction("Enregistrer"); a.addCancelAction("Annuler");
  if ((await a.presentAlert()) === 0) {
    const t = a.textFieldValue(0).trim(), r = a.textFieldValue(1).trim() || REPO0;
    if (t) Keychain.set(KT, t); Keychain.set(KR, r);
  }
}
async function load() {
  const lf = FileManager.local(), cache = lf.joinPath(lf.documentsDirectory(), "horizon-widget-cache.json");
  if (!config.runsInWidget) {
    if (!Keychain.contains(KT)) await askKey();
    else {
      const m = new Alert(); m.title = "Horizon widget"; m.addAction("Aperçu"); m.addAction("Changer la clé GitHub");
      if ((await m.presentSheet()) === 1) await askKey();
    }
  }
  if (Keychain.contains(KT)) {
    try {
      const repo = Keychain.contains(KR) ? Keychain.get(KR) : REPO0;
      const r = new Request("https://api.github.com/repos/" + repo + "/contents/widget.json");
      r.headers = { Authorization: "Bearer " + Keychain.get(KT), Accept: "application/vnd.github.raw", "X-GitHub-Api-Version": "2022-11-28" };
      r.timeoutInterval = 12;
      const t = await r.loadString();
      if (r.response && r.response.statusCode === 200) { const d = JSON.parse(t); lf.writeString(cache, t); return d; }
    } catch (e) {}
  }
  if (lf.fileExists(cache)) { try { return JSON.parse(lf.readString(cache)); } catch (e) {} }
  const fm = FileManager.iCloud(), path = fm.joinPath(fm.documentsDirectory(), FILE);
  if (!fm.fileExists(path)) return null;
  if (!fm.isFileDownloaded(path)) await fm.downloadFileFromiCloud(path);
  try { return JSON.parse(fm.readString(path)); } catch (e) { return null; }
}

const data = await load();
const EN = data && data.lang === "en";
const T = (fr, en) => (EN ? en : fr);
const fam = config.widgetFamily || "large";
const now = new Date();
const today = iso(now);

const w = new ListWidget();
w.backgroundColor = C.bg;
// Pas de lien au toucher : il ouvrirait Safari, une copie séparée de Horizon (sans tes données).
if (data && data.openUrl) w.url = data.openUrl;
const pad = fam === "small" ? 12 : 14;
w.setPadding(pad, pad + 2, pad, pad + 2);
// recalcul toutes les heures (le jour change à minuit)
w.refreshAfterDate = new Date(Date.now() + 60 * 60 * 1000);

function txt(stack, s, size, color, bold) {
  const t = stack.addText(s);
  t.font = bold ? Font.boldSystemFont(size) : Font.systemFont(size);
  t.textColor = color || C.ink;
  t.lineLimit = 1;
  return t;
}
function dot(stack, hex, size) {
  const d = stack.addStack();
  d.size = new Size(size, size);
  d.cornerRadius = size / 2;
  d.backgroundColor = new Color(hex);
}
function fmtDay(s) {
  const d = parseIso(s);
  return (EN ? DAY_EN : DAY_FR)[d.getDay()] + " " + d.getDate() + " " + (EN ? MO_EN : MO_FR)[d.getMonth()];
}
function rel(s) {
  const n = daysBetween(today, s);
  if (n === 0) return T("auj.", "today");
  if (n === 1) return T("demain", "tmrw");
  return T("dans " + n + " j", "in " + n + " d");
}

function header(title, sub) {
  const h = w.addStack();
  h.centerAlignContent();
  txt(h, title, fam === "small" ? 13 : 14, C.acc, true);
  h.addSpacer();
  if (sub) txt(h, sub, 11, C.mute, false);
  w.addSpacer(fam === "small" ? 6 : 8);
}

function slots(parent, list, max, size) {
  if (!list.length) { txt(parent, T("Aucun créneau", "No slots"), size, C.mute); return; }
  for (const x of list.slice(0, max)) {
    const r = parent.addStack();
    r.centerAlignContent();
    r.spacing = 6;
    dot(r, x.c, 7);
    txt(r, x.t, size, C.mute, true);
    const n = txt(r, (x.ok ? "✓ " : "") + x.n, size, x.ok ? C.mute : C.ink, false);
    n.lineLimit = 1;
    parent.addSpacer(4);
  }
  if (list.length > max) txt(parent, "+" + (list.length - max), size - 1, C.mute);
}

function deadlines(parent, list, max, size) {
  const L = list.filter((x) => x.d >= today).slice(0, max);
  if (!L.length) { txt(parent, T("Rien d’urgent", "Nothing due"), size, C.mute); return; }
  const kind = { fin: T("fin", "ends"), inscription: T("inscription", "sign up"), jalon: "" };
  for (const x of L) {
    const r = parent.addStack();
    r.centerAlignContent();
    r.spacing = 6;
    dot(r, x.c, 7);
    const left = r.addStack();
    left.layoutVertically();
    txt(left, x.n, size, C.ink, false);
    txt(left, rel(x.d) + (kind[x.k] ? " · " + kind[x.k] : ""), size - 2, daysBetween(today, x.d) <= 2 ? C.red : C.mute, false);
    parent.addSpacer(5);
  }
}

function money(parent) {
  const m = data.money;
  if (!m || !m.budget) return;
  const r = parent.addStack();
  r.centerAlignContent();
  txt(r, T("Dépenses du mois", "Spent this month"), 12, C.acc, true);
  r.addSpacer();
  const over = m.spent > m.budget;
  txt(r, m.spent + " € / " + m.budget + " €", 12, over ? C.red : C.ink, true);
  parent.addSpacer(5);
  // barre de progression
  const W = fam === "extraLarge" ? 680 : 300, H = 8;
  const ctx = new DrawContext();
  ctx.size = new Size(W, H);
  ctx.opaque = false;
  ctx.respectScreenScale = true;
  const bgp = new Path(); bgp.addRoundedRect(new Rect(0, 0, W, H), H / 2, H / 2);
  ctx.addPath(bgp); ctx.setFillColor(new Color("#e9d9d6")); ctx.fillPath();
  const k = Math.min(1, m.spent / m.budget);
  const fp = new Path(); fp.addRoundedRect(new Rect(0, 0, Math.max(H, W * k), H), H / 2, H / 2);
  ctx.addPath(fp); ctx.setFillColor(over ? C.red : (k > 0.85 ? new Color("#ef8a3c") : new Color("#d4888f"))); ctx.fillPath();
  const img = parent.addImage(ctx.getImage());
  img.imageSize = new Size(W, H);
  parent.addSpacer(4);
  if (m.top && m.top.length) {
    const t = m.top.map((x) => x.n + " " + x.s + "€" + (x.b && x.s > x.b ? " ⚠︎" : "")).join("  ·  ");
    txt(parent, t, 10, C.mute, false);
  }
}

function footer() {
  w.addSpacer();
  const age = data ? Math.floor((Date.now() - new Date(data.at)) / 864e5) : 0;
  const f = w.addStack();
  txt(f, "Horizon", 10, C.acc, true);
  f.addSpacer();
  if (age >= 3) txt(f, T("ouvre Horizon · " + age + " j", "open Horizon · " + age + " d"), 10, age >= 7 ? C.red : C.mute, false);
}


const MODE = String(args.widgetParameter || "jour").trim().toLowerCase();
function bar(parent, k, color, W, H) {
  const ctx = new DrawContext(); ctx.size = new Size(W, H); ctx.opaque = false; ctx.respectScreenScale = true;
  const p0 = new Path(); p0.addRoundedRect(new Rect(0, 0, W, H), H / 2, H / 2); ctx.addPath(p0); ctx.setFillColor(new Color("#e9d9d6")); ctx.fillPath();
  const p1 = new Path(); p1.addRoundedRect(new Rect(0, 0, Math.max(H, W * Math.max(0, Math.min(1, k))), H), H / 2, H / 2); ctx.addPath(p1); ctx.setFillColor(color); ctx.fillPath();
  const im = parent.addImage(ctx.getImage()); im.imageSize = new Size(W, H); return im;
}
const BW = fam === "small" ? 120 : fam === "medium" ? 140 : fam === "extraLarge" ? 380 : 150;
const MAXR = fam === "small" ? 3 : fam === "medium" ? 4 : fam === "extraLarge" ? 9 : 8;
function modeWeek() {
  header(T("Semaine", "Week"), "");
  let shown = 0;
  for (let k = 0; k < 7 && shown < MAXR + 2; k++) {
    const d = iso(new Date(now.getFullYear(), now.getMonth(), now.getDate() + k));
    const L = (data.days[d] || []).filter((x) => !x.ok);
    if (!L.length) continue;
    const r = w.addStack(); r.spacing = 6; r.topAlignContent();
    const dl = r.addStack(); dl.size = new Size(fam === "small" ? 34 : 58, 0);
    txt(dl, k === 0 ? T("auj.", "today") : fmtDay(d).split(" ").slice(0, 2).join(" "), 11, k === 0 ? C.acc : C.mute, true);
    const col = r.addStack(); col.layoutVertically();
    for (const x of L.slice(0, fam === "small" ? 1 : 3)) { const l = col.addStack(); l.spacing = 4; l.centerAlignContent(); dot(l, x.c, 6); txt(l, x.t + " " + x.n.split(" · ")[0], 11, C.ink); }
    if (L.length > (fam === "small" ? 1 : 3)) txt(col, "+" + (L.length - (fam === "small" ? 1 : 3)), 10, C.mute);
    w.addSpacer(4); shown++;
  }
  if (!shown) txt(w, T("Rien de prévu cette semaine", "Nothing this week"), 12, C.mute);
}
function modeBudget() {
  const m = data.money;
  header(T("Budget du mois", "Monthly budget"), m ? m.spent + " € / " + m.budget + " €" : "");
  if (!m) { txt(w, T("Pas de données", "No data"), 12, C.mute); return; }
  bar(w, m.budget ? m.spent / m.budget : 0, m.spent > m.budget ? C.red : new Color("#d4888f"), fam === "small" ? 120 : BW * 2, 8);
  w.addSpacer(8);
  for (const c of (m.cats || []).slice(0, MAXR)) {
    const r = w.addStack(); r.centerAlignContent(); r.spacing = 6;
    const l = r.addStack(); l.size = new Size(fam === "small" ? 60 : 110, 0); txt(l, c.n, 11, C.ink);
    if (fam !== "small") bar(r, c.b ? c.s / c.b : 1, c.b && c.s > c.b ? C.red : new Color("#d4888f"), BW, 6);
    r.addSpacer(); txt(r, c.s + (c.b ? "/" + c.b : "") + "€", 11, c.b && c.s > c.b ? C.red : C.mute, true);
    w.addSpacer(3);
  }
}
function modeGoals() {
  header(T("Objectifs en cours", "Current goals"), "");
  const G = data.goals || [];
  if (!G.length) { txt(w, T("Aucun objectif en cours", "No current goals"), 12, C.mute); return; }
  for (const g of G.slice(0, MAXR)) {
    const r = w.addStack(); r.centerAlignContent(); r.spacing = 6; dot(r, g.c, 7);
    const col = r.addStack(); col.layoutVertically(); txt(col, g.n, 12, C.ink);
    const b = col.addStack(); b.centerAlignContent(); b.spacing = 6; bar(b, g.p / 100, new Color(g.c), fam === "small" ? 70 : BW, 5); txt(b, g.p + " % · " + g.h + " h/" + T("sem", "wk"), 10, C.mute);
    w.addSpacer(5);
  }
}
function modeCount() {
  header(T("Compte à rebours", "Countdown"), "");
  const M = (data.miles || []).filter((x) => x.d >= today);
  if (!M.length) { txt(w, "—", 12, C.mute); return; }
  if (fam === "small") {
    const x = M[0]; const n = daysBetween(today, x.d);
    const t = w.addText(String(n)); t.font = Font.boldSystemFont(40); t.textColor = C.acc;
    txt(w, T(n > 1 ? "jours avant" : "jour avant", n > 1 ? "days to" : "day to"), 11, C.mute); txt(w, x.n, 13, C.ink, true); return;
  }
  for (const x of M.slice(0, MAXR)) {
    const n = daysBetween(today, x.d), r = w.addStack(); r.centerAlignContent(); r.spacing = 8;
    const b = r.addStack(); b.size = new Size(44, 0); const t = b.addText(String(n)); t.font = Font.boldSystemFont(20); t.textColor = n <= 7 ? C.acc : C.ink;
    const col = r.addStack(); col.layoutVertically(); txt(col, x.n, 12, C.ink, true); txt(col, fmtDay(x.d) + (x.e && x.e !== x.d ? " → " + fmtDay(x.e) : ""), 10, C.mute);
    w.addSpacer(5);
  }
}
function modeCards() {
  const c = data.cards || { total: 0, rev: 0, boxes: [0, 0, 0, 0, 0], today: 0, ok: 0 };
  header(T("Révisions", "Revision"), c.today ? c.ok + "/" + c.today + T(" auj.", " today") : "");
  const r = w.addStack(); r.spacing = 14;
  for (const [v, l] of [[c.total, T("cartes", "cards")], [c.rev, T("à réviser", "to review")], [c.today, T("faites auj.", "done today")]]) {
    const col = r.addStack(); col.layoutVertically(); const t = col.addText(String(v)); t.font = Font.boldSystemFont(fam === "small" ? 18 : 24); t.textColor = C.acc; txt(col, l, 10, C.mute);
    if (fam === "small" && l === T("à réviser", "to review")) break;
  }
  if (fam !== "small") {
    w.addSpacer(10); txt(w, T("Boîtes 1 → 5 (5 = acquis)", "Boxes 1 → 5 (5 = mastered)"), 10, C.mute); w.addSpacer(4);
    const mx = Math.max(1, ...c.boxes);
    c.boxes.forEach((n, i) => { const b = w.addStack(); b.centerAlignContent(); b.spacing = 6; txt(b, String(i + 1), 10, C.mute, true); bar(b, n / mx, new Color(["#d9485f", "#ef8a3c", "#d4a017", "#5fa883", "#2f9e6a"][i]), BW, 6); txt(b, String(n), 10, C.mute); w.addSpacer(2); });
  }
}
function modeTravel() {
  header(T("Voyage", "Travel"), fmtDay(today));
  const all = []; for (let k = 0; k < 14; k++) { const d = iso(new Date(now.getFullYear(), now.getMonth(), now.getDate() + k)); for (const x of (data.days[d] || [])) all.push(Object.assign({}, x, { day: d })); }
  const fl = all.filter((x) => x.n.startsWith("✈")).slice(0, fam === "small" ? 1 : 2);
  for (const x of fl) { const r = w.addStack(); r.layoutVertically(); txt(r, x.n.split(" · ")[0], 12, C.ink, true); txt(r, (x.day === today ? T("auj.", "today") : fmtDay(x.day)) + " · " + x.t + (x.n.includes("arr.") ? " → " + x.n.split("arr. ")[1] : ""), 10, C.acc); w.addSpacer(5); }
  if (!fl.length) txt(w, T("Aucun vol dans les 14 jours", "No flight in 14 days"), 11, C.mute);
  if (fam !== "small") { w.addSpacer(6); txt(w, T("Programme du jour", "Today's plan"), 11, C.acc, true); w.addSpacer(3); slots(w, (data.days[today] || []), MAXR - 2, 11); }
}

function modePlan(months) {
  const P = data.plan;
  header(T("Grandes étapes", "Big steps"), months > 6 ? T("12 mois", "12 months") : T("4 mois", "4 months"));
  if (!P || !(P.cats || []).length) { txt(w, T("Ouvre Horizon une fois (synchro activée) pour charger le planning.", "Open Horizon once (sync on) to load the plan."), 12, C.mute).lineLimit = 3; return; }
  const dark = Device.isUsingDarkAppearance();
  const INK = new Color(dark ? "#f3ece8" : "#3b161a"), MUTE = new Color(dark ? "#a89c97" : "#8a817c"), GRID = new Color(dark ? "#3a302d" : "#efe5e2"), ACC = new Color(dark ? "#e3a0a7" : "#c9727b");
  const t0 = new Date(now.getFullYear(), now.getMonth(), 1), t1 = new Date(now.getFullYear(), now.getMonth() + months, 1);
  const span = (t1 - t0) / 864e5, x0 = iso(t0), x1 = iso(t1);
  const rows = [];
  const trips = (P.trips || []).filter((s) => s[1] >= x0 && s[0] < x1);
  if (trips.length) rows.push({ n: T("Voyages & jalons", "Trips & milestones"), c: dark ? "#a89c97" : "#8a817c", segs: trips });
  for (const c of P.cats) { const g = c.segs.filter((s) => s[1] >= x0 && s[0] < x1); if (g.length) rows.push({ n: c.n, c: c.c, segs: g }); }
  const big = fam === "extraLarge", small = fam === "small";
  const maxRows = small ? 5 : fam === "medium" ? 5 : 12;
  const R = rows.slice(0, maxRows);
  const W = big ? 1360 : 640, LW = small ? 0 : (big ? 300 : 170), TOP = 30, RH = fam === "medium" ? 22 : (big ? 44 : 40);
  const H = TOP + R.length * RH + 6;
  const ctx = new DrawContext(); ctx.size = new Size(W, H); ctx.opaque = false; ctx.respectScreenScale = false;
  const X = (d) => LW + (W - LW - 4) * Math.max(0, Math.min(span, daysBetween(x0, d))) / span;
  // mois
  ctx.setFont(Font.systemFont(big ? 20 : 17)); ctx.setTextColor(MUTE);
  for (let m = 0; m < months; m++) {
    const d = new Date(t0.getFullYear(), t0.getMonth() + m, 1), x = X(iso(d));
    ctx.setFillColor(GRID); ctx.fillRect(new Rect(x, TOP - 4, 1.5, H - TOP + 4));
    const lab = months > 6 ? (EN ? MO_EN : MO_FR)[d.getMonth()].slice(0, 1).toUpperCase() : (EN ? MO_EN : MO_FR)[d.getMonth()];
    ctx.drawTextInRect(lab, new Rect(x + 4, 2, 120, 24));
  }
  R.forEach((r, k) => {
    const y = TOP + k * RH, col = new Color(r.c);
    if (LW) { ctx.setFont(Font.systemFont(big ? 22 : (fam === "medium" ? 15 : 18))); ctx.setTextColor(INK); ctx.drawTextInRect(r.n, new Rect(0, y + (RH - 24) / 2, LW - 8, 24)); }
    r.segs.forEach((s, q) => {
      const a = X(s[0]) + 1, b = Math.max(a + 8, X(iso(new Date(parseIso(s[1]).getTime() + 864e5))) - 1);
      const nxt = r.segs.slice(q + 1).find((z) => z[0] > s[0]), lim = Math.min(b, nxt ? X(nxt[0]) : b);
      const p = new Path(); p.addRoundedRect(new Rect(a, y + 5, b - a, RH - 10), 6, 6);
      ctx.addPath(p); ctx.setFillColor(new Color(r.c, s[1] < today ? 0.35 : 0.9)); ctx.fillPath();
      if (lim - a > 60 && RH >= 30) { ctx.setFont(Font.boldSystemFont(big ? 18 : 15)); ctx.setTextColor(Color.white()); ctx.drawTextInRect(s[2], new Rect(a + 6, y + (RH - 20) / 2, lim - a - 12, 20)); }
    });
  });
  // aujourd'hui
  const xt = X(today); ctx.setFillColor(ACC); ctx.fillRect(new Rect(xt - 1.5, TOP - 6, 3, H - TOP + 6));
  const im = w.addImage(ctx.getImage()); im.resizable = true; im.centerAlignImage();
  if (rows.length > maxRows) txt(w, "+" + (rows.length - maxRows) + T(" lignes", " rows"), 10, C.mute);
  if (!small) {
    w.addSpacer(6);
    const cur = rows.map((r) => [r, r.segs.find((s) => s[0] <= today && s[1] >= today) || r.segs.find((s) => s[0] > today)]).filter((x) => x[1]).sort((a, b) => a[1][1] < b[1][1] ? -1 : 1);
    const nx = cur.filter((x) => x[1][0] > today).sort((a, b) => a[1][0] < b[1][0] ? -1 : 1)[0];
    if (nx) txt(w, T("Prochain départ : ", "Next start: ") + nx[1][2] + " · " + fmtDay(nx[1][0]), 11, C.mute);
  }
}

async function remindersToday() {
  try {
    const end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59);
    const L = await Reminder.allIncomplete();
    return L.filter((r) => r.dueDate && r.dueDate <= end).sort((a, b) => a.dueDate - b.dueDate)
      .map((r) => ({ n: r.title, late: r.dueDate < new Date(now.getFullYear(), now.getMonth(), now.getDate()), t: r.dueDateIncludesTime ? String(r.dueDate.getHours()).padStart(2, "0") + ":" + String(r.dueDate.getMinutes()).padStart(2, "0") : "" }));
  } catch (e) { return []; }
}
function section(parent, title, extra) {
  const h = parent.addStack(); h.centerAlignContent(); h.spacing = 6;
  txt(h, title, 12, C.acc, true); if (extra) txt(h, extra, 10, C.mute, false);
  parent.addSpacer(4);
}
function todoRows(parent, list, max, size) {
  for (const x of list.slice(0, max)) {
    const r = parent.addStack(); r.centerAlignContent(); r.spacing = 6;
    txt(r, x.ok ? "✓" : "○", size, x.ok ? C.green : (x.late ? C.red : C.mute), true);
    if (x.t) txt(r, x.t, size, C.mute, true);
    txt(r, x.n, size, x.ok ? C.mute : C.ink, false);
    parent.addSpacer(3);
  }
  if (list.length > max) txt(parent, "+" + (list.length - max), size - 1, C.mute);
}
async function modeTodo() {
  const all = data.days[today] || [];
  const rdv = all.filter((x) => x.ev);
  const rem = await remindersToday();
  const ht = (data.todos || []).filter((x) => !x.d || x.d <= today).map((x) => ({ n: x.n, t: x.t || "", late: !!x.d && x.d < today, ok: false }));
  const todo = ht.filter((x) => x.late).concat(ht.filter((x) => !x.late && x.t), all.filter((x) => !x.ev), ht.filter((x) => !x.late && !x.t), rem);
  const left = todo.filter((x) => !x.ok).length;
  header(T("Aujourd’hui", "Today"), fmtDay(today));
  const sm = fam === "small", md = fam === "medium", xl = fam === "extraLarge";
  if (sm) {
    txt(w, rdv.length + T(" rdv · ", " appt · ") + left + T(" à faire", " to do"), 12, C.ink, true); w.addSpacer(4);
    const nx = rdv.find((x) => x.t >= String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0")) || rdv[0];
    if (nx) { txt(w, nx.t, 11, C.acc, true); txt(w, nx.n.split(" · ")[0], 11, C.ink).lineLimit = 2; }
    return;
  }
  const row = w.addStack(); row.spacing = 14; row.topAlignContent();
  const A = row.addStack(); A.layoutVertically();
  const B = md || xl ? row.addStack() : A;
  if (B !== A) B.layoutVertically();
  section(A, T("Rendez-vous", "Appointments"), rdv.length ? String(rdv.length) : "");
  if (!rdv.length) { txt(A, T("Aucun rendez-vous", "No appointments"), 11, C.mute); A.addSpacer(3); }
  for (const x of rdv.slice(0, md ? 2 : 4)) {
    const r = A.addStack(); r.centerAlignContent(); r.spacing = 6; dot(r, x.c, 7);
    txt(r, x.t, md ? 11 : 12, C.mute, true);
    const parts = x.n.split(" · ");
    const col = r.addStack(); col.layoutVertically(); txt(col, parts[0], md ? 11 : 12, C.ink, false);
    if (!md && parts[1]) txt(col, parts.slice(1).join(" · "), 10, C.mute, false);
    A.addSpacer(4);
  }
  if (rdv.length > (md ? 2 : 4)) txt(A, "+" + (rdv.length - (md ? 2 : 4)), 10, C.mute);
  A.addSpacer(md ? 4 : 8);
  section(B, T("À faire", "To do"), todo.length ? left + "/" + todo.length : "");
  if (!todo.length) txt(B, T("Rien à faire 🎉", "Nothing to do"), 11, C.mute);
  todoRows(B, todo, md ? 3 : (xl ? 8 : 4), md ? 11 : 12);
  if (md) return;
  w.addSpacer(8);
  if (xl) { const m = data.money; if (m) { section(w, T("Budget du mois", "Monthly budget"), m.spent + " € / " + m.budget + " €"); bar(w, m.budget ? m.spent / m.budget : 0, m.spent > m.budget ? C.red : new Color("#d4888f"), 640, 8); w.addSpacer(4); txt(w, (m.cats || []).filter((c) => c.s).slice(0, 5).map((c) => c.n + " " + c.s + (c.b ? "/" + c.b : "") + "€").join("  ·  "), 10, C.mute); } }
  else money(w);
  // prochains rendez-vous (6 jours)
  const nxt = [];
  for (let k = 1; k <= 6; k++) { const d = iso(new Date(now.getFullYear(), now.getMonth(), now.getDate() + k)); for (const x of (data.days[d] || [])) if (x.ev) nxt.push(Object.assign({ day: d }, x)); }
  if (nxt.length) {
    w.addSpacer(10); section(w, T("Prochains rendez-vous", "Coming up"), "");
    for (const x of nxt.slice(0, xl ? 4 : (todo.length > 3 ? 3 : 5))) {
      const r = w.addStack(); r.centerAlignContent(); r.spacing = 6; dot(r, x.c, 6);
      txt(r, (daysBetween(today, x.day) === 1 ? T("demain", "tmrw") : fmtDay(x.day)) + " " + x.t, 11, C.mute, true);
      txt(r, x.n.split(" · ")[0], 11, C.ink, false); w.addSpacer(3);
    }
  }
}
function minibars(parent, vals, goal, color, W, H) {
  const ctx = new DrawContext(); ctx.size = new Size(W, H); ctx.opaque = false; ctx.respectScreenScale = true;
  const n = vals.length, gap = 3, bw = (W - gap * (n - 1)) / n, mx = Math.max(goal || 0, ...vals, 1);
  vals.forEach((v, i) => { const h = Math.max(v ? 3 : 1.5, (H - 2) * v / mx); const p = new Path(); p.addRoundedRect(new Rect(i * (bw + gap), H - h, bw, h), 2, 2); ctx.addPath(p); ctx.setFillColor(new Color(color, i === n - 1 ? 1 : 0.55)); ctx.fillPath(); });
  if (goal) { ctx.setFillColor(new Color("#8a817c", 0.6)); const y = H - (H - 2) * goal / mx; for (let x = 0; x < W; x += 6) ctx.fillRect(new Rect(x, y, 3, 1)); }
  const im = parent.addImage(ctx.getImage()); im.imageSize = new Size(W, H); return im;
}
function modeHealth() {
  const h = data.health || {}, P = h.pill, Wt = h.water || { ml: 0, goal: 2000, d7: [] }, D = h.day || {};
  header(T("Ma santé", "My health"), fmtDay(today));
  w.addSpacer(6);
  // pilule
  if (P) {
    const r = w.addStack(); r.centerAlignContent(); r.spacing = 6;
    txt(r, "💊", 14);
    if (P.pause) txt(r, T("Pause", "Break"), 13, C.mute, true);
    else if (P.taken) txt(r, T("Prise ✓", "Taken ✓"), 13, new Color("#2f9e6a"), true);
    else { const late = new Date().toTimeString().slice(0, 5) > P.time; txt(r, (late ? T("À prendre ! ", "Take it! ") : T("À ", "At ")) + P.time, 13, late ? C.red : C.ink, true); }
    if (P.day && fam !== "small") txt(r, T("jour ", "day ") + P.day, 11, C.mute);
    if (fam !== "small" && P.d7) { r.addSpacer(); for (const v of P.d7) dot(r, v === 1 ? "#5fa883" : v === -1 ? "#d8d0cc" : "#f0c9c9", 8); }
    w.addSpacer(6);
  }
  // eau
  const er = w.addStack(); er.centerAlignContent(); er.spacing = 6; txt(er, "💧", 14);
  txt(er, (Wt.ml / 1000).toFixed(1).replace(".", ",") + " / " + (Wt.goal / 1000).toFixed(1).replace(".", ",") + " L", 13, Wt.ml >= Wt.goal ? new Color("#2f9e6a") : C.ink, true);
  w.addSpacer(3);
  bar(w, Wt.goal ? Wt.ml / Wt.goal : 0, new Color("#5b9bd5"), fam === "small" ? 120 : BW * 2, 7);
  if (fam === "small") { if (D.steps) { w.addSpacer(5); txt(w, "👟 " + D.steps.toLocaleString("fr-FR") + T(" pas", " steps"), 12, C.ink); } return; }
  w.addSpacer(8);
  const g = w.addStack(); g.spacing = 16;
  for (const [ic, v, u] of [["👟", D.steps ? D.steps.toLocaleString("fr-FR") : "—", T("pas", "steps")], ["😴", D.sleep ? String(D.sleep).replace(".", ",") + " h" : "—", T("sommeil", "sleep")], ["⚡", D.energy ? D.energy + "/5" : "—", T("énergie", "energy")], ["", (h.mood || []).slice(-1)[0] || "—", T("humeur", "mood")]]) {
    const c = g.addStack(); c.layoutVertically(); txt(c, (ic ? ic + " " : "") + v, 13, C.ink, true); txt(c, u, 10, C.mute);
  }
  if (fam === "medium") return;
  w.addSpacer(10);
  const rows = [[T("Eau · 7 jours", "Water · 7 days"), Wt.d7 || [], Wt.goal, "#5b9bd5"], [T("Pas · 7 jours", "Steps · 7 days"), h.steps7 || [], 8000, "#c9727b"], [T("Sommeil · 7 jours", "Sleep · 7 days"), h.sleep7 || [], 7, "#8f7cc9"]];
  for (const [t, v, goal, c] of rows) { if (!v.some((x) => x)) continue; txt(w, t, 10, C.mute, true); w.addSpacer(2); minibars(w, v, goal, c, fam === "extraLarge" ? 640 : 300, 26); w.addSpacer(6); }
  if ((h.mood || []).length) { txt(w, T("Humeur · 7 jours", "Mood · 7 days"), 10, C.mute, true); txt(w, h.mood.join("  "), 14, C.ink); }
}

if (!data) {
  header("Horizon", "");
  txt(w, T("Pas encore de données. Ouvre ce script une fois dans l’app Scriptable pour coller ta clé GitHub, puis ouvre Horizon.",
           "No data yet. Run this script once in the Scriptable app to paste your GitHub key, then open Horizon."), 12, C.ink).lineLimit = 6;
} else if (MODE.startsWith("sem") || MODE === "week") { modeWeek(); footer();
} else if (MODE.startsWith("bud")) { modeBudget(); footer();
} else if (MODE.startsWith("obj") || MODE === "goals") { modeGoals(); footer();
} else if (MODE.startsWith("comp") || MODE === "countdown") { modeCount(); footer();
} else if (MODE.startsWith("rev")) { modeCards(); footer();
} else if (MODE.startsWith("todo") || MODE.startsWith("tab") || MODE === "dashboard") { await modeTodo(); footer();
} else if (MODE.startsWith("plan") || MODE === "gantt") { modePlan(4); footer();
} else if (MODE.startsWith("ann") || MODE === "year") { modePlan(12); footer();
} else if (MODE.startsWith("voy") || MODE === "travel") { modeTravel(); footer();
} else if (MODE.startsWith("san") || MODE.startsWith("heal") || MODE === "health") { modeHealth(); footer();
} else {
  const todayList = (data.days[today] || []).filter((x) => !x.ok || fam !== "small");
  const mins = (data.days[today] || []).filter((x) => !x.ev).reduce((a, x) => a + x.d, 0);
  const sub = fmtDay(today) + (mins ? " · " + Math.floor(mins / 60) + " h " + String(mins % 60).padStart(2, "0") : "");
  if (fam === "small") {
    header(T("Aujourd’hui", "Today"), "");
    txt(w, sub, 10, C.mute);
    w.addSpacer(6);
    slots(w, todayList, 3, 11);
  } else if (fam === "medium") {
    header(T("Aujourd’hui", "Today"), sub);
    const row = w.addStack();
    row.spacing = 12;
    const L = row.addStack(); L.layoutVertically(); L.size = new Size(160, 0);
    slots(L, todayList, 4, 12);
    const R = row.addStack(); R.layoutVertically();
    txt(R, T("À venir", "Coming up"), 11, C.acc, true); R.addSpacer(4);
    deadlines(R, data.dl, 2, 12);
  } else {
    header(T("Aujourd’hui", "Today"), sub);
    slots(w, todayList, fam === "extraLarge" ? 6 : 4, 13);
    const tom = iso(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1));
    const tl = data.days[tom] || [];
    if (tl.length) {
      w.addSpacer(4);
      txt(w, T("Demain", "Tomorrow") + " · " + tl.map((x) => x.t + " " + x.n.split(" · ")[0]).join(" · "), 11, C.mute);
    }
    w.addSpacer(10);
    txt(w, T("À venir", "Coming up"), 12, C.acc, true);
    w.addSpacer(5);
    deadlines(w, data.dl, fam === "extraLarge" ? 5 : 3, 12);
    w.addSpacer(8);
    money(w);
  }
  footer();
}

if (config.runsInWidget) Script.setWidget(w);
else if (fam === "small") await w.presentSmall();
else if (fam === "medium") await w.presentMedium();
else await w.presentLarge();
Script.complete();

};

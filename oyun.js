/* Tavşanın Bahçesi — oyun. Kayıt: localStorage "tavsan-v1-<oyuncu>".
   Görev -> bahçe: Oku = tohum, Ayıkla = top hakkı ve yeni top, Çöz = su, Yaz = su ve neşe, Ot sök = su ve neşe */
{
const $ = i => document.getElementById(i), KEY = "tavsan-v1-" + window.OYUNCU;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const kar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sec1 = a => a[Math.random() * a.length | 0];
const gun = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const RM = matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ---------- kayıt ---------- */
const bos = () => ({ v: 1, n: 0, ep: 0, ad: "Pamuk", ses: 1, bed: [4, 2, 1, -1, -1, -1, -1, -1], pend: { tohum: 0, su: 0, top: 0, nese: 0 }, tohum: 0, su: 0, top: 0, yendi: 0, nese: 0, nara: 0, toplar: [], secili: 0, sus: 0, L: {}, q: {}, st: {}, ot: [], cvp: {}, day: null, gunler: [], prova: [], sen: -1 });
let S = bos(), db = null, yaz = 0;
try { const r = JSON.parse(localStorage.getItem(KEY)); if (r && r.v) S = Object.assign(bos(), r); } catch (e) {}
const kaydet = () => {
  S.n++;
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  clearTimeout(yaz); yaz = setTimeout(bulut, 1200);
};
let yaziyor = 0, hazir = 0, sonN = -1;
async function bulut() {
  if (!db || !hazir || yaziyor || sonN === S.n) return;
  yaziyor = 1; const n = S.n;
  try { await db.doc("bahce/kayit").set({ ep: S.ep, n, j: JSON.stringify(S) }); sonN = n; } catch (e) {}
  yaziyor = 0; if (n !== S.n) { clearTimeout(yaz); yaz = setTimeout(bulut, 1200); }
}
function buluttan(snap) {
  if (snap.exists) {
    const d = snap.data();
    if (d.ep > S.ep || (d.ep === S.ep && d.n > S.n)) {
      if (!$("is").hidden || mesgul) return;
      try { S = Object.assign(bos(), JSON.parse(d.j)); sonN = S.n; localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
      gunKur(); ciz(); pano();
    }
  }
  if (!snap.metadata || !snap.metadata.fromCache) { hazir = 1; bulut(); }
}

/* ---------- ses ---------- */
let ac = null;
function nota(f, t = 0, d = .14, tip = "sine", v = .16, f2) {
  if (!S.ses) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume();
    const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t;
    o.type = tip; o.frequency.setValueAtTime(f, s); if (f2) o.frequency.exponentialRampToValueAtTime(f2, s + d);
    g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(v, s + .015); g.gain.exponentialRampToValueAtTime(.0001, s + d);
    o.connect(g).connect(ac.destination); o.start(s); o.stop(s + d + .03);
  } catch (e) {}
}
const SES = {
  dogru() { nota(660); nota(990, .1, .2); }, yanlis() { nota(260, 0, .25, "sine", .12, 190); },
  hop() { nota(240, 0, .16, "sine", .1, 520); }, kac() { [0, .13, .26].forEach(t => nota(180, t, .07, "square", .05, 90)); },
  su() { nota(1200, 0, .09, "sine", .09, 700); }, top() { nota(170, 0, .13, "triangle", .2, 80); },
  hediye() { [523, 659, 784, 1047].forEach((f, i) => nota(f, i * .1, .25)); },
  nara() { nota(420, 0, .28, "triangle", .25, 1050); nota(1050, .26, .3, "triangle", .25, 780); nota(780, .55, .6, "triangle", .28, 1350); [523, 659, 784, 1047].forEach((f, i) => nota(f, .7 + i * .08, .3)); }
};

/* ---------- çizim parçaları ---------- */
const g = (t, ic, ek = "") => `<g transform="${t}" ${ek}>${ic}</g>`;
const svg = (ic, vb = "0 0 40 40", c = "") => `<svg viewBox="${vb}" class="${c}" aria-hidden="true">${ic}</svg>`;
const yildizlar = (n, W) => { let s = "", r = 7; for (let i = 0; i < n; i++) { r = (r * 73 + 41) % 997; const x = r / 997 * W; r = (r * 73 + 41) % 997; s += `<circle cx="${x | 0}" cy="${r / 997 * 130 | 0}" r="${1 + i % 3 * .5}" fill="#fff" opacity=".8"/>`; } return s; };
function ay(p, r) { // p: 0 yeni ay, .5 dolunay
  p = (p % 1 + 1) % 1; const w = p <= .5 ? p : 1 - p, x = Math.abs(Math.cos(2 * Math.PI * w)) * r;
  const yol = `<path d="M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${x} ${r} 0 0 ${w < .25 ? 0 : 1} 0 ${-r}Z" fill="#fff3c4"/>`;
  return `<circle r="${r}" fill="#3b4570"/>` + (w < .01 ? "" : g(p > .5 ? "scale(-1 1)" : "", yol)) + `<g fill="#0001"><circle cx="${-r * .3}" cy="${-r * .25}" r="${r * .2}"/><circle cx="${r * .3}" cy="${r * .3}" r="${r * .15}"/></g>`;
}
const ayEvresi = (d = new Date()) => ((d - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 / 29.530588 % 1 + 1) % 1;
const evreAd = p => EVRE[Math.round(p * 8) % 8];
const RENK = [["#ff5c93", "#ffd23f", "#35b5e9"], ["#ffb300", "#ff6b2c", "#fff3c4"], ["#8f9bd6", "#fff", "#5564ad"], ["#2e3a78", "#ffe27a", "#5a6bc0"], ["#35b5e9", "#5fca6b", "#fff"], ["#e8413c", "#fff", "#ffb300"], ["#a05cd6", "#ffd23f", "#ff8fc0"], ["#ff8420", "#2f9446", "#ffe27a"], ["#5fca6b", "#e0f7a0", "#2f9446"], ["#ff8fc0", "#fff", "#ff5c93"], ["#35c9b0", "#fff", "#ff8420"]];
const top = (i, r) => { const c = RENK[i % 11]; let s = `<circle r="${r}" fill="${c[1]}"/>`; for (let k = 0; k < 3; k++) { const a = k * 2.0944, b = a + 1.0472; s += `<path d="M0 0L${r * Math.cos(a)} ${r * Math.sin(a)}A${r} ${r} 0 0 1 ${r * Math.cos(b)} ${r * Math.sin(b)}Z" fill="${c[k % 2 * 2]}"/>`; } return s + `<circle r="${r * .22}" fill="#fff"/><circle r="${r}" fill="none" stroke="#0002" stroke-width="${r * .12}"/><ellipse cx="${-r * .35}" cy="${-r * .5}" rx="${r * .25}" ry="${r * .14}" fill="#fff9"/>`; };
const yaprak = (h, n = 5) => { let s = ""; for (let i = 0; i < n; i++) { const a = (i - (n - 1) / 2) * 24 / n * 2; s += `<path d="M0 0Q${a * .2} ${-h * .6} ${a * h / 34} ${-h}Q${a * .9} ${-h * .5} 0 0" fill="${i % 2 ? "#2f9446" : "#4cbb52"}"/>`; } return s; };
const havuc = (b = 1, yh = 20) => g(`scale(${b})`, yaprak(yh) + `<path d="M-10 0Q0-5 10 0Q9 20 1 34Q0 36-1 34Q-9 20-10 0Z" fill="#ff8420"/><path d="M2-2Q0-3 10 0Q9 20 1 34Z" fill="#ec6a0c"/><path d="M-7 8h7M1 15h5M-4 21h5" stroke="#c9540a" stroke-width="1.6" stroke-linecap="round"/>`);
const damla = `<path d="M20 4Q33 21 33 27A13 12 0 0 1 7 27Q7 21 20 4Z" fill="#35b5e9"/><path d="M13 26Q13 31 18 33" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const tohum = `<ellipse cx="14" cy="24" rx="7" ry="10" fill="#c98343" transform="rotate(-20 14 24)"/><ellipse cx="27" cy="20" rx="7" ry="10" fill="#a8652a" transform="rotate(15 27 20)"/>`;
const kalp = d => `<svg viewBox="0 0 24 22" width="20" aria-hidden="true"><path d="M12 21C-6 9 5-3 12 5C19-3 30 9 12 21Z" fill="${d ? "#ff5c93" : "#0006"}"/></svg>`;
const ot = `<path d="M0 0Q-14-6-15-19Q-5-14 0 0Q-3-20 2-29Q8-16 0 0Q6-14 16-17Q13-4 0 0" fill="#6b7f1d"/><circle cx="2" cy="-29" r="4" fill="#b98adf"/><circle cx="-15" cy="-19" r="3" fill="#b98adf"/>`;
const cicek = (i) => { const c = ["#ff5c93", "#ffd23f", "#fff", "#a05cd6", "#ff8420"][i % 5]; let s = `<path d="M0 0V-14" stroke="#2f9446" stroke-width="2.4"/>`; for (let k = 0; k < 5; k++) s += `<circle cx="${4 * Math.cos(k * 1.257)}" cy="${-17 + 4 * Math.sin(k * 1.257)}" r="3.4" fill="${c}"/>`; return s + `<circle cy="-17" r="2.6" fill="#b45b12"/>`; };
const AD = ["oku", "ayikla", "coz", "yaz"], ADT = { oku: "Oku", ayikla: "Ayıkla", coz: "Çöz", yaz: "Yaz" };
const IK = {
  oku: svg(tohum), ayikla: svg(g("translate(20 20)", top(0, 16))), coz: svg(damla), yaz: svg(`<path d="M20 37C-10 17 8-3 20 10C32-3 50 17 20 37Z" fill="#ff5c93"/>`),
  ot: svg(g("translate(20 37) scale(1.15)", ot)), havuc: svg(g("translate(20 13) scale(.75)", havuc(1, 17))), prova: svg(`<rect x="7" y="4" width="26" height="32" rx="4" fill="#ff8420"/><path d="M12 13h16M12 20h16M12 27h9" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),
  nara: svg(`<path d="M5 15H13L27 6V34L13 25H5Z" fill="#ff5c93"/><path d="M31 14Q35 20 31 26" stroke="#ff8420" stroke-width="3.4" fill="none" stroke-linecap="round"/>`)
};
const yonca = l => { let s = `<path d="M32 34Q34 52 42 61" stroke="#2f9446" stroke-width="5" fill="none" stroke-linecap="round"/>`; AD.forEach((k, i) => { s += g(`rotate(${i * 90 - 45} 32 30)`, `<path d="M32 30C10 17 23 1 32 10C41 1 54 17 32 30Z" fill="${l && l[k] ? "#3fae4c" : "#ead9bd"}" stroke="#fff" stroke-width="1.5"/>`); }); return svg(s, "0 0 64 64"); };
const SUS = [
  ["Kelebek", `<path d="M0 0Q-20-22-20-4Q-19 8 0 2Q19 8 20-4Q20-22 0 0" fill="#ffb300"/><path d="M0 1Q-12 16-13 5M0 1Q12 16 13 5" fill="#ff5c93"/><path d="M0-7V8" stroke="#38190a" stroke-width="3" stroke-linecap="round"/>`],
  ["Mantar", `<path d="M-6 0Q-8-14-5-18H5Q8-14 6 0Z" fill="#fff5e0"/><path d="M-19-15Q-16-34 0-34Q16-34 19-15Q0-9-19-15Z" fill="#e8413c"/><circle cx="-7" cy="-23" r="3.6" fill="#fff"/><circle cx="7" cy="-26" r="3" fill="#fff"/><circle cx="10" cy="-17" r="2.4" fill="#fff"/>`],
  ["Fener", `<path d="M0 0V-46" stroke="#5a3520" stroke-width="5"/><circle cy="-50" r="21" fill="#ffd23f" opacity=".28"/><rect x="-8" y="-61" width="16" height="21" rx="4" fill="#ffe27a" stroke="#5a3520" stroke-width="3"/><path d="M-11-61L0-70L11-61Z" fill="#5a3520"/>`],
  ["Salyangoz", `<path d="M-18 0Q-20-8-10-7H10Q18-8 19-19Q27-13 22-3Q20 0 14 0Z" fill="#e6b98a"/><circle cx="-3" cy="-14" r="13" fill="#a05cd6"/><path d="M-3-14m-8 0a8 8 0 1 1 8 8a5 5 0 1 1 3-9" stroke="#fff" stroke-width="2.4" fill="none"/>`],
  ["Kuş evi", `<path d="M0 0V-34" stroke="#5a3520" stroke-width="6"/><rect x="-15" y="-60" width="30" height="28" fill="#35b5e9"/><path d="M-21-58L0-78L21-58Z" fill="#e8413c"/><circle cy="-47" r="6" fill="#38190a"/><path d="M0-37h8" stroke="#ffd23f" stroke-width="3"/>`],
  ["Uçurtma", `<path d="M0 0Q-14 18 0 34Q12 48 2 64" stroke="#fff" stroke-width="2" fill="none"/><path d="M0-30L18-6L0 14L-18-6Z" fill="#ff5c93"/><path d="M0-30V14L18-6Z" fill="#ffd23f"/>`],
  ["Teleskop", `<path d="M0-22L-13 0M0-22L13 0M0-22V0" stroke="#5a3520" stroke-width="4" stroke-linecap="round"/><path d="M-20-20L17-44L23-34L-15-12Z" fill="#5564ad"/><path d="M15-46L25-31L30-34L20-50Z" fill="#ffd23f"/>`],
  ["Gökkuşağı", ["#e8413c", "#ff8420", "#ffd23f", "#4cbb52", "#35b5e9", "#a05cd6"].map((c, i) => `<path d="M${-60 + i * 6} 0A${60 - i * 6} ${60 - i * 6} 0 0 1 ${60 - i * 6} 0" stroke="${c}" stroke-width="6" fill="none"/>`).join("")]
];

/* ---------- tavşan ---------- */
const BOY = [[0, "yavru"], [3, "minik"], [7, "meraklı"], [13, "genç"], [21, "koca kulak"], [30, "bahçe şampiyonu"]];
const boyI = () => BOY.reduce((a, b, i) => S.yendi >= b[0] ? i : a, 0);
const olcek = () => .56 + .5 * Math.min(1, S.yendi / 30);
function tavsan(agiz) {
  const b = boyI(), k = .62 + .1 * b, bas = 1.16 - .035 * b;
  const kulak = (x, r) => g(`translate(${x} -100) rotate(${r}) scale(1 ${k})`, `<g class="kulak"><path d="M-10 6Q-15-40 0-58Q15-40 10 6Z" fill="#fff7ec"/><path d="M-5 0Q-8-34 0-46Q8-34 5 0Z" fill="#ffb3c7"/></g>`);
  const ag = agiz === "nara" ? `<path d="M-11-69Q0-74 11-69Q10-50 0-50Q-10-50-11-69Z" fill="#8c1d34"/><path d="M-6-55Q0-61 6-55Q3-50 0-50Q-3-50-6-55" fill="#ff7d92"/><rect x="-4" y="-71" width="8" height="6" fill="#fff"/>` : agiz === "ye" ? `<ellipse cy="-65" rx="6" ry="5" fill="#8c1d34"/>` : `<path d="M0-71V-67Q-5-61-10-66M0-67Q5-61 10-66" stroke="#7a3b2c" stroke-width="2.4" fill="none" stroke-linecap="round"/><rect x="-3.5" y="-66" width="7" height="6" rx="1.5" fill="#fff" stroke="#e5cdb4"/>`;
  const goz = agiz === "nara" ? `<path d="M-20-84Q-14-93-8-84M8-84Q14-93 20-84" stroke="#38190a" stroke-width="4" fill="none" stroke-linecap="round"/>` : `<g class="goz"><circle cx="-14" cy="-85" r="6" fill="#38190a"/><circle cx="14" cy="-85" r="6" fill="#38190a"/><circle cx="-12" cy="-88" r="2.2" fill="#fff"/><circle cx="16" cy="-88" r="2.2" fill="#fff"/></g>`;
  return `<circle cx="27" cy="-22" r="11" fill="#fff"/><path d="M-30-24Q-31-62 0-62Q31-62 30-24Q28-2 0-2Q-28-2-30-24Z" fill="#fff7ec"/><path d="M10-61Q31-56 30-24Q28-2 0-2Q26-14 10-61Z" fill="#efd8bd"/><ellipse cy="-26" rx="17" ry="20" fill="#fff"/>
  <ellipse cx="-17" cy="-5" rx="14" ry="8" fill="#fff7ec" stroke="#e5cdb4" stroke-width="1.5"/><ellipse cx="17" cy="-5" rx="14" ry="8" fill="#fff7ec" stroke="#e5cdb4" stroke-width="1.5"/>` +
  g(`translate(0 -58) scale(${bas}) translate(0 58)`, kulak(-14, -9) + kulak(14, 11) + `<path d="M-35-79Q-35-109 0-109Q35-109 35-79Q34-53 0-53Q-34-53-35-79Z" fill="#fff7ec"/><path d="M16-107Q35-101 35-79Q34-53 0-53Q34-64 16-107Z" fill="#f3dfc6"/>` + goz + `<ellipse cx="-23" cy="-72" rx="6" ry="4" fill="#ffb3c7"/><ellipse cx="23" cy="-72" rx="6" ry="4" fill="#ffb3c7"/><path d="M-4-76H4L0-71Z" fill="#ff5c93" stroke="#ff5c93" stroke-width="2" stroke-linejoin="round"/>` + ag +
    (b >= 5 ? `<path d="M-20-104L-24-126L-9-115L0-131L9-115L24-126L20-104Z" fill="#ffd23f" stroke="#e39a00" stroke-width="2"/>` : b >= 4 ? `<g transform="translate(24 -101)">${[0, 1, 2, 3, 4].map(i => `<circle cx="${6 * Math.cos(i * 1.257)}" cy="${6 * Math.sin(i * 1.257)}" r="5" fill="#ff5c93"/>`).join("")}<circle r="4" fill="#ffd23f"/></g>` : "")) +
  (b >= 3 ? `<path d="M-24-57Q0-45 24-57L25-49Q0-37-25-49Z" fill="#e8413c"/><path d="M12-46L22-26L12-28L8-43Z" fill="#c22f2b"/>` : "") +
  `<ellipse cx="-13" cy="-38" rx="7" ry="11" fill="#fff7ec" stroke="#e5cdb4" stroke-width="1.5" transform="rotate(-24 -13 -38)"/><ellipse cx="13" cy="-38" rx="7" ry="11" fill="#fff7ec" stroke="#e5cdb4" stroke-width="1.5" transform="rotate(24 13 -38)"/>`;
}

/* ---------- sahne ---------- */
const H = 340, YER = 308;
let W = 390, bx = 200, bw = 180, T = { x: 90, y: 0, s: 1, r: 0, m: "" }, B = { x: 60, y: 0, a: 0, on: 0 }, mesgul = 0;
const yuva = i => ({ x: bx + bw / 8 + (i % 4) * bw / 4, y: i < 4 ? 206 : 284 });
function ciz() {
  const r = $("sahne").getBoundingClientRect(); if (!r.width) return;
  W = Math.max(330, H * r.width / r.height); bw = Math.min(290, W * .46); bx = W - bw - 8;
  T.x = Math.max(48, Math.min(bx - 44, T.x));
  const h = new Date().getHours(), gece = h >= 18 || h < 6, aksam = h === 17 || h === 6, p = ayEvresi();
  const gok = gece ? ["#1b2358", "#4a5bb0"] : aksam ? ["#ff9d6b", "#ffe0a0"] : ["#46bdf0", "#c5f0fb"], cim = gece ? ["#2b7a55", "#1d5c42", "#3a6d86"] : ["#6cc94f", "#46a83c", "#a8dc8e"];
  let s = `<defs><linearGradient id="gk" x2="0" y2="1"><stop stop-color="${gok[0]}"/><stop offset="1" stop-color="${gok[1]}"/></linearGradient><linearGradient id="cm" x2="0" y2="1"><stop stop-color="${cim[0]}"/><stop offset="1" stop-color="${cim[1]}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#gk)"/>`;
  if (gece) s += yildizlar(40, W) + g(`translate(${W * .6} 98)`, ay(p, 24));
  else s += g(`translate(${W * .6} 100)`, `<circle r="36" fill="#fff6c2" opacity=".5"/><circle r="24" fill="#ffd23f"/>`) + `<g fill="#fff" opacity=".9"><path d="M${W * .74} 122q-14-1-13-12q3-10 14-7q4-13 18-8q8 4 7 11q13 0 11 10q-1 6-9 6z"/><path d="M${W * .1} 118q-12-1-11-10q3-8 12-6q4-11 16-7q7 4 6 10q11 0 9 8q-1 5-8 5z"/></g>`;
  if (S.sus > 7) s += g(`translate(${W * .36} 176) scale(1.25)`, SUS[7][1], 'opacity=".85"');
  s += `<path d="M0 176Q${W * .2} 128 ${W * .45} 164T${W} 146V${H}H0Z" fill="${cim[2]}"/>`;
  // çit
  for (let x = 6; x < W; x += 26) s += `<path d="M${x} 196V166L${x + 6} 158L${x + 12} 166V196Z" fill="#fff5e0" opacity="${gece ? .55 : .95}"/>`;
  s += `<rect y="174" width="${W}" height="6" fill="#ecd5b0" opacity="${gece ? .55 : 1}"/><path d="M0 190Q${W / 2} 180 ${W} 190V${H}H0Z" fill="url(#cm)"/>`;
  // nara çiçekleri, süsler, otlar
  for (let i = 0; i < Math.min(26, S.nara); i++) s += g(`translate(${12 + (i * 61) % Math.max(60, bx - 30)} ${208 + (i * 17) % 34})`, cicek(i));
  const SY = [[.28, 218, .8], [.05, 244, .85], [.2, 214, 1], [.46, 246, .75], [.02, 214, .95], [.27, 70, .8], [.42, 216, .85]];
  SY.forEach((q, i) => { if (S.sus > i) s += g(`translate(${i === 5 ? W * q[0] : 14 + (bx - 28) * q[0] * 2} ${i ? q[1] : 176}) scale(${q[2]})`, SUS[i][1]); });
  S.ot.slice(0, 10).forEach((_, i) => { s += g(`translate(${20 + (i * 47) % Math.max(60, bx - 34)} ${252 + (i * 23) % 80}) scale(.95)`, ot); });
  s += `<g id="gGolge"></g><g id="gTav" style="cursor:pointer"></g><g id="gTop"></g>`;
  // havuç tarhı: toprağın kesiti
  [0, 1].forEach(k => {
    const y = k ? 284 : 206;
    s += `<rect x="${bx - 4}" y="${y - 3}" width="${bw + 8}" height="58" rx="7" fill="#c98343"/><rect x="${bx}" y="${y}" width="${bw}" height="48" rx="4" fill="#5b2c12"/><rect x="${bx}" y="${y}" width="${bw}" height="8" fill="#7a4120"/><g fill="#7a4120">${[.08, .3, .52, .77, .93].map((q, i) => `<circle cx="${bx + bw * q}" cy="${y + 20 + i * 11 % 25}" r="2.6"/>`).join("")}</g>`;
  });
  s += `<g id="gHav"></g><g id="gUst"></g>`;
  const e = $("dunya"); e.setAttribute("viewBox", `0 0 ${W} ${H}`); e.innerHTML = s;
  $("gTav").onclick = oksa; hav(); tav(); topc(); hud();
}
function hav(kab = -1) {
  $("gHav").innerHTML = S.bed.map((b, i) => {
    const q = yuva(i); if (b < 0) return `<ellipse cx="${q.x}" cy="${q.y + 3}" rx="10" ry="3" fill="#3b1a08"/>`;
    const ic = b === 0 ? `<ellipse cy="13" rx="4" ry="6" fill="#ffe0a8"/><path d="M-7 1Q0-6 7 1Z" fill="#7a4120"/>` : havuc([0, .42, .72, 1, 1.22][b], [0, 14, 20, 22, 25][b]);
    return g(`translate(${q.x} ${q.y + 2})${i === kab ? " scale(1.25)" : ""}`, `<rect x="${-bw / 8}" y="-32" width="${bw / 4}" height="78" fill="transparent"/><g class="${b === 4 ? "olgun" : ""}">${ic}</g>`, `data-i="${i}"`);
  }).join("");
  $("gHav").onclick = e => { const t = e.target.closest("[data-i]"); if (!t) return; const i = +t.dataset.i; if (S.bed[i] === 4) ye(i); else soyle("Bu havuç daha büyüyecek. Soru çözersen sulanır!"); };
}
function tav() {
  const o = olcek(), e = $("gTav"); if (!e) return;
  e.setAttribute("transform", `translate(${T.x} ${YER - T.y}) rotate(${T.r}) scale(${o * (2 - T.s)} ${o * T.s})`);
  if (e.dataset.m !== T.m + boyI()) { e.dataset.m = T.m + boyI(); e.innerHTML = tavsan(T.m); }
  let s = `<ellipse cx="${T.x}" cy="${YER}" rx="${34 * o * (1 - T.y / 300)}" ry="${7 * o}" fill="#0003"/>`;
  if (B.on) s += `<ellipse cx="${B.x}" cy="${YER + 6}" rx="${15 * (1 - B.y / 260)}" ry="4" fill="#0003"/>`;
  $("gGolge").innerHTML = s;
}
function topc() { const e = $("gTop"); if (!e) return; e.innerHTML = B.on ? g(`translate(${B.x} ${YER - 10 - B.y}) rotate(${B.a})`, top(S.secili, 17)) : ""; }
const tw = (ms, f) => new Promise(r => { if (RM) { f(1); return setTimeout(r, 60); } const t0 = performance.now(); let bit = 0; const son = () => { if (!bit) { bit = 1; f(1); r(); } }; setTimeout(son, ms + 400); (function k(t) { if (bit) return; const p = Math.min(1, (t - t0) / ms); f(Math.max(0, p)); p < 1 ? requestAnimationFrame(k) : son(); })(t0); });
const bekle = ms => new Promise(r => setTimeout(r, RM ? 60 : ms));
async function hop(x, h = 30, ms = 300) { const a = T.x; SES.hop(); await tw(ms, p => { T.x = a + (x - a) * p; T.y = 4 * h * p * (1 - p); T.s = 1 + .13 * Math.sin(p * Math.PI) - (p > .85 ? .12 : 0); tav(); }); T.s = 1; T.y = 0; tav(); }
async function git(x) { const n = Math.max(1, Math.round(Math.abs(x - T.x) / 48)), a = T.x; for (let i = 1; i <= n; i++) await hop(a + (x - a) * i / n, 22, 230); }
let bT = 0;
function soyle(t, nara) {
  const b = $("balon"), r = $("sahne").getBoundingClientRect(); b.textContent = t; b.className = nara ? "nara" : ""; b.hidden = false;
  const kx = r.width / W, w = b.offsetWidth / 2 + 6, us = (YER - T.y - 175 * olcek()) / H * r.height;
  b.style.left = Math.max(w, Math.min(r.width - w, T.x * kx)) + "px"; b.style.top = Math.max(b.offsetHeight + 62, us) + "px";
  clearTimeout(bT); bT = setTimeout(() => b.hidden = true, nara ? 2300 : Math.max(2600, t.length * 75));
}
const yap = async f => { if (mesgul) return; mesgul = 1; try { await f(); } finally { mesgul = 0; T.m = ""; T.r = 0; tav(); hud(); } };
function saç(n = 34) { // konfeti
  if (RM) return; const c = ["#ff5c93", "#ffd23f", "#35b5e9", "#ff8420", "#fff"], P = [...Array(n)].map((_, i) => ({ x: T.x, y: YER - 90 * olcek(), u: (Math.random() - .5) * 330, v: -90 - Math.random() * 190, c: c[i % 5], r: Math.random() * 360 }));
  tw(1700, p => { const t = p * 1.7, e = $("gUst"); if (e) e.innerHTML = p === 1 ? "" : P.map(q => `<rect x="-4" y="-3" width="8" height="6" rx="1" fill="${q.c}" opacity="${1 - p * p}" transform="translate(${q.x + q.u * t} ${q.y + q.v * t + 170 * t * t}) rotate(${q.r + t * 400})"/>`).join(""); });
}
const neseEkle = n => { S.nese = Math.min(10, S.nese + n); };

/* beslenme, oyun, nara */
function ye(i) { return yap(async () => {
  if (S.bed[i] !== 4) return;
  const e0 = boyI(), q = yuva(i); S.bed[i] = -1; S.yendi++; neseEkle(1); kaydet();
  await git(bx - 44); const o = olcek(), my = YER - 66 * o; hav(); SES.hop();
  await tw(420, p => { $("gUst").innerHTML = g(`translate(${q.x + (T.x - q.x) * p} ${q.y + (my - q.y) * p - 60 * p * (1 - p) * 4 / 2}) rotate(${p * 95})`, havuc(1.1)); });
  for (let k = 0; k < 4; k++) { T.m = k % 2 ? "" : "ye"; T.s = k % 2 ? 1 : .96; tav(); SES.kac(); $("gUst").innerHTML = g(`translate(${T.x} ${my}) rotate(95) scale(${1 - k * .24})`, havuc(1.1)); await bekle(260); }
  $("gUst").innerHTML = ""; T.s = 1; tav(); hud();
  if (boyI() > e0) { SES.hediye(); saç(); await hop(T.x, 60, 480); soyle("Büyüdüm! Artık " + BOY[boyI()][1] + " bir tavşanım."); }
  else soyle(sec1(["Kıtır kıtır!", "Ohh, taptaze!", "Bir havuç, bir santim!", "Havucum senden, teşekkürler!"]));
  yerles();
}).then(akis); }
function oyna() { return yap(async () => {
  if (S.top < 1) return; S.top--; neseEkle(1); kaydet(); hud();
  const son = bx - 24, h = 128 * olcek();
  B.on = 1; B.x = T.x > son / 2 ? 24 : son; B.y = 120;
  await tw(420, p => { B.y = 120 * (1 - p * p); B.a = p * 200; topc(); tav(); }); SES.top();
  await git(B.x); 
  for (let k = 0; k < 4; k++) { SES.top(); T.m = "nara"; await tw(560, p => { B.y = h + 62 * 4 * p * (1 - p); B.a += 7; B.x = T.x; T.s = p < .16 ? .9 : 1; topc(); tav(); }); }
  T.m = ""; const x0 = B.x, x1 = x0 > son / 2 ? 24 : son - 24; SES.top();
  const kos = git(x1 > x0 ? x1 - 32 : x1 + 32);
  await tw(1000, p => { B.x = x0 + (x1 - x0) * p; B.y = Math.abs(Math.cos(p * Math.PI * 2.5)) * h * (1 - p); B.a = p * 540; topc(); tav(); }); await kos;
  SES.top(); const bx0 = B.x; await tw(700, p => { B.y = 260 * p; B.x = bx0 + 20 * p; B.a += 9; topc(); });
  if (S.top < 1) B.on = 0; else { SES.top(); await tw(500, p => { B.y = 260 * (1 - p * p); topc(); tav(); }); }
  topc(); tav(); soyle(sec1(["Bir daha, bir daha!", "Kafa vuruşumu gördün mü?", "Top oynamaya bayılıyorum!", "Topa kuvvet uyguladım, yönü değişti!"]));
}); }
function nara() { return yap(async () => {
  if (S.nese < 5) return; S.nese -= 5; S.nara++; kaydet();
  await hop(T.x, 16, 200); T.m = "nara"; SES.nara(); soyle(sec1(["YAŞASIIIN!", "YİHHUUU!", "HAVUÇ GÜCÜÜÜ!", "BAHÇENİN YILDIZIII!", "OLEEEY!"]), 1); saç(50);
  for (let k = 0; k < 3; k++) { const h = [80, 62, 40][k]; await tw(560, p => { T.y = 4 * h * p * (1 - p); T.r = k === 0 ? p * 360 : 0; T.s = 1 + .1 * Math.sin(p * Math.PI); tav(); }); T.r = 0; }
  await bekle(500); ciz();
}); }
function oksa() { if (mesgul) return; const okunan = KONU.filter((k, i) => S.L[i] && S.L[i].oku); const k = okunan.length ? sec1(sec1(okunan).k) : null; yap(async () => { await hop(T.x, 26, 320); soyle(k ? "Biliyor musun? " + k[1].split(". ")[0].replace(/\.$/, "") + "." : sec1(["Merhaba! Bugün ne öğreneceğiz?", "Kulağımın arkası gıdıklandı!", "Önce bir havuç, sonra bir macera!"])); }); }

/* kazanılanlar bahçeye iner */
function yerles() { // depodaki tohum ve suyu kullan; değişiklik var mı döner
  let i; while (S.tohum > 0 && (i = S.bed.indexOf(-1)) >= 0) { S.bed[i] = 0; S.tohum--; }
}
function suVer() { let en = -1; S.bed.forEach((b, i) => { if (b >= 0 && b < 4 && (en < 0 || b > S.bed[en])) en = i; }); if (en < 0) return -1; S.bed[en]++; return en; }
async function akis() {
  while (mesgul) await bekle(150);
  const p = S.pend;
  if (!(p.tohum || p.su || p.top || p.nese || (S.su && S.bed.some(b => b >= 0 && b < 4)) || (S.tohum && S.bed.includes(-1)))) return;
  const v = { t: p.tohum, o: p.top, n: p.nese }; S.tohum += p.tohum; S.su += p.su; S.top += p.top; neseEkle(p.nese); S.pend = { tohum: 0, su: 0, top: 0, nese: 0 };
  // Sonucu hemen hesapla ve kaydet; animasyon yalnızca gösterir
  const adim = []; yerles(); adim.push([S.bed.slice(), -1]); let i;
  while (S.su > 0 && (i = suVer()) >= 0) { S.su--; adim.push([S.bed.slice(), i]); }
  const son = S.bed; kaydet();
  await yap(async () => {
    S.bed = adim[0][0]; hav(); if (v.t) { SES.dogru(); soyle("Tohumlar toprakta!"); await bekle(700); }
    for (let k = 1; k < adim.length; k++) {
      const q = yuva(adim[k][1]); SES.su();
      await tw(260, p => { $("gUst").innerHTML = p === 1 ? "" : [-8, 0, 8].map(d => g(`translate(${q.x + d - 6} ${q.y - 60 + 48 * p + d / 2}) scale(.3)`, damla)).join(""); });
      S.bed = adim[k][0]; hav(adim[k][1]); await bekle(150); hav();
    }
    S.bed = son; hav(); hud();
    if (v.o) { B.on = 1; B.x = 34; await tw(900, p => { B.y = Math.abs(Math.cos(p * Math.PI * 2.5)) * 150 * (1 - p); B.a = p * 300; B.x = 34 + 30 * p; topc(); tav(); }); soyle("Topum geldi! Oynayalım mı?"); }
    else if (son.includes(4)) soyle("Havuçlar olmuş! Birine dokun.");
  });
}

/* ---------- gösterge ---------- */
function hud() {
  const b = boyI(), a = BOY[b][0], z = BOY[b + 1]; $("tad").textContent = S.ad; $("evre").textContent = BOY[b][1];
  $("boy").firstChild.style.width = (z ? (S.yendi - a) / (z[0] - a) * 100 : 100) + "%"; $("boyt").textContent = z ? "Büyümeye " + (z[0] - S.yendi) + " havuç" : S.yendi + " havuç yedi";
  $("nese").innerHTML = [0, 1, 2, 3, 4].map(i => kalp(i < S.nese)).join("");
  const ol = S.bed.filter(x => x === 4).length;
  const d = (id, ik, t, n, on) => { const e = $(id); e.innerHTML = IK[ik] + `<span>${t}${n ? " · " + n : ""}</span>`; e.className = on ? (id === "bNara" || id === "bHavuc" ? "hazir" : "") : ""; e.style.opacity = on ? 1 : .55; };
  d("bHavuc", "havuc", "Besle", ol, ol); d("bTop", "ayikla", "Oyna", S.top, S.top); d("bOt", "ot", "Ot sök", S.ot.length, S.ot.length); d("bNara", "nara", "Nara", 0, S.nese >= 5);
}
$("bHavuc").onclick = () => { const i = S.bed.indexOf(4); i >= 0 ? ye(i) : soyle("Olgun havuç yok. “Çöz” görevi havuçları sular!"); };
$("bTop").onclick = () => S.top ? oyna() : soyle("Topum sepette. “Ayıkla” oyununu bitirirsen çıkar!");
$("bNara").onclick = () => S.nese >= 5 ? nara() : soyle("Nara için " + (5 - S.nese) + " kalp daha lazım. Besle, oyna ya da yaz!");
$("bOt").onclick = () => S.ot.length ? otSok() : soyle("Hiç yabani ot yok. Bahçen tertemiz!");

/* ---------- günlük plan ---------- */
const bitti = i => S.L[i] && AD.every(k => S.L[i][k]);
function gunKur() {
  const d = gun(); if (S.day && S.day.d === d) return;
  const i = PLAN.find(x => !bitti(x)), t = i === undefined ? [["karisik"], ["prova"]] : AD.filter(k => !(S.L[i] && S.L[i][k])).map(k => [k, i]);
  if (S.ot.length) t.unshift(["ot"]);
  S.day = { d, t: t.map(x => ({ k: x[0], i: x[1], ok: 0 })), h: 0 };
}
function gorevBitti(k, i) {
  gunKur(); const g = S.day.t.find(x => !x.ok && x.k === k && (i === undefined || x.i === i)); if (g) g.ok = 1;
  S.day.t.forEach(x => { if (x.k === "ot" && !S.ot.length) x.ok = 1; });
  const d = gun(); if (!S.gunler.includes(d)) S.gunler.push(d);
  if (!S.day.h && S.day.t.every(x => x.ok)) { S.day.h = 1; if (S.sus < SUS.length) { S.sus++; return SUS[S.sus - 1]; } S.pend.nese += 5; }
  return null;
}
const GT = { oku: ["Konu kartlarını oku", "2 havuç tohumu ekilir"], ayikla: ["Ayıklama oyununu oyna", "Top gelir, 3 kez oynanır"], coz: ["Testi çöz", "Her doğru bir su damlası"], yaz: ["Yazılı sorularını yaz", "Tavşana neşe verir"], ot: ["Yabani otları sök", "Yanlışlar düzelir, neşe gelir"], karisik: ["Karışık tur", "Her doğru bir su damlası"], prova: ["Yazılı provası", "Bol su ve neşe"] };

/* ---------- pano ---------- */
let sek = "bugun", silOnay = 0;
$("sek").onclick = e => { const b = e.target.closest("[data-s]"); if (b) { sek = b.dataset.s; silOnay = 0; pano(); } };
function pano() {
  document.querySelectorAll("#sek button").forEach(b => b.setAttribute("aria-selected", b.dataset.s === sek));
  $("pano").innerHTML = PANO[sek]();
}
const PANO = {
  bugun() {
    const D = S.day, n = D.t.filter(x => x.ok).length, ko = D.t.find(x => x.i !== undefined), p = ayEvresi(), ak = S.L, tam = KONU.filter((_, i) => bitti(i)).length;
    return `<div class="kart"><h2>${n === D.t.length ? "Bugünün işleri tamam!" : ko ? esc(KONU[ko.i].ad) : "Bugün tekrar günü"}</h2><p>${n === D.t.length ? (S.sus ? "Bahçene bir süs eklendi. İstersen Konular'dan devam et." : "Harika iş!") : S.sus < SUS.length ? "Hepsi bitince bahçeye yeni bir süs: " + SUS[S.sus][0].toLocaleLowerCase("tr") + "." : "Hepsi bitince 5 kalp birden gelir."}</p>` +
      D.t.map((x, i) => `<button class="gorev ${x.ok ? "ok" : ""}" data-g="${x.k}" data-i="${x.i ?? ""}">${IK[x.k] || IK[x.k === "karisik" ? "coz" : "prova"]}<span>${GT[x.k][0]}<small>${x.ok ? "Bitti" : GT[x.k][1]}</small></span></button>`).join("") + `</div>
    <div class="iki"><div class="kart satir" style="margin-top:0">${svg(g("translate(32 32)", ay(p, 28)), "0 0 64 64").replace("<svg", '<svg width="64" style="background:#1b2358;border-radius:16px"')}<div style="flex:1"><h3>Bu gece: ${evreAd(p)}</h3><p>Ay'ın gerçek evresi. Dışarı çık, kendin de bak!</p></div></div>
    <div class="kart satir" style="margin-top:0">${yonca({ oku: 1, ayikla: 1, coz: 1, yaz: 1 }).replace("<svg", '<svg width="64"')}<div style="flex:1"><h3>${tam} / 10 yonca</h3><p>Her konu dört yapraklı bir yonca.</p></div></div></div>`;
  },
  konu() {
    return `<div class="kart"><h3>Büyük görevler</h3><button class="gorev" data-g="karisik">${IK.coz}<span>Karışık tur<small>Bütün konulardan 8 soru</small></span></button><button class="gorev" data-g="prova">${IK.prova}<span>Yazılı provası<small>${S.sen < 0 ? "Senaryoya göre açık uçlu sorular" : "Senaryo " + (S.sen + 1) + " · " + SENARYO[S.sen].reduce((a, b) => a + b) + " soru"}</small></span></button></div>` +
      UNITE.map((u, ui) => `<div class="kart"><h2>${u}</h2>` + KONU.map((k, i) => k.u !== ui ? "" : `<div class="konu">${yonca(S.L[i])}<div><h3>${k.ad}</h3><div class="adim">${AD.map(a => `<button data-g="${a}" data-i="${i}" class="${S.L[i] && S.L[i][a] ? "ok" : ""}">${ADT[a]}</button>`).join("")}</div></div></div>`).join("") + `</div>`).join("");
  },
  dolap() {
    return `<div class="kart"><h2>Toplar</h2><p>${S.toplar.length ? "Dokun, tavşan onunla oynasın." : "Her konunun Ayıkla oyunu yeni bir top kazandırır."}</p><div class="raf">${KONU.map((k, i) => { const v = S.toplar.includes(i); return `<button data-top="${i}" ${v ? "" : "disabled"} aria-pressed="${v && S.secili === i}" aria-label="${k.ad} topu">${svg(v ? g("translate(20 20)", top(i, 17)) : `<circle cx="20" cy="20" r="17" fill="#ecd5b0"/>`)}</button>`; }).join("")}</div></div>
    <div class="kart"><h2>Bahçe süsleri</h2><p>Günün işleri bitince biri gelir. ${S.nara} nara, ${Math.min(26, S.nara)} çiçek açtırdı.</p><div class="raf">${SUS.map((q, i) => `<button disabled style="opacity:1" aria-label="${q[0]}">${S.sus > i ? svg(g(i === 7 ? "translate(0 25)" : i ? "translate(0 20)" : "translate(0 -16) scale(1.5)", q[1]), i === 7 ? "-66 -40 132 72" : i === 5 ? "-26 -14 52 100" : "-42 -62 84 88") : svg(`<text x="20" y="28" text-anchor="middle" font-size="22" font-weight="800" fill="#c9a878">?</text>`)}</button>`).join("")}</div></div>
    <div class="kart"><h2>Tavşanın adı</h2><div class="satir"><input id="adi" maxlength="14" aria-label="Tavşanın adı" value="${esc(S.ad)}"><button class="go" data-ad>Kaydet</button></div><div class="satir"><button class="cip" data-ses aria-pressed="${!!S.ses}">${S.ses ? "Ses açık" : "Ses kapalı"}</button></div></div>`;
  },
  veli() {
    const c = Object.entries(S.cvp).sort((a, b) => b[1].t - a[1].t);
    return `<div class="kart"><h2>Konu konu başarı</h2><p>${S.gunler.length} gün çalışıldı · ${S.ot.length} soru hata listesinde · ${S.yendi} havuç yendi</p>` +
      KONU.map((k, i) => { const s = S.st[i] || [0, 0], y = s[1] ? Math.round(s[0] / s[1] * 100) : 0; return `<div class="vs"><span>${k.ad}</span><div class="bar"><i style="width:${y}%;${y < 60 ? "background:#e8413c" : ""}"></i></div><span>${s[1] ? "%" + y : "–"}</span></div>`; }).join("") +
      `<div class="satir"><button class="go" data-kopya>Raporu kopyala</button></div></div>
    <div class="kart"><h2>Okulun senaryosu</h2><p>1. dönem 2. yazılı. Belli olunca seçin; yazılı provası o dağılımla kurulur.</p><div class="satir">${SENARYO.map((_, i) => `<button class="cip" data-sen="${i}" aria-pressed="${S.sen === i}">${i + 1}</button>`).join("")}</div>${S.sen >= 0 ? `<p style="margin-top:10px">${SENARYO[S.sen].map((n, i) => n ? KONU[i].ad + ": " + n : "").filter(Boolean).join(" · ")}</p>` : ""}${S.prova.length ? `<p style="margin-top:10px">Prova puanları (kendi değerlendirmesi): ${S.prova.slice(-6).map(x => x.p).join(", ")}</p>` : ""}<p style="margin-top:10px">Hiçbir senaryoda Güneş ile Destek ve hareket sistemi yok; günlük planda sona kondu.</p></div>
    <div class="kart"><h2>Yazdığı cevaplar</h2>${c.length ? `<details><summary>${c.length} cevabı göster</summary>${c.map(([id, v]) => { const [a, b] = id.split("."); const q = KONU[a] && KONU[a].y[b]; return q ? `<div class="cvp"><b>${esc(q[0])}</b>\n${esc(v.y || "(Defterine yazdı)")}\nKendi puanı: ${v.p}/${q[1].length}</div>` : ""; }).join("")}</details>` : "<p>Henüz cevap yok.</p>"}</div>
    <div class="kart"><h3>Baştan başla</h3><p>Tavşan, havuçlar ve bütün ilerleme silinir.</p><div class="satir"><button data-sil>${silOnay ? "Eminim, hepsini sil" : "Sıfırla"}</button></div></div>`;
  }
};
$("pano").onclick = async e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.g) { const i = d.i === "" || d.i === undefined ? undefined : +d.i; return ({ oku, ayikla, coz, yaz: yazili, ot: otSok, karisik, prova })[d.g](i); }
  if (d.top) { S.secili = +d.top; topc(); }
  else if ("ad" in d) { S.ad = $("adi").value.trim() || "Pamuk"; hud(); soyle("Benim adım " + S.ad + "!"); scrollTo({ top: 0, behavior: "smooth" }); }
  else if ("ses" in d) S.ses = S.ses ? 0 : 1;
  else if (d.sen) S.sen = S.sen === +d.sen ? -1 : +d.sen;
  else if ("kopya" in d) {
    const t = "Tavşanın Bahçesi raporu, " + new Date().toLocaleDateString("tr-TR") + "\n" + KONU.map((k, i) => { const s = S.st[i] || [0, 0]; return `${k.ad}: ${s[1] ? "%" + Math.round(s[0] / s[1] * 100) + " (" + s[0] + "/" + s[1] + ")" : "çözülmedi"}, ${AD.filter(a => S.L[i] && S.L[i][a]).length}/4 adım`; }).join("\n") + `\nHata listesi: ${S.ot.length} soru`;
    try { await navigator.clipboard.writeText(t); b.textContent = "Kopyalandı"; } catch (x) { b.textContent = "Kopyalanamadı"; } return;
  }
  else if ("sil" in d) { if (!silOnay) { silOnay = 1; return pano(); } silOnay = 0; const n = S.n; S = bos(); S.n = n; S.ep = Date.now(); B.on = 0; gunKur(); ciz(); sek = "bugun"; }
  else return;
  kaydet(); pano();
};

/* ---------- görev ekranı ---------- */
let kazan = {};
function basla() { kazan = { su: 0 }; $("ev").inert = true; $("is").hidden = false; document.body.style.overflow = "hidden"; sayac(); }
function sayac() { $("damla").innerHTML = kazan.su ? svg(damla) + kazan.su : ""; }
const ilerle = p => $("ilr").style.width = p * 100 + "%";
function ekran(h) { $("alan").innerHTML = h; $("is").scrollTop = 0; }
function don() { $("is").hidden = true; $("ev").inert = false; document.body.style.overflow = ""; pano(); ciz(); scrollTo(0, 0); akis(); }
$("cik").onclick = don;
const ver = (k, n) => { S.pend[k] += n; if (k === "su") { kazan.su += n; sayac(); } };
function sonuc(b, alt, od, sus) {
  if (sus) od.push([svg(g("translate(0 20)", sus[1]), "-60 -62 120 92"), "Süs: " + sus[0]]);
  SES.hediye(); ilerle(1); kaydet();
  ekran(`<div class="soru" style="text-align:center"><svg viewBox="-60 -165 120 172" style="height:170px">${tavsan("nara")}</svg><h1>${b}</h1><p style="margin-top:6px;font-weight:700">${alt}</p><div class="odul">${od.map(o => `<div>${o[0]}${o[1]}</div>`).join("")}</div><button class="go alt" id="dn">Bahçede gör</button></div>`);
  $("dn").onclick = don; $("dn").focus({ preventScroll: true });
}
const yaprakAc = (i, k) => { const l = S.L[i] = S.L[i] || {}, ilk = !l[k]; l[k] = l[k] || gun(); return ilk; };

/* Oku */
function oku(i) {
  basla(); const K = KONU[i].k; let n = 0;
  const go = () => {
    ilerle(n / K.length); const k = K[n];
    ekran(`<div class="soru">${k[2] ? FIG[k[2]]() : ""}<div class="h">${k[0]}</div><p class="metin">${k[1]}</p></div><div class="satir" style="flex-wrap:nowrap">${n ? '<button id="gr">Geri</button>' : ""}<button id="il" class="go" style="flex:1">${n < K.length - 1 ? "Sonraki kart" : "Tohumları ek"}</button></div>`);
    if (n) $("gr").onclick = () => { n--; go(); };
    $("il").onclick = () => {
      if (++n < K.length) { SES.hop(); return go(); }
      const l = S.L[i] || {}, ay1 = l.sonOku !== gun(); yaprakAc(i, "oku"); S.L[i].sonOku = gun(); if (ay1) ver("tohum", 2);
      const s = gorevBitti("oku", i); sonuc("Kartlar tamam!", ay1 ? "Şimdi bu konuyu Ayıkla oyunuyla dene." : "Tekrar etmek akıllıca. Yeni tohum yarın.", ay1 ? [[IK.oku, "2 tohum"]] : [], s);
    };
  }; go();
}

/* Ayıkla */
function ayikla(i) {
  basla(); const O = KONU[i].o; let r = 0, ilk = 0, topl = O.reduce((a, o) => a + o.i.length, 0), yapilan = 0;
  const tur = () => {
    if (r >= O.length) {
      yaprakAc(i, "ayikla"); const yeni = !S.toplar.includes(i); if (yeni) { S.toplar.push(i); S.secili = i; } ver("top", 3);
      return sonuc("Hepsi yerini buldu!", `${topl} parçadan ${ilk} tanesi ilk denemede doğru.`, [[svg(g("translate(20 20)", top(i, 17))), yeni ? "Yeni top!" : "3 oyun"]], gorevBitti("ayikla", i));
    }
    const o = O[r]; o.t === "sira" ? sirala(o) : ayir(o);
  };
  const bas = o => `<h1 style="margin-bottom:14px">${o.ad}</h1>`;
  function ayir(o) {
    let q = kar(o.i.map(x => ({ x, h: 0 })));
    const go = () => {
      if (!q.length) { r++; return tur(); }
      ilerle(yapilan / topl); const p = q[0], dg = o.t === "es" ? p.x[1] : o.c[p.x[1]];
      const c = o.t === "es" ? kar([dg, ...kar([...new Set(o.i.map(z => z[1]))].filter(z => z !== dg)).slice(0, 3)]) : o.c;
      ekran(bas(o) + `<div class="soru"><div class="parca" id="pr">${p.x[0]}</div><div class="kutu ${c.length === 3 ? "uc" : ""}">${c.map(z => `<button>${z}</button>`).join("")}</div><div id="ac"></div></div>`);
      const bt = [...document.querySelectorAll(".kutu button")];
      bt.forEach(b => b.onclick = () => {
        if (b.textContent === dg) { b.classList.add("d"); SES.dogru(); bt.forEach(z => z.disabled = 1); if (!p.h) ilk++; yapilan++; q.shift(); setTimeout(go, 520); }
        else { b.classList.add("y"); b.disabled = 1; p.h = 1; SES.yanlis(); $("pr").classList.remove("titre"); void $("pr").offsetWidth; $("pr").classList.add("titre"); bt.forEach(z => { z.disabled = 1; if (z.textContent === dg) z.classList.add("d"); }); $("ac").innerHTML = `<div class="aci">Doğrusu <b>${dg}</b>. Birazdan yine sorulacak.</div><button class="go alt">Devam</button>`; $("ac").lastChild.onclick = () => { q.push(q.shift()); go(); }; }
      });
    }; go();
  }
  function sirala(o) {
    let n = 0, h = 0; const s = kar(o.i.map((_, j) => j));
    ekran(bas(o) + `<div class="soru"><div class="sirala">${s.map(j => `<button data-j="${j}">${o.ay ? svg(g("translate(24 24)", ay(j / 8, 20)), "0 0 48 48") : ""}<span>${o.ay ? "&nbsp;" : o.i[j]}</span></button>`).join("")}</div><div class="aci" id="ip">Sırayla dokun. İlk hangisi?</div></div>`);
    document.querySelectorAll(".sirala button").forEach(b => b.onclick = () => {
      if (+b.dataset.j === n) { b.classList.add("d"); b.disabled = 1; b.lastChild.textContent = (n + 1) + ". " + o.i[n]; SES.dogru(); if (!h) ilk++; h = 0; n++; yapilan++; ilerle(yapilan / topl); $("ip").textContent = n < o.i.length ? "Güzel! Sıradaki?" : "Sıra tamam!"; if (n === o.i.length) setTimeout(() => { r++; tur(); }, 1300); }
      else { h = 1; SES.yanlis(); b.classList.remove("titre"); void b.offsetWidth; b.classList.add("titre"); $("ip").textContent = o.ay ? "Işık sağdan büyür, sonra yine sağdan azalır. Tekrar bak!" : "Bu değil. Küçükten büyüğe düşün!"; }
    });
  }
  tur();
}

/* Çöz: sorular */
const URET = {
  evre: { n: 12, f(p) {
    if (p < 8) return { s: "Resimdeki Ay hangi evrededir?", f: `<svg class="fig" style="max-height:170px;background:#1b2358;border-radius:18px" viewBox="-90 -60 180 120">${ay(p / 8, 42)}</svg>`, d: EVRE[p], c: [EVRE[p], ...kar(["Yeni Ay", "Hilal", "İlk Dördün", "Şişkin Ay", "Dolunay", "Son Dördün"].filter(x => x !== EVRE[p] && !(p === 2 && x === "Son Dördün") && !(p === 6 && x === "İlk Dördün"))).slice(0, p === 2 || p === 6 ? 2 : 3), ...(p === 2 ? ["Son Dördün"] : p === 6 ? ["İlk Dördün"] : [])], a: p === 0 ? "Bize karanlık yüzü bakıyor: Yeni Ay." : p === 4 ? "Aydınlık yüzün tamamı görünüyor: Dolunay." : p === 2 ? "Sağ yarısı aydınlık: İlk Dördün." : p === 6 ? "Sol yarısı aydınlık: Son Dördün." : p % 8 === 1 || p === 7 ? "Yarısından azı, ince bir dilim aydınlık: Hilal." : "Yarısından çoğu aydınlık ama tam değil: Şişkin Ay." };
    const k = (p - 8) * 2, z = (k + 2) % 8; return { s: "Bu gece Ay böyle görünüyor. Yaklaşık bir hafta sonra hangi ana evre olur?", f: `<svg class="fig" style="max-height:170px;background:#1b2358;border-radius:18px" viewBox="-90 -60 180 120">${ay(k / 8, 42)}</svg>`, d: EVRE[z], c: [0, 2, 4, 6].map(x => EVRE[x]), a: `Bu evre ${EVRE[k]}. Bir hafta sonraki ana evre ${EVRE[z]}.` };
  } },
  dina: { n: 9, f(p) { const N = p + 1; return { s: "Dinamometre kaç newton gösteriyor?", f: FIG.dina(N), d: N + " N", c: [N + " N", ...kar([N - 1, N + 1, N + 2, N > 2 ? N - 2 : N + 3]).filter(x => x >= 0).slice(0, 3).map(x => x + " N")], a: `Gösterge ${N} çizgisinde. Birimi newton (N).` }; } },
  aykutle: { n: 12, f(p) { const n = p % 6 + 1, m = n * 6; return p < 6 ? { s: `Dünya'da kütlesi ${m} kg, ağırlığı yaklaşık ${m * 10} N olan bir uzay çantası Ay'a götürülüyor. Ay'daki ağırlığı yaklaşık kaç N olur?`, d: n * 10 + " N", c: [n * 10 + " N", m * 10 + " N", m * 60 + " N", n + " N"], a: `Ağırlık yaklaşık altıda bire iner: ${m * 10} ÷ 6 = ${n * 10} N.` } : { s: `Dünya'da kütlesi ${m} kg, ağırlığı yaklaşık ${m * 10} N olan bir uzay çantası Ay'a götürülüyor. Ay'daki KÜTLESİ kaç kg olur?`, d: m + " kg", c: [m + " kg", n + " kg", m * 6 + " kg", n * 10 + " kg"], a: "Kütle madde miktarıdır, her yerde aynı kalır." }; } }
};
function getir(id) {
  const [a, b] = id.split("."), i = +a, K = KONU[i]; if (!K) return null;
  if (b[0] === "g") { const u = URET[K.g]; if (!u) return null; const q = u.f(+b.slice(1)); return { id, i, s: q.s, f: q.f, d: q.d, c: q.c, a: q.a }; }
  const q = K.q[b]; return q ? { id, i, s: q[0], d: q[1], c: q.slice(1, 5), a: q[5] } : null;
}
const secSoru = (i, n) => {
  const K = KONU[i], h = kar(K.q.map((_, j) => i + "." + j)).sort((a, b) => (S.q[a] || 0) - (S.q[b] || 0)); const u = [];
  if (K.g) { const m = kar([...Array(URET[K.g].n).keys()].map(p => i + ".g" + p)).sort((a, b) => (S.q[a] || 0) - (S.q[b] || 0)); u.push(m[0]); if (n > 5) u.push(m[1]); }
  return kar(u.concat(h.slice(0, n - u.length)));
};
function test(ids, bit) {
  basla(); let n = 0, d = 0; const go = () => {
    if (n >= ids.length) return bit(d, ids.length);
    const q = getir(ids[n]); if (!q) { n++; return go(); }
    ilerle(n / ids.length); const c = kar(q.c);
    ekran(`<div class="soru">${q.f || ""}<div class="h">${q.s}</div><div class="sec">${c.map(x => `<button>${x}</button>`).join("")}</div><div id="ac"></div></div>`);
    const bt = [...document.querySelectorAll(".sec button")];
    bt.forEach((b, j) => b.onclick = () => {
      const ok = c[j] === q.d; bt.forEach((z, k) => { z.disabled = 1; if (c[k] === q.d) z.classList.add("d"); }); if (!ok) b.classList.add("y");
      const s = S.st[q.i] = S.st[q.i] || [0, 0]; s[1]++; let ek = "";
      if (ok) { d++; s[0]++; S.q[q.id] = (S.q[q.id] || 0) + 1; ver("su", 1); SES.dogru(); const w = S.ot.indexOf(q.id); if (w >= 0) { S.ot.splice(w, 1); ver("nese", 1); ek = " Bir yabani ot söküldü!"; } }
      else { S.q[q.id] = 0; if (!S.ot.includes(q.id)) S.ot.push(q.id); SES.yanlis(); ek = " Bu soru bahçede yabani ot oldu, sonra sökersin."; }
      kaydet(); $("ac").innerHTML = `<div class="aci"><b>${ok ? sec1(["Doğru!", "Harika!", "Tam isabet!"]) : "Doğrusu yeşil olan."}</b> ${q.a}${ek}</div><button class="go alt">Devam</button>`;
      $("ac").lastChild.onclick = () => { n++; go(); }; $("ac").scrollIntoView({ block: "end", behavior: RM ? "auto" : "smooth" });
    });
  }; go();
}
const suO = () => kazan.su ? [[IK.coz, kazan.su + " damla"]] : [];
function coz(i) { test(secSoru(i, 6), (d, n) => {
  const gec = d >= 4; let s = null; const o = []; if (d === n) ver("su", 2); ver("tohum", 1); o.push(...suO(), [IK.oku, "1 tohum"]);
  if (gec) { yaprakAc(i, "coz"); s = gorevBitti("coz", i); }
  sonuc(d === n ? "Altıda altı!" : gec ? "Yaprak kazandın!" : "Biraz daha çalışalım", d === n ? "Hepsi doğru, 2 damla da armağan." : gec ? `${n} soruda ${d} doğru.` : `${n} soruda ${d} doğru. Yaprak için 4 doğru gerekiyor; kartlara bakıp yeniden dene.`, o, s);
}); }
function karisik() {
  const h = []; KONU.forEach((k, i) => secSoru(i, 3).forEach(x => h.push(x)));
  const ok = kar(h).sort((a, b) => (S.L[+b.split(".")[0]] ? 1 : 0) - (S.L[+a.split(".")[0]] ? 1 : 0)).slice(0, 8);
  test(ok, (d, n) => { ver("tohum", 1); const s = gorevBitti("karisik"); sonuc("Karışık tur bitti!", `${n} soruda ${d} doğru.`, [...suO(), [IK.oku, "1 tohum"]], s); });
}
function otSok() {
  if (!S.ot.length) return soyle("Hiç yabani ot yok. Bahçen tertemiz!"); const n0 = S.ot.length;
  test(kar(S.ot).slice(0, 6), () => { const k = n0 - S.ot.length, s = gorevBitti("ot"); sonuc(k ? k + " ot söküldü!" : "Otlar inatçı çıktı", S.ot.length ? "Kalan ot: " + S.ot.length + ". Açıklamaları okuyup yeniden dene." : "Bahçe tertemiz!", [...suO(), ...(k ? [[IK.yaz, k + " kalp"]] : [])], s); });
}

/* Yaz: açık uçlu */
function yazdir(ids, bit) {
  basla(); let n = 0; const P = []; const go = () => {
    if (n >= ids.length) return bit(P);
    const id = ids[n], [a, b] = id.split("."), q = KONU[a].y[b], t0 = taslak[id] || ""; ilerle(n / ids.length);
    ekran(`<div class="soru"><div class="h">${q[0]}</div><textarea id="cv" rows="5" placeholder="Cevabını buraya yaz" aria-label="Cevabın">${esc(t0)}</textarea><div id="ac"><button class="go alt" id="gs">Cevabı karşılaştır</button><button class="alt" id="df">Defterime yazdım</button></div></div>`);
    $("cv").oninput = e => { taslak[id] = e.target.value; try { localStorage.setItem(KEY + "-t", JSON.stringify(taslak)); } catch (x) {} };
    const kars = y => {
      $("cv").readOnly = true;
      $("ac").innerHTML = `<div class="aci"><b>Cevabında bunlar var mı?</b> Olanları işaretle. Aynı sözcükler olması gerekmez.</div>${q[1].map((m, j) => `<label class="tik"><input type="checkbox" id="m${j}"><span>${m}</span></label>`).join("")}<button class="go alt">Devam</button>`;
      $("ac").lastChild.onclick = () => { const p = q[1].filter((_, j) => $("m" + j).checked).length; S.cvp[id] = { y, p, t: Date.now() }; delete taslak[id]; try { localStorage.setItem(KEY + "-t", JSON.stringify(taslak)); } catch (x) {} P.push(p / q[1].length); ver("su", 1); SES.dogru(); kaydet(); n++; go(); };
    };
    $("gs").onclick = () => { const v = $("cv").value.trim(); if (v.length < 8) { $("cv").focus(); $("gs").textContent = "Önce birkaç sözcük yaz"; return; } kars(v); };
    $("df").onclick = () => kars("");
  }; go();
}
let taslak = {}; try { taslak = JSON.parse(localStorage.getItem(KEY + "-t")) || {}; } catch (e) {}
const secYazi = (i, n) => kar(KONU[i].y.map((_, j) => i + "." + j)).sort((a, b) => (S.cvp[a] ? S.cvp[a].t : 0) - (S.cvp[b] ? S.cvp[b].t : 0)).slice(0, n);
const yuz = P => Math.round(P.reduce((a, b) => a + b, 0) / P.length * 100);
function yazili(i) { yazdir(secYazi(i, 3), P => { yaprakAc(i, "yaz"); ver("nese", 2); const s = gorevBitti("yaz", i); sonuc("Kalemine sağlık!", `Kendi puanın: 100 üzerinden ${yuz(P)}.`, [[IK.yaz, "2 kalp"], ...suO()], s); }); }
function prova() {
  const s0 = S.sen < 0 ? Math.random() * 5 | 0 : S.sen, ids = SENARYO[s0].flatMap((n, i) => n ? secYazi(i, n) : []);
  yazdir(ids, P => { const p = yuz(P); S.prova.push({ d: gun(), s: s0 + 1, p }); ver("nese", 5); ver("tohum", 2); const s = gorevBitti("prova"); sonuc("Prova bitti!", `Senaryo ${s0 + 1}, kendi puanın: 100 üzerinden ${p}.`, [[IK.yaz, "5 kalp"], [IK.oku, "2 tohum"], ...suO()], s); });
}

/* ---------- kart çizimleri ---------- */
const yz = (x, y, t, b = 13, a = "middle", c = "#38190a") => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${b}" font-weight="800" fill="${c}" font-family="Nunito,sans-serif">${t}</text>`;
const fg = (w, h, ic, gece) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="Konu çizimi">${gece ? `<rect width="${w}" height="${h}" rx="16" fill="#1b2358"/>` : ""}${ic}</svg>`;
const B1 = "#fff3c4";
const FIG = {
  gunes: () => fg(320, 180, g("translate(105 92)", [...Array(12)].map((_, i) => `<path d="M-9-72L0-86L9-72Z" fill="#ffb300" transform="rotate(${i * 30})"/>`).join("") + `<circle r="70" fill="#ffd23f"/><path d="M0 0L0-70A70 70 0 0 1 60.6 35Z" fill="#ffb300"/><path d="M0 0L0-48A48 48 0 0 1 41.6 24Z" fill="#ff8420"/><path d="M0 0L0-24A24 24 0 0 1 20.8 12Z" fill="#fff"/><ellipse cx="-34" cy="-14" rx="7" ry="4" fill="#b45b12"/><ellipse cx="-22" cy="22" rx="5" ry="3" fill="#b45b12"/>`) + `<path d="M112 84L200 60M140 72L200 92M176 100L200 124M88 118L200 156" stroke="#fff" stroke-width="2"/>` + yz(206, 64, "Çekirdek", 14, "start", B1) + yz(206, 96, "İç katmanlar", 14, "start", B1) + yz(206, 128, "Işık saçan yüzey", 14, "start", B1) + yz(206, 160, "Güneş lekesi", 14, "start", B1), 1),
  ay: () => fg(320, 160, `<circle cx="34" cy="80" r="26" fill="#ffd23f"/>` + `<path d="M70 66H190M70 92H190" stroke="#ffd23f" stroke-width="4" stroke-dasharray="9 7"/>` + `<circle cx="232" cy="80" r="42" fill="#d9d3c0"/><g fill="#b5ad97"><circle cx="218" cy="66" r="9"/><circle cx="246" cy="88" r="12"/><circle cx="222" cy="100" r="6"/><circle cx="250" cy="58" r="5"/></g>` + yz(34, 128, "Güneş", 14, "middle", B1) + yz(130, 54, "Gelen ışık", 14, "middle", B1) + yz(232, 146, "Ay: ışığı yansıtır", 14, "middle", B1), 1),
  evreler: () => fg(340, 300, `<circle cx="160" cy="150" r="98" fill="none" stroke="#6b7bd0" stroke-width="2" stroke-dasharray="5 6"/><circle cx="160" cy="150" r="24" fill="#35b5e9"/><path d="M148 140q10-10 17 0q-4 12-12 8zM162 158q9-5 12 1q-5 9-11 5z" fill="#4cbb52"/><path d="M340 60Q318 150 340 240Z" fill="#ffd23f"/>` + yz(326, 262, "Güneş", 13, "end", B1) + EVRE.map((e, i) => { const a = -i * Math.PI / 4, x = 160 + 98 * Math.cos(a), y = 150 + 98 * Math.sin(a); return g(`translate(${x} ${y})`, ay(i / 8, 17)) + yz(x, y + 32, e, 13, "middle", B1); }).join(""), 1),
  dordun: () => fg(320, 150, g("translate(90 64)", ay(.25, 44)) + g("translate(230 64)", ay(.75, 44)) + yz(90, 134, "İlk Dördün: sağ", 14, "middle", B1) + yz(230, 134, "Son Dördün: sol", 14, "middle", B1), 1),
  boy: () => fg(320, 160, `<path d="M0 0H70Q132 80 70 160H0Z" fill="#ffd23f"/>` + yz(48, 86, "Güneş", 17) + `<circle cx="180" cy="72" r="28" fill="#35b5e9"/><path d="M164 62q14-14 24 0q-6 16-17 11zM184 82q12-6 15 2q-7 11-14 6z" fill="#4cbb52"/><circle cx="262" cy="72" r="7" fill="#d9d3c0"/>` + yz(180, 126, "Dünya", 14, "middle", B1) + yz(262, 126, "Ay", 14, "middle", B1) + yz(222, 148, "Dünya'nın çapı ≈ 4 Ay", 13, "middle", B1), 1),
  yorunge: () => fg(320, 190, `<ellipse cx="150" cy="92" rx="122" ry="66" fill="none" stroke="#6b7bd0" stroke-width="2" stroke-dasharray="6 6"/><circle cx="150" cy="92" r="30" fill="#ffd23f"/><circle cx="262" cy="70" r="32" fill="none" stroke="#fff8" stroke-width="2" stroke-dasharray="3 4"/><circle cx="262" cy="70" r="13" fill="#35b5e9"/><circle cx="285" cy="47" r="5.5" fill="#d9d3c0"/><path d="M60 40l-12 14l17-1z" fill="#6b7bd0"/>` + yz(150, 97, "Güneş", 14) + yz(262, 120, "Dünya", 13, "middle", B1) + yz(296, 36, "Ay", 13, "middle", B1) + yz(150, 182, "Dolanma yönü: saat yönünün tersi", 14, "middle", B1), 1),
  dina: (N = 4) => { const y = v => 48 + v * 12, u = y(N); let s = `<path d="M150 14a9 9 0 1 1 12 8v8" stroke="#7a5238" stroke-width="4" fill="none"/><rect x="118" y="30" width="86" height="148" rx="13" fill="#fff" stroke="#7a5238" stroke-width="4"/>`; for (let v = 0; v <= 10; v++) s += `<path d="M${v % 5 ? 178 : 170} ${y(v)}H194" stroke="#38190a" stroke-width="2"/>` + yz(214, y(v) + 5, v, 13, "start"); let z = `M142 34`; for (let k = 0; k < 12; k++) z += `L${k % 2 ? 131 : 153} ${36 + (u - 38) * (k + .5) / 12}`; s += `<path d="${z}L142 ${u}" stroke="#5564ad" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M130 ${u}H176" stroke="#e8413c" stroke-width="4"/><path d="M142 ${u}V192" stroke="#7a5238" stroke-width="3"/><rect x="122" y="190" width="40" height="26" rx="6" fill="#ff8420"/>` + yz(238, y(5) + 5, "newton (N)", 14, "start"); return fg(330, 222, s); },
  tarti: () => { const c = (x, ad, r, kg, n, u, f) => `<rect x="${x}" width="150" height="190" rx="16" fill="${f}"/><path d="M${x} 150Q${x + 75} 136 ${x + 150} 150V174Q${x + 150} 190 ${x + 134} 190H${x + 16}Q${x} 190 ${x} 174Z" fill="${r}"/>` + g(`translate(${x + 46} 146) scale(.5)`, tavsan("")) + `<path d="M${x + 112} 70V${70 + u}" stroke="#e8413c" stroke-width="7"/><path d="M${x + 102} ${68 + u}H${x + 122}L${x + 112} ${84 + u}Z" fill="#e8413c"/>` + yz(x + 75, 22, ad, 16, "middle", "#fff") + yz(x + 75, 44, "Kütle: " + kg, 14, "middle", "#fff") + yz(x + 75, 178, "Ağırlık: " + n, 14, "middle", "#fff"); return fg(320, 190, c(4, "Dünya", "#2f7d3c", "6 kg", "60 N", 52, "#1f6fa8") + c(166, "Ay", "#6d6a78", "6 kg", "10 N", 9, "#1b2358")); },
  surt: () => fg(320, 150, `<rect x="110" y="42" width="90" height="62" rx="8" fill="#c98343"/><path d="M110 64H200M146 42V104" stroke="#a8652a" stroke-width="3"/><path d="M0 104l8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6V122H0Z" fill="#7a5238"/><path d="M208 66H270" stroke="#2f9446" stroke-width="8"/><path d="M266 52L290 66L266 80Z" fill="#2f9446"/><path d="M102 92H52" stroke="#e8413c" stroke-width="8"/><path d="M56 78L32 92L56 106Z" fill="#e8413c"/>` + yz(248, 40, "Hareket", 15) + yz(56, 66, "Sürtünme", 15) + yz(160, 143, "Pürüzlü yüzey", 14)),
  hucre: () => fg(340, 262, `<rect x="6" y="34" width="156" height="166" rx="12" fill="#2f9446"/><rect x="15" y="43" width="138" height="148" rx="8" fill="#c9edb0"/><rect x="42" y="64" width="78" height="76" rx="20" fill="#9fdcf2"/><circle cx="126" cy="165" r="17" fill="#a05cd6"/><g fill="#3fae4c"><ellipse cx="31" cy="90" rx="8" ry="13"/><ellipse cx="136" cy="86" rx="8" ry="13"/><ellipse cx="44" cy="164" rx="14" ry="8"/></g><ellipse cx="86" cy="170" rx="13" ry="7" fill="#ff8420"/><ellipse cx="254" cy="117" rx="80" ry="82" fill="#ff8fa8"/><ellipse cx="254" cy="117" rx="75" ry="77" fill="#ffe0e6"/><circle cx="258" cy="116" r="22" fill="#a05cd6"/><g fill="#9fdcf2"><circle cx="212" cy="88" r="9"/><circle cx="294" cy="80" r="8"/><circle cx="296" cy="154" r="9"/></g><g fill="#ff8420"><ellipse cx="222" cy="150" rx="13" ry="7"/><ellipse cx="256" cy="64" rx="13" ry="7"/></g>` + yz(84, 22, "Bitki hücresi", 16) + yz(254, 22, "Hayvan hücresi", 16) + [["#2f9446", "Hücre duvarı"], ["#3fae4c", "Kloroplast"], ["#9fdcf2", "Koful"], ["#a05cd6", "Çekirdek"], ["#ff8420", "Mitokondri"], ["#ff8fa8", "Hücre zarı"]].map((q, i) => { const x = 12 + i % 3 * 112, y = 224 + (i / 3 | 0) * 24; return `<rect x="${x}" y="${y - 11}" width="13" height="13" rx="4" fill="${q[0]}"/>` + yz(x + 18, y, q[1], 13, "start"); }).join("")),
  zincir: () => fg(330, 180, ["Hücre", "Doku", "Organ", "Sistem", "Organizma"].map((t, i) => { const x = 30 + i * 66, y = 150 - i * 22; return `<path d="M${x - 30} ${y + 8}h62V180h-62z" fill="${["#ffd23f", "#ffb84a", "#ff9d4d", "#ff8420", "#ec6a0c"][i]}"/>` + yz(x + 1, 174, t, 12); }).join("") + `<circle cx="30" cy="141" r="10" fill="#ff8fa8"/><circle cx="30" cy="141" r="4" fill="#a05cd6"/>` + g("translate(96 116)", [[-9, -9], [9, -9], [-9, 9], [9, 9]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="9" fill="#ff8fa8"/><circle cx="${q[0]}" cy="${q[1]}" r="3.5" fill="#a05cd6"/>`).join("")) + `<path d="M162 106C134 86 150 68 162 80C174 68 190 86 162 106Z" fill="#e8413c"/>` + `<path d="M228 86C208 71 219 58 228 66C237 58 248 71 228 86ZM228 62V42M218 62Q206 50 212 38M238 62Q250 50 244 38" fill="#e8413c" stroke="#e8413c" stroke-width="3" fill-rule="nonzero"/>` + g("translate(294 68) scale(.42)", tavsan(""))),
  kemik: () => { const k = (x, y, l, r) => g(`translate(${x} ${y}) rotate(${r})`, `<path d="M${-l} 0H${l}" stroke="#e3cfa9" stroke-width="13"/><g fill="#e3cfa9"><circle cx="${-l}" cy="-7" r="9"/><circle cx="${-l}" cy="7" r="9"/><circle cx="${l}" cy="-7" r="9"/><circle cx="${l}" cy="7" r="9"/></g>`); return fg(330, 160, k(56, 68, 34, -60) + `<g fill="#e3cfa9"><circle cx="150" cy="56" r="13"/><circle cx="176" cy="54" r="12"/><circle cx="156" cy="82" r="12"/><circle cx="182" cy="80" r="14"/></g><path d="M236 62Q238 22 276 22Q314 22 314 62Q314 80 302 84V104H252V84Q236 80 236 62Z" fill="#e3cfa9"/><circle cx="262" cy="64" r="9" fill="#38190a"/><circle cx="290" cy="64" r="9" fill="#38190a"/><path d="M264 92V104M276 92V104M288 92V104" stroke="#38190a" stroke-width="2"/>` + yz(56, 134, "Uzun", 16) + yz(56, 152, "kol, bacak", 13) + yz(166, 134, "Kısa", 16) + yz(166, 152, "el, ayak bileği", 13) + yz(276, 134, "Yassı", 16) + yz(276, 152, "kafatası, kaburga", 13)); }
};

/* ---------- açılış ---------- */
gunKur(); T.x = 100; if (S.top) B.on = 1; ciz(); pano();
const ro = new ResizeObserver(() => { if (!mesgul) ciz(); }); ro.observe($("sahne"));
setTimeout(() => { if (S.pend.su || S.pend.tohum || S.pend.top) akis(); else if (!S.gunler.length) soyle("Merhaba, ben " + S.ad + "! Karnım aç. Olgun havuca dokunur musun?"); }, 900);
setInterval(() => { if (!mesgul && $("is").hidden && !document.hidden && !RM && Math.random() < .6) yap(async () => { await hop(Math.max(48, Math.min(bx - 44, T.x + (Math.random() - .5) * 90)), 18, 300); }); }, 5200);
document.addEventListener("visibilitychange", () => { if (!document.hidden) { const d = S.day && S.day.d; gunKur(); if (d !== S.day.d) { kaydet(); if ($("is").hidden) pano(); } } else bulut(); });
}

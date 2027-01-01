/* Oyuncu girişi: her oyuncunun kaydı bu tarayıcıda ayrı tutulur. Sunucuya veri gönderilmez. */
{
const LK = "tavsan-oyuncular", AK = "tavsan-aktif", el = document.getElementById("giris");
let L = []; try { L = JSON.parse(localStorage.getItem(LK)) || []; } catch (e) {}
const yaz = () => { try { localStorage.setItem(LK, JSON.stringify(L)); } catch (e) {} };
const ekle = (p, tag, txt, cls) => { const x = document.createElement(tag); if (txt) x.textContent = txt; if (cls) x.className = cls; p.append(x); return x; };
let sil = null, duzen = false;
function ac(o) {
  try { sessionStorage.setItem(AK, o.id); } catch (e) {}
  window.OYUNCU = o.id; el.hidden = true; document.getElementById("ev").inert = false;
  const alt = ekle(document.querySelector("#ev > .wrap"), "div", "", "oyuncu"); ekle(alt, "span", "Oynayan: " + o.ad);
  ekle(alt, "button", "Oyuncu değiştir").onclick = () => { try { sessionStorage.removeItem(AK); } catch (e) {} location.reload(); };
  const s = document.createElement("script"); s.src = "oyun.js"; document.body.append(s);
}
function ciz() {
  const k = document.getElementById("liste"); k.textContent = "";
  L.forEach(o => {
    const r = ekle(k, "div", "", "oy"); ekle(r, "button", o.ad, "go").onclick = () => ac(o);
    if (duzen) ekle(r, "button", sil === o.id ? "Eminim, sil" : "Sil").onclick = () => {
      if (sil !== o.id) { sil = o.id; return ciz(); }
      L = L.filter(z => z.id !== o.id); try { localStorage.removeItem("tavsan-v1-" + o.id); localStorage.removeItem("tavsan-v1-" + o.id + "-t"); } catch (e) {} sil = null; yaz(); ciz();
    };
  });
  const d = document.getElementById("duzen"); d.hidden = !L.length; d.textContent = duzen ? "Bitti" : "Oyuncu sil"; d.onclick = () => { duzen = !duzen; sil = null; ciz(); };
}
document.getElementById("yeni").onsubmit = e => {
  e.preventDefault(); const i = document.getElementById("oad"), ad = i.value.trim(); if (!ad) return i.focus();
  const o = { id: Date.now().toString(36), ad }; L.push(o); yaz(); ac(o);
};
let a = null; try { a = sessionStorage.getItem(AK); } catch (e) {}
const o = L.find(z => z.id === a); document.getElementById("ev").inert = true; o ? ac(o) : ciz();
}

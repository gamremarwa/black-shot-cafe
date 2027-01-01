/* Black Shot Café - صفحة الطلب
   المنيو والأسعار والإعدادات بتنعدل من لوحة التحكم: /admin
   (نسخة احتياطية للمنيو بملف data/menu.json) */
(async () => {
let DATA;
try {
  const r = await fetch("/api/menu", { cache: "no-store" });
  if (!r.ok) throw 0;
  DATA = await r.json();
} catch (e) {
  DATA = await (await fetch("data/menu.json", { cache: "no-cache" })).json();
}
const SET = DATA.settings || {};
const CATS = DATA.categories.filter(c => DATA.items.some(i => i.cat === c.id && i.available !== false));
const ITEMS = DATA.items.filter(i => i.available !== false && CATS.some(c => c.id === i.cat));
const DELIVERY = Object.fromEntries((SET.delivery || []).map(d => [d.id, d]));
const WHATSAPP_NUMBER = SET.whatsapp || "";
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
/* ---------- apply settings & theme ---------- */
{
  const r = document.documentElement.style, t = SET.theme || {};
  if (t.accent) { r.setProperty("--or", t.accent); r.setProperty("--or2", t.accent); r.setProperty("--orSoft", `color-mix(in srgb, ${t.accent} 14%, white)`); }
  if (t.ink) r.setProperty("--ink", t.ink);
  if (t.bg) r.setProperty("--bg", t.bg);
  const txt = (sel, v) => { const el = $(sel); if (el && v != null) el.textContent = v; };
  txt("#hBadge", SET.heroBadge); txt("#hTitle", SET.heroTitle); txt("#hAccent", SET.heroAccent); txt("#hText", SET.heroText); txt("#hNote", SET.deliveryNote); txt("#dNote", SET.deliveryNote);
  $("#hDelivery").innerHTML = (SET.delivery || []).map(d => `<div><b>₪${d.fee}</b><span>${esc(d.label)}</span></div>`).join("");
  $("#fDelivery").textContent = (SET.delivery || []).map(d => `${d.label} ₪${d.fee}`).join(" • ");
  if (SET.instagram) document.querySelectorAll(".ig").forEach(a => a.href = SET.instagram);
  if (SET.open === false) { const b = $("#closed"); b.textContent = SET.closedText || "المحل مسكّر حالياً"; b.hidden = false; }
  if (SET.name) document.title = SET.name + " | اطلب أونلاين";
}
const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const catName = id => CATS.find(c => c.id === id).name;
const priceTxt = it => it.opts.length > 1 && it.opts.length <= 3 && it.opts.every(o => o.label.length <= 6)
  ? it.opts.map(o => `<span class="pr"><small>${esc(o.label)}</small>₪${o.price}</span>`).join("")
  : `<span class="pr">${it.opts.length > 1 ? "<small>من</small>" : ""}₪${Math.min(...it.opts.map(o => o.price))}</span>`;

/* ---------- render menu ---------- */
const menu = $("#menu"), cats = $("#cats");
cats.innerHTML = CATS.map(c => `<a href="#c-${c.id}" data-c="${c.id}"><span>${c.emoji}</span>${c.name}</a>`).join("");
menu.innerHTML = CATS.map(c => {
  const its = ITEMS.filter(i => i.cat === c.id);
  return `<section class="cat" id="c-${c.id}" data-c="${c.id}">
    <div class="cat-h"><h2><span>${c.emoji}</span>${c.name}</h2><small>${its.length} صنف</small></div>
    <div class="grid">${its.map(card).join("")}</div></section>`;
}).join("") + `<p class="empty" id="empty" hidden>ما لقينا أصناف بهالاسم 🤔</p>`;

function card(it) {
  return `<article class="card" data-id="${it.id}" data-n="${esc(it.name)} ${esc(catName(it.cat))}">
    <button class="ph" data-open="${it.id}" aria-label="تفاصيل ${esc(it.name)}"><img loading="lazy" src="${it.img}" alt="${esc(it.name)}"><span class="info">ⓘ المكونات</span></button>
    <div class="cb">
      <h3>${esc(it.name)}</h3>
      <div class="prices">${priceTxt(it)}</div>
    </div>
    <button class="add" data-open="${it.id}" aria-label="أضف ${esc(it.name)}"><span>+</span><em>أضف</em></button>
  </article>`;
}

/* ---------- search ---------- */
$("#q").addEventListener("input", e => {
  const q = e.target.value.trim();
  let any = false;
  document.querySelectorAll(".cat").forEach(sec => {
    let n = 0;
    sec.querySelectorAll(".card").forEach(c => { const ok = !q || c.dataset.n.includes(q); c.hidden = !ok; if (ok) n++; });
    sec.hidden = !n; if (n) any = true;
  });
  $("#empty").hidden = any;
});

/* ---------- category spy ---------- */
const links = [...cats.querySelectorAll("a")];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  links.forEach(a => {
    const on = a.dataset.c === e.target.dataset.c;
    a.classList.toggle("on", on);
    if (on) a.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  });
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll(".cat").forEach(s => spy.observe(s));

/* ---------- cart state ---------- */
let cart = [];
try { cart = JSON.parse(localStorage.getItem("bs-cart2") || "[]").filter(l => byId[l.id]); } catch (e) { cart = []; }
const save = () => { try { localStorage.setItem("bs-cart2", JSON.stringify(cart)); } catch (e) {} };
const optOf = l => byId[l.id].opts.find(o => o.label === l.k) || byId[l.id].opts[0];
const lineTotal = l => optOf(l).price * l.qty;
const subtotal = () => cart.reduce((s, l) => s + lineTotal(l), 0);
const count = () => cart.reduce((s, l) => s + l.qty, 0);

/* ---------- item sheet ---------- */
const sheet = document.createElement("div");
sheet.className = "sheet"; sheet.hidden = true;
sheet.innerHTML = `<div class="sh-card" role="dialog" aria-modal="true" aria-labelledby="shName">
  <button class="x sh-x" aria-label="إغلاق">✕</button>
  <div class="sh-img"><img alt=""></div>
  <div class="sh-b">
    <p class="sh-cat"></p><h2 id="shName"></h2><p class="sh-desc"></p>
    <div class="sh-opts"></div>
    <label class="f"><span>ملاحظة على الصنف (حساسية، بدون سكر…)</span><input class="sh-note" maxlength="120" placeholder="اختياري"></label>
    <div class="sh-foot">
      <div class="qty"><button data-q="1" aria-label="زيادة">+</button><b class="sh-q">1</b><button data-q="-1" aria-label="تقليل">−</button></div>
      <button class="sh-add">أضف للسلة • <b class="sh-p"></b></button>
    </div>
  </div></div>`;
document.body.appendChild(sheet);
let cur = null, curK = "", curQ = 1;
function openItem(id) {
  cur = byId[id]; curK = cur.opts[0].label; curQ = 1;
  sheet.querySelector(".sh-img img").src = cur.img;
  sheet.querySelector(".sh-img img").alt = cur.name;
  sheet.querySelector(".sh-cat").textContent = catName(cur.cat);
  sheet.querySelector("#shName").textContent = cur.name;
  sheet.querySelector(".sh-desc").textContent = cur.desc;
  sheet.querySelector(".sh-note").value = "";
  const o = sheet.querySelector(".sh-opts");
  o.hidden = cur.opts.length < 2;
  o.innerHTML = cur.opts.length < 2 ? "" : `<span class="f-lbl">اختر الحجم أو النوع</span><div class="opts">` +
    cur.opts.map((op, i) => `<label><input type="radio" name="opt" value="${esc(op.label)}" ${i ? "" : "checked"}><span><em>${esc(op.label)}</em><small>₪${op.price}</small></span></label>`).join("") + `</div>`;
  updSheet(); sheet.hidden = false; document.body.classList.add("lock");
  setTimeout(() => sheet.classList.add("in"), 20);
}
function updSheet() {
  sheet.querySelector(".sh-q").textContent = curQ;
  sheet.querySelector(".sh-p").textContent = "₪" + (cur.opts.find(o => o.label === curK).price * curQ);
}
function closeSheet() { sheet.classList.remove("in"); setTimeout(() => { sheet.hidden = true; if (!drawerOpen) document.body.classList.remove("lock"); }, 220); }
sheet.addEventListener("click", e => {
  if (e.target === sheet || e.target.closest(".sh-x")) return closeSheet();
  const q = e.target.closest("[data-q]");
  if (q) { curQ = Math.max(1, Math.min(50, curQ + +q.dataset.q)); updSheet(); }
  if (e.target.closest(".sh-add")) {
    const note = sheet.querySelector(".sh-note").value.trim();
    const ex = cart.find(l => l.id === cur.id && l.k === curK && (l.note || "") === note);
    if (ex) ex.qty += curQ; else cart.push({ id: cur.id, k: curK, qty: curQ, note });
    save(); renderCart(); closeSheet(); toast(`انضاف ${curQ} × ${cur.name} للسلة ✓`);
  }
});
sheet.addEventListener("change", e => { if (e.target.name === "opt") { curK = e.target.value; updSheet(); } });
menu.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (b) openItem(b.dataset.open); });

/* ---------- drawer ---------- */
const drawer = $("#drawer"), scrim = $("#scrim");
let drawerOpen = false;
function openCart() { drawerOpen = true; scrim.hidden = false; drawer.classList.add("in"); drawer.setAttribute("aria-hidden", "false"); document.body.classList.add("lock"); }
function closeCart() { drawerOpen = false; drawer.classList.remove("in"); drawer.setAttribute("aria-hidden", "true"); scrim.hidden = true; document.body.classList.remove("lock"); }
$("#openCart").onclick = openCart; $("#floatCart").onclick = openCart;
$("#closeCart").onclick = closeCart; scrim.onclick = closeCart;
document.addEventListener("keydown", e => { if (e.key === "Escape") { if (!sheet.hidden) closeSheet(); else if (drawerOpen) closeCart(); } });

function optLabel(l) { return optOf(l).label; }
function renderCart() {
  const n = count(), sub = subtotal();
  $("#cartCount").hidden = !n; $("#cartCount").textContent = n;
  $("#floatCart").hidden = !n; $("#fcCount").textContent = n; $("#fcTotal").textContent = "₪" + sub;
  $("#checkout").hidden = !n;
  $("#cartList").innerHTML = n ? cart.map((l, i) => {
    const it = byId[l.id];
    return `<div class="line">
      <img src="${it.img}" alt="">
      <div class="ln-b">
        <b>${esc(it.name)}</b>
        <small>${esc(optLabel(l))}${l.note ? ` • 📝 ${esc(l.note)}` : ""}</small>
        <div class="qty sm"><button data-i="${i}" data-d="1" aria-label="زيادة">+</button><b>${l.qty}</b><button data-i="${i}" data-d="-1" aria-label="تقليل">−</button></div>
      </div>
      <div class="ln-e"><b>₪${lineTotal(l)}</b><button class="rm" data-rm="${i}" aria-label="حذف">🗑</button></div>
    </div>`;
  }).join("") : `<div class="empty-cart"><div>🛒</div><p>سلتك فاضية</p><button class="btn" id="browse">تصفّح المنيو</button></div>`;
  totals();
}
$("#cartList").addEventListener("click", e => {
  const d = e.target.closest("[data-d]"), r = e.target.closest("[data-rm]");
  if (d) { const l = cart[+d.dataset.i]; l.qty += +d.dataset.d; if (l.qty < 1) cart.splice(+d.dataset.i, 1); }
  else if (r) cart.splice(+r.dataset.rm, 1);
  else if (e.target.id === "browse") return closeCart();
  else return;
  save(); renderCart();
});

/* ---------- checkout ---------- */
const form = $("#form");
let c0 = {};
try { c0 = JSON.parse(localStorage.getItem("bs-cust") || "{}"); ["name", "phone", "address"].forEach(k => { if (c0[k]) form[k].value = c0[k]; }); } catch (e) {}
const areasEl = document.querySelector(".areas");
areasEl.innerHTML = (SET.delivery || []).map((d, i) => `<label><input type="radio" name="area" value="${esc(d.id)}" ${i ? "" : "checked"}><span><b>${esc(d.label)}</b><small>₪${d.fee}</small></span></label>`).join("");
if (c0.area && DELIVERY[c0.area]) form.area.value = c0.area;
if (!SET.pickup) { document.querySelector(".seg").hidden = true; }
if (!(SET.delivery || []).length) { form.mode.value = "pickup"; document.querySelector(".seg").hidden = true; }
const mode = () => (form.mode.value || "delivery");
function totals() {
  const ar = DELIVERY[form.area && form.area.value]; const del = mode() === "delivery" && ar ? ar.fee : 0;
  document.querySelectorAll(".del-only").forEach(el => el.hidden = mode() !== "delivery");
  $("#sSub").textContent = "₪" + subtotal(); $("#sDel").textContent = "₪" + del; $("#sTot").textContent = "₪" + (subtotal() + del);
}
form.addEventListener("change", totals);
form.addEventListener("submit", e => {
  e.preventDefault();
  if (SET.open === false) { $("#err").textContent = SET.closedText || "المحل مسكّر حالياً"; $("#err").hidden = false; return; }
  const err = $("#err"), f = form, isDel = mode() === "delivery";
  const name = f.name.value.trim(), phone = f.phone.value.trim(), addr = f.address.value.trim(), notes = f.notes.value.trim();
  const miss = [];
  if (!name) miss.push("الاسم"); if (!/^[0-9+\s-]{9,15}$/.test(phone)) miss.push("رقم جوال صحيح");
  if (isDel && !addr) miss.push("العنوان");
  if (miss.length) { err.textContent = "الرجاء تعبئة: " + miss.join("، "); err.hidden = false; return; }
  err.hidden = true;
  try { localStorage.setItem("bs-cust", JSON.stringify({ name, phone, address: addr, area: f.area.value })); } catch (e) {}
  const sub = subtotal(), area = DELIVERY[f.area && f.area.value] || { label: "", fee: 0 }, del = isDel ? area.fee : 0;
  const lines = cart.map((l, i) => {
    const it = byId[l.id], ol = optLabel(l);
    return `${i + 1}) ${it.name}${ol ? ` (${ol})` : ""} × ${l.qty} = ₪${lineTotal(l)}${l.note ? `\n   📝 ${l.note}` : ""}`;
  });
  const msg = [
    `🧾 *طلب جديد - ${SET.name || "Black Shot Café"}*`, "",
    ...lines, "",
    `المجموع: ₪${sub}`,
    isDel ? `التوصيل (${area.label}): ₪${del}` : "الاستلام: من المحل",
    `*الإجمالي: ₪${sub + del}*`, "",
    `👤 الاسم: ${name}`, `📞 الجوال: ${phone}`,
    isDel ? `📍 العنوان: ${area.label} - ${addr}` : "",
    notes ? `📝 ملاحظات: ${notes}` : "",
  ].filter((x, i, a) => x !== "" || a[i - 1] !== "").join("\n");
  const num = WHATSAPP_NUMBER.replace(/\D/g, "");
  const url = (num.length >= 9 && !/^9?7?[02]0+$/.test(num) ? `https://wa.me/${num}` : "https://wa.me/") + "?text=" + encodeURIComponent(msg);
  window.open(url, "_blank") || (location.href = url);
});

/* ---------- toast ---------- */
let tt;
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("on"), 2200); }

renderCart();
})();

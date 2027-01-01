{
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = p => p + "-" + Math.random().toString(36).slice(2, 8);
let token = sessionStorage.getItem("bs-admin") || "";
let D = null, dirty = false;

const PRESETS = [
  { name: "برتقالي الشعار", accent: "#f7931e", ink: "#121212", bg: "#f7f6f3" },
  { name: "أسود وأبيض", accent: "#121212", ink: "#121212", bg: "#ffffff" },
  { name: "أصفر", accent: "#ffc21a", ink: "#1a1a1a", bg: "#fffaf0" },
  { name: "أخضر نعنع", accent: "#22b573", ink: "#10231a", bg: "#f3faf6" },
  { name: "وردي", accent: "#ff5c8a", ink: "#2a1020", bg: "#fff5f8" },
  { name: "أزرق", accent: "#2f80ed", ink: "#0f1b2d", bg: "#f4f8fe" },
];

function toast(t, ms = 2400) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), ms); }
function setDirty(v = true) { dirty = v; $("#saveBtn").disabled = !v; $("#saveBtn").classList.toggle("dirty", v); $("#saveBtn").textContent = v ? "حفظ التغييرات •" : "محفوظ ✓"; }
window.addEventListener("beforeunload", e => { if (dirty) { e.preventDefault(); e.returnValue = ""; } });

async function api(path, opts = {}) {
  const r = await fetch(path, { ...opts, headers: { ...(opts.headers || {}), ...(token ? { authorization: "Bearer " + token } : {}) } });
  if (r.status === 401 && path !== "/api/login") { logout(); throw new Error("انتهت الجلسة، ادخل مرة ثانية"); }
  return r;
}

/* ---------- login ---------- */
$("#loginForm").addEventListener("submit", async e => {
  e.preventDefault();
  const err = $("#loginErr"); err.hidden = true;
  try {
    const r = await api("/api/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ password: $("#pw").value }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error === "not_configured" ? "لوحة التحكم لسا مش مفعّلة (ناقص كلمة السر بإعدادات Netlify)" : r.status === 429 ? "محاولات كثيرة، استنى دقيقة" : "كلمة السر غلط");
    token = j.token; sessionStorage.setItem("bs-admin", token); start();
  } catch (x) { err.textContent = x.message; err.hidden = false; }
});
function logout() { token = ""; sessionStorage.removeItem("bs-admin"); $("#app").hidden = true; $("#login").hidden = false; }
$("#logout").onclick = () => { if (!dirty || confirm("في تغييرات مش محفوظة. بدك تطلع؟")) { dirty = false; logout(); } };

async function start() {
  $("#login").hidden = true; $("#app").hidden = false;
  let r = await fetch("/api/menu", { cache: "no-store" });
  D = r.ok ? await r.json() : await (await fetch("data/menu.json", { cache: "no-store" })).json();
  D.settings.theme ||= {}; D.settings.delivery ||= [];
  renderAll(); setDirty(!r.ok);
  if (!r.ok) toast("هاي أول مرة: اضغط حفظ لتثبيت المنيو الحالي", 4000);
}
if (token) start().catch(() => logout());

/* ---------- tabs ---------- */
document.querySelectorAll(".tabs button").forEach(b => b.onclick = () => {
  document.querySelectorAll(".tabs button").forEach(x => x.classList.toggle("on", x === b));
  ["items", "cats", "settings"].forEach(t => $("#tab-" + t).hidden = t !== b.dataset.tab);
});

function renderAll() { renderCatSelects(); renderItems(); renderCats(); renderSettings(); }
const catName = id => (D.categories.find(c => c.id === id) || {}).name || "بدون تصنيف";

/* ---------- items ---------- */
function renderCatSelects() {
  const opts = D.categories.map(c => `<option value="${esc(c.id)}">${esc(c.emoji || "")} ${esc(c.name)}</option>`).join("");
  const cur = $("#fCat").value;
  $("#fCat").innerHTML = `<option value="">كل التصنيفات</option>` + opts;
  $("#fCat").value = cur;
  $("#iCat").innerHTML = opts;
}
const priceSum = it => it.opts.map(o => (o.label ? o.label + " " : "") + o.price + " ₪").join("  ·  ");
function renderItems() {
  const fc = $("#fCat").value, q = $("#fQ").value.trim();
  const html = D.categories.filter(c => !fc || c.id === fc).map(c => {
    const its = D.items.filter(i => i.cat === c.id && (!q || i.name.includes(q)));
    if (!its.length && q) return "";
    return `<div class="cat-h">${esc(c.emoji || "")} ${esc(c.name)} <small>${its.length} صنف</small></div>` + (its.length ? its.map((it, k) => `
      <div class="row-i ${it.available === false ? "off" : ""}" data-id="${esc(it.id)}">
        <img src="${esc(it.img || "assets/favicon.png")}" alt="" loading="lazy">
        <div class="nm"><b>${esc(it.name)}</b><small>${esc(priceSum(it))}</small>${it.available === false ? "<em>مخفي (مش متوفّر)</em>" : ""}</div>
        <div class="btns">
          <label class="sw" title="متوفّر"><input type="checkbox" data-av ${it.available === false ? "" : "checked"}><span></span><b>متوفّر</b></label>
          <button class="icon" data-mv="-1" ${k ? "" : "disabled"} aria-label="لفوق">▲</button>
          <button class="icon" data-mv="1" ${k < its.length - 1 ? "" : "disabled"} aria-label="لتحت">▼</button>
          <button class="btn ghost sm" data-ed>تعديل</button>
        </div>
      </div>`).join("") : `<p class="muted">ما في أصناف بهالتصنيف.</p>`);
  }).join("");
  $("#itemsList").innerHTML = html || `<p class="empty">ما في نتائج</p>`;
}
$("#fCat").onchange = renderItems; $("#fQ").oninput = renderItems;
$("#itemsList").addEventListener("click", e => {
  const row = e.target.closest(".row-i"); if (!row) return;
  const it = D.items.find(i => i.id === row.dataset.id);
  const mv = e.target.closest("[data-mv]");
  if (mv) {
    const same = D.items.filter(i => i.cat === it.cat), pos = same.indexOf(it), other = same[pos + +mv.dataset.mv];
    if (!other) return;
    const a = D.items.indexOf(it), b = D.items.indexOf(other);
    [D.items[a], D.items[b]] = [D.items[b], D.items[a]];
    setDirty(); renderItems();
  } else if (e.target.closest("[data-ed]")) openItem(it);
});
$("#itemsList").addEventListener("change", e => {
  if (!e.target.matches("[data-av]")) return;
  const it = D.items.find(i => i.id === e.target.closest(".row-i").dataset.id);
  it.available = e.target.checked; setDirty(); renderItems();
});

/* ---------- item dialog ---------- */
const dlg = $("#itemDlg");
let editing = null, draftImg = "";
function optRow(o = { label: "", price: 0 }) {
  return `<div class="opt"><input placeholder="الحجم أو النوع (مثلاً: كبير)" value="${esc(o.label)}" data-ol><input type="number" min="0" step="0.5" inputmode="decimal" value="${esc(o.price)}" data-op aria-label="السعر بالشيكل"><button type="button" class="icon" data-rmopt aria-label="حذف">✕</button></div>`;
}
function openItem(it) {
  editing = it;
  const isNew = !it;
  if (!D.categories.length) return toast("أضف تصنيف أول");
  const v = it || { name: "", cat: $("#fCat").value || D.categories[0].id, desc: "", img: "", opts: [{ label: "وسط", price: 8 }, { label: "كبير", price: 12 }], available: true };
  $("#dlgTitle").textContent = isNew ? "صنف جديد" : "تعديل صنف";
  $("#iName").value = v.name; $("#iCat").value = v.cat; $("#iDesc").value = v.desc || "";
  $("#iAvail").checked = v.available !== false;
  draftImg = v.img || ""; $("#iImg").src = draftImg || "assets/favicon.png";
  $("#iOpts").innerHTML = v.opts.map(optRow).join("");
  $("#delItem").hidden = isNew;
  dlg.showModal();
}
$("#addItem").onclick = () => openItem(null);
$("#addOpt").onclick = () => $("#iOpts").insertAdjacentHTML("beforeend", optRow());
document.querySelectorAll("[data-preset]").forEach(b => b.onclick = () => {
  const cur = readOpts();
  $("#iOpts").innerHTML = (b.dataset.preset === "ml"
    ? [{ label: "وسط", price: cur[0]?.price ?? 8 }, { label: "كبير", price: cur[1]?.price ?? cur[0]?.price ?? 12 }]
    : [{ label: "", price: cur[0]?.price ?? 10 }]).map(optRow).join("");
});
$("#iOpts").addEventListener("click", e => { if (e.target.closest("[data-rmopt]")) e.target.closest(".opt").remove(); });
function readOpts() {
  return [...$("#iOpts").querySelectorAll(".opt")].map(r => ({ label: r.querySelector("[data-ol]").value.trim(), price: parseFloat(r.querySelector("[data-op]").value) }))
    .filter(o => !isNaN(o.price) && o.price >= 0);
}
$("#itemForm").addEventListener("submit", e => {
  if (e.submitter?.value !== "ok") return;
  const name = $("#iName").value.trim(), opts = readOpts();
  if (!name) { e.preventDefault(); return toast("اكتب اسم الصنف"); }
  if (!opts.length) { e.preventDefault(); return toast("لازم سعر واحد على الأقل"); }
  const labels = opts.map(o => o.label);
  if (new Set(labels).size !== labels.length) { e.preventDefault(); return toast("في حجمين بنفس الاسم"); }
  const v = { name, cat: $("#iCat").value, desc: $("#iDesc").value.trim(), img: draftImg, opts, available: $("#iAvail").checked };
  if (editing) Object.assign(editing, v); else D.items.push({ id: uid("item"), ...v });
  setDirty(); renderItems(); renderCats(); toast("انحفظ الصنف بالمسودة، لا تنسى تضغط حفظ التغييرات");
});
$("#delItem").onclick = () => {
  if (!editing || !confirm(`حذف "${editing.name}" نهائياً؟`)) return;
  D.items.splice(D.items.indexOf(editing), 1); dlg.close(); setDirty(); renderItems(); renderCats();
};

/* image upload with client-side resize */
$("#iFile").onchange = async e => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  $("#iImgNote").textContent = "جاري الرفع…";
  try {
    const blob = await resize(f, 640);
    const r = await api("/api/upload", { method: "POST", headers: { "content-type": "image/jpeg" }, body: blob });
    const j = await r.json();
    if (!r.ok) throw new Error(j.error);
    draftImg = j.url; $("#iImg").src = draftImg; $("#iImgNote").textContent = "انرفعت الصورة ✓";
  } catch (x) { $("#iImgNote").textContent = "ما زبط الرفع: " + x.message; }
};
function resize(file, max) {
  return new Promise((ok, no) => {
    const img = new Image(); img.onerror = () => no(new Error("صورة غير صالحة"));
    img.onload = () => {
      const s = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas");
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      const g = c.getContext("2d"); g.fillStyle = "#0e0e0e"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(b => b ? ok(b) : no(new Error("فشل الضغط")), "image/jpeg", .85); URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(file);
  });
}

/* ---------- categories ---------- */
function renderCats() {
  $("#catsList").innerHTML = D.categories.map((c, k) => {
    const n = D.items.filter(i => i.cat === c.id).length;
    return `<div class="catrow" data-k="${k}">
      <input class="emo" value="${esc(c.emoji || "")}" maxlength="4" data-ce aria-label="رمز">
      <input value="${esc(c.name)}" data-cn aria-label="اسم التصنيف">
      <span class="cnt">${n} صنف</span>
      <button class="icon" data-cm="-1" ${k ? "" : "disabled"} aria-label="لفوق">▲</button>
      <button class="icon" data-cm="1" ${k < D.categories.length - 1 ? "" : "disabled"} aria-label="لتحت">▼</button>
      <button class="icon" data-cd aria-label="حذف" ${n ? "disabled title='فيه أصناف'" : ""}>🗑</button>
    </div>`;
  }).join("");
}
$("#catsList").addEventListener("input", e => {
  const c = D.categories[+e.target.closest(".catrow").dataset.k];
  if (e.target.matches("[data-cn]")) c.name = e.target.value; else if (e.target.matches("[data-ce]")) c.emoji = e.target.value;
  setDirty(); renderCatSelects(); renderItems();
});
$("#catsList").addEventListener("click", e => {
  const row = e.target.closest(".catrow"); if (!row) return; const k = +row.dataset.k;
  const mv = e.target.closest("[data-cm]");
  if (mv) { const j = k + +mv.dataset.cm; [D.categories[k], D.categories[j]] = [D.categories[j], D.categories[k]]; }
  else if (e.target.closest("[data-cd]")) { if (!confirm(`حذف تصنيف "${D.categories[k].name}"؟`)) return; D.categories.splice(k, 1); }
  else return;
  setDirty(); renderAll();
});
$("#addCat").onclick = () => { D.categories.push({ id: uid("cat"), name: "تصنيف جديد", emoji: "⭐" }); setDirty(); renderAll(); $("#catsList .catrow:last-child [data-cn]").select(); };

/* ---------- settings ---------- */
function renderSettings() {
  const S = D.settings;
  document.querySelectorAll("[data-s]").forEach(el => { const v = S[el.dataset.s]; if (el.type === "checkbox") el.checked = v !== false; else el.value = v ?? ""; });
  document.querySelectorAll("[data-t]").forEach(el => el.value = S.theme[el.dataset.t] || "#000000");
  $("#presets").innerHTML = PRESETS.map((p, i) => `<button type="button" data-pr="${i}"><i style="background:${p.accent}"></i>${p.name}</button>`).join("");
  renderDel(); paintSwatch();
}
function paintSwatch() {
  const t = D.settings.theme, s = $("#swatch");
  s.style.background = t.bg; s.style.color = t.ink;
  s.querySelector(".sw-btn").style.background = t.accent; s.querySelector(".sw-price").style.color = t.accent;
  document.documentElement.style.setProperty("--or", t.accent);
}
$("#tab-settings").addEventListener("input", e => {
  const el = e.target;
  if (el.dataset.s) D.settings[el.dataset.s] = el.type === "checkbox" ? el.checked : el.dataset.s === "whatsapp" ? el.value.replace(/[^\d]/g, "") : el.value;
  else if (el.dataset.t) { D.settings.theme[el.dataset.t] = el.value; paintSwatch(); }
  else if (el.closest(".del")) { const d = D.settings.delivery[+el.closest(".del").dataset.k]; if (el.type === "number") d.fee = parseFloat(el.value) || 0; else d.label = el.value; }
  else return;
  setDirty();
});
$("#tab-settings").addEventListener("change", e => { if (e.target.dataset.s === "whatsapp") e.target.value = D.settings.whatsapp; });
$("#presets").addEventListener("click", e => {
  const b = e.target.closest("[data-pr]"); if (!b) return;
  const p = PRESETS[+b.dataset.pr]; Object.assign(D.settings.theme, { accent: p.accent, ink: p.ink, bg: p.bg });
  document.querySelectorAll("[data-t]").forEach(el => el.value = D.settings.theme[el.dataset.t]); paintSwatch(); setDirty();
});
function renderDel() {
  $("#delList").innerHTML = D.settings.delivery.map((d, k) => `<div class="del" data-k="${k}"><input value="${esc(d.label)}" placeholder="اسم المنطقة" aria-label="المنطقة"><input type="number" min="0" step="0.5" value="${esc(d.fee)}" aria-label="سعر التوصيل"><button type="button" class="icon" data-rmdel aria-label="حذف">✕</button></div>`).join("");
}
$("#delList").addEventListener("click", e => { if (!e.target.closest("[data-rmdel]")) return; D.settings.delivery.splice(+e.target.closest(".del").dataset.k, 1); renderDel(); setDirty(); });
$("#addDel").onclick = () => { D.settings.delivery.push({ id: uid("area"), label: "", fee: 10 }); renderDel(); setDirty(); };

/* backup */
$("#exportBtn").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(D, null, 1)], { type: "application/json" }));
  a.download = "black-shot-menu-" + new Date().toLocaleDateString("en-CA") + ".json"; a.click();
};
$("#importFile").onchange = async e => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try { const d = JSON.parse(await f.text()); if (!d.settings || !Array.isArray(d.items) || !Array.isArray(d.categories)) throw 0; D = d; D.settings.theme ||= {}; D.settings.delivery ||= []; renderAll(); setDirty(); toast("انقرأت النسخة. اضغط حفظ لتثبيتها"); }
  catch { toast("الملف مش نسخة صحيحة"); }
};

/* ---------- save ---------- */
$("#saveBtn").onclick = async () => {
  const btn = $("#saveBtn"); btn.disabled = true; btn.textContent = "جاري الحفظ…";
  try {
    const r = await api("/api/menu", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(D) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || r.status);
    setDirty(false); toast("انحفظ ✓ التغييرات صارت ظاهرة للزباين");
  } catch (x) { setDirty(true); toast("ما زبط الحفظ: " + x.message, 4000); }
};
}

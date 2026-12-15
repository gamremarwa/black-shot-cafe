/* ================= إعدادات سهلة التعديل =================
   رقم واتساب المحل بالصيغة الدولية بدون + أو أصفار بالبداية
   مثال: 970599123456  (فلسطين 970 / الداخل 972)            */
const WHATSAPP_NUMBER = "970000000000";
const DELIVERY = { tubas: { label: "داخل طوباس", fee: 7 }, near: { label: "المناطق المجاورة", fee: 15 } };
/* ======================================================== */

const S = (m, l) => [{ k: "M", label: "وسط", price: m }, { k: "L", label: "كبير", price: l }];
const ONE = p => [{ k: "", label: "", price: p }];

const CATS = [
  { id: "milkshake", name: "ميلك شيك", emoji: "🥤" },
  { id: "smoothie", name: "سموذي", emoji: "🍹" },
  { id: "cocktail", name: "كوكتيل فواكه", emoji: "🍓" },
  { id: "mojito", name: "موهيتو", emoji: "🍋" },
  { id: "iced", name: "آيسات", emoji: "🧊" },
  { id: "waffle", name: "وافل وكريب", emoji: "🧇" },
  { id: "sweets", name: "حلويات", emoji: "🍰" },
];

const ITEMS = [
  // ميلك شيك 8/12
  ["milkshake","pistachio-dubai","بيستاشيو دبي","حليب وآيس كريم مع كريمة الفستق وشعيرية الكنافة المحمصة على طريقة شوكولاتة دبي.",S(8,12)],
  ["milkshake","cornetto","كورنيتو","ميلك شيك فانيلا مع صوص الشوكولاتة وقطع بسكويت الكورنيتو المقرمش.",S(8,12)],
  ["milkshake","bamba","بمبا","ميلك شيك بطعم زبدة الفول السوداني مع صوص الكراميل وقطع البمبا.",S(8,12)],
  ["milkshake","cornflakes","كورن فلكس","حليب وآيس كريم فانيلا مع الكورن فلكس المقرمش وصوص الكراميل.",S(8,12)],
  ["milkshake","ms-blueberry","بلوبيري","ميلك شيك فانيلا مع صوص التوت الأزرق.",S(8,12)],
  ["milkshake","ms-strawberry","فراولة","ميلك شيك فانيلا مع الفراولة وصوص الفراولة.",S(8,12)],
  ["milkshake","mastic","مستكة عربية","ميلك شيك بنكهة المستكة العربية مع رشة فستق حلبي.",S(8,12)],
  ["milkshake","pistachio-halawa","بيستاشيو حلاوة","ميلك شيك فستق حلبي مع قطع الحلاوة الطحينية.",S(8,12)],
  ["milkshake","tiramisu","تيراميسو","ميلك شيك قهوة وماسكاربوني مع بسكويت ورشة كاكاو على الوجه.",S(8,12)],
  ["milkshake","lotus","لوتس","ميلك شيك فانيلا مع صوص اللوتس وبسكويت اللوتس المطحون.",S(8,12)],
  ["milkshake","cerelac","سيريلاك","ميلك شيك بطعم السيريلاك مع صوص الكراميل.",S(8,12)],
  ["milkshake","nutella","نوتيلا","ميلك شيك شوكولاتة غني بالنوتيلا.",S(8,12)],
  ["milkshake","kinder","كيندر","ميلك شيك حليب مع شوكولاتة كيندر وصوص الشوكولاتة.",S(8,12)],
  ["milkshake","candy","كاندي","ميلك شيك ملوّن بنكهة الحلوى والسكاكر للأطفال والكبار.",S(8,12)],
  ["milkshake","smurf","سنافر","ميلك شيك أزرق بنكهة العلكة مع صوص الفراولة.",S(8,12)],
  ["milkshake","oreo","أوريو","ميلك شيك فانيلا مع بسكويت الأوريو المطحون وصوص الشوكولاتة.",S(8,12)],
  // سموذي 6/10
  ["smoothie","lemon-mint","ليمون ونعنع","ليمون طازج مع نعنع وثلج مجروش.",S(6,10)],
  ["smoothie","peach","خوخ","سموذي خوخ مثلج ومنعش.",S(6,10)],
  ["smoothie","kiwi","كيوي","سموذي كيوي مثلج.",S(6,10)],
  ["smoothie","pineapple","أناناس","سموذي أناناس استوائي مثلج.",S(6,10)],
  ["smoothie","blue-ocean","بلو أوشن","سموذي أزرق بنكهة الفواكه الاستوائية.",S(6,10)],
  ["smoothie","passiflora","بسفلورا","سموذي فاكهة الباشن فروت (بسفلورا).",S(6,10)],
  ["smoothie","mango","مانجا","سموذي مانجا مثلج.",S(6,10)],
  ["smoothie","passion","ستريشن","سموذي ستريشن بنكهة الفواكه الحمراء.",S(6,10)],
  ["smoothie","sm-blueberry","بلوبيري","سموذي توت أزرق مثلج.",S(6,10)],
  ["smoothie","pinacolada","بنكولادا","أناناس وجوز الهند مع لمسة بلو كوراساو.",S(6,10)],
  ["smoothie","sm-strawberry","فراولة","سموذي فراولة مثلج.",S(6,10)],
  ["smoothie","orange","برتقال","سموذي برتقال مثلج.",S(6,10)],
  ["smoothie","green-apple","تفاح أخضر","سموذي تفاح أخضر حامض ومنعش.",S(6,10)],
  ["smoothie","raspberry","رازبيري","سموذي توت أحمر (رازبيري).",S(6,10)],
  // كوكتيل 8/12 و 10/14
  ["cocktail","fakhfakhina","فخفخينا","كوكتيل فواكه طبيعية مشكلة مع آيس كريم وقشطة وفواكه طازة على الوجه.",S(8,12)],
  ["cocktail","bongli","بونغلي","كوكتيل فواكه طبيعية مع قطع فواكه طازة.",S(8,12)],
  ["cocktail","fitness","شيك فتنس","حليب وموز وتمر وشوفان ومكسرات، مشروب صحي ومشبع.",S(8,12)],
  ["cocktail","mandarin","مندرين","كوكتيل مندرين وفواكه طبيعية مع قطع فواكه.",S(8,12)],
  ["cocktail","relax","ريلاكس","كوكتيل مانجا وفواكه استوائية مع قطع مانجا طازة.",S(8,12)],
  ["cocktail","avocado","أفوكادو","أفوكادو طبيعي مع الحليب والعسل، مزيّن بالقشطة والمكسرات.",S(10,14)],
  ["cocktail","qishta-honey","قشطة وعسل","كوكتيل فواكه مع القشطة البلدي والعسل والمكسرات.",S(10,14)],
  // موهيتو 10
  ["mojito","mj-citrus","مكس حوامض","موهيتو ليمون ونعنع مع مزيج الحوامض والصودا.",ONE(10)],
  ["mojito","mj-blueberry","بلوبيري","موهيتو بالتوت الأزرق والنعنع والصودا.",ONE(10)],
  ["mojito","mj-black","بلاك","موهيتو بلاك شوت الخاص بطبقات ملوّنة.",ONE(10)],
  ["mojito","mj-tropical","مكس إستوائي","موهيتو بالفواكه الاستوائية والنعنع.",ONE(10)],
  ["mojito","mj-orange","أورنس","موهيتو برتقال مع شرائح برتقال ونعنع.",ONE(10)],
  // آيسات 8/12 و 6/10
  ["iced","caramel","آيس كراميل","إسبريسو مع حليب بارد وصوص الكراميل والثلج.",S(8,12)],
  ["iced","ic-pistachio","آيس بيستاشيو","إسبريسو مع حليب بارد وصوص الفستق الحلبي.",S(8,12)],
  ["iced","mocha","آيس موكا","إسبريسو مع شوكولاتة وحليب بارد.",S(8,12)],
  ["iced","spanish","آيس سبانش","سبانش لاتيه بارد بالحليب المكثّف المحلّى.",S(8,12)],
  ["iced","vanilla","آيس فانيلا","إسبريسو مع حليب بارد وسيرب الفانيلا.",S(8,12)],
  ["iced","iced-coffee","آيس كوفي","قهوة باردة كلاسيكية مع الحليب والثلج.",S(6,10)],
  ["iced","peach-tea","آيس تي خوخ","شاي مثلج بنكهة الخوخ.",S(6,10)],
  // وافل وكريب
  ["waffle","waffle-qishta","وافل قشطة شامية","وافل مع قشطة شامية وفواكه طازة (فراولة، موز، توت) وعسل.",ONE(20)],
  ["waffle","waffle-italiano","وافل إيطاليانو","وافل مع شوكولاتة وموز وبسكويت ومكسرات.",ONE(17)],
  ["waffle","sushi-crepe","سوشي كريب","كريب ملفوف ومقطّع على شكل سوشي مع شوكولاتة وكيندر.",ONE(17)],
  ["waffle","crepe-dubai","كريب دبي","كريب محشي كريمة فستق وكنافة محمصة على طريقة شوكولاتة دبي.",ONE(17)],
  ["waffle","waffle-classic","وافل كلاسيك","وافل مع شوكولاتة بيضاء وبنية.",ONE(15)],
  ["waffle","waffle-pistachio","وافل فستق","وافل مع كريمة الفستق ورشة فستق حلبي.",ONE(15)],
  ["waffle","waffle-lotus","وافل لوتس","وافل مع صوص اللوتس وبسكويت لوتس مطحون.",ONE(15)],
  ["waffle","waffle-kinder","وافل كيندر","وافل مع شوكولاتة كيندر وصوص الشوكولاتة.",ONE(15)],
  ["waffle","crepe-pistachio","كريب فستق","كريب محشي كريمة الفستق مع رشة فستق حلبي.",ONE(15)],
  ["waffle","crepe-lotus","كريب لوتس","كريب محشي صوص اللوتس وبسكويت لوتس.",ONE(15)],
  ["waffle","crepe-kinder","كريب كيندر","كريب محشي شوكولاتة كيندر.",ONE(15)],
  ["waffle","fettuccine-crepe","فيتوتشيني كريب","كريب مقطّع شرائح مع صوصات مشكلة ومكسرات.",ONE(15)],
  ["waffle","crepe-classic","كريب كلاسيك","كريب مع شوكولاتة بيضاء وبنية.",ONE(12)],
  // حلويات
  ["sweets","qt-fruit","قشطوطة فواكه وعسل","كيكة الحليب (قشطوطة) مع قشطة وفواكه طازة وعسل.",ONE(17)],
  ["sweets","qt-pistachio","قشطوطة بستاشيو","قشطوطة مع كريمة الفستق الحلبي.",ONE(15)],
  ["sweets","qt-lotus","قشطوطة لوتس","قشطوطة مع صوص اللوتس.",ONE(15)],
  ["sweets","qt-nutella","قشطوطة نوتيلا","قشطوطة مع طبقة نوتيلا.",ONE(12)],
  ["sweets","pancakes","ميني بانكيك","ميني بانكيك مع ثلاث صوصات للتغميس.",ONE(15)],
  ["sweets","taiyaki","تياكي","كعكة يابانية على شكل سمكة، محشية حسب اختيارك.",[{k:"فستق",label:"فستق",price:12},{k:"لوتس",label:"لوتس",price:12},{k:"كيندر",label:"كيندر",price:12},{k:"نوتيلا",label:"نوتيلا",price:10}]],
  ["sweets","fashafeesh","فشافيش","10 كرات فشافيش مع صوص الشوكولاتة. بتقدر تضيف صوص إضافي بـ ₪3.",[{k:"عادي",label:"عادي",price:10},{k:"+لوتس",label:"+ لوتس",price:13},{k:"+كيندر",label:"+ كيندر",price:13},{k:"+فستق",label:"+ فستق",price:13}]],
  ["sweets","rice-fruit","رز بلبن فواكه وعسل","رز بالحليب مع فواكه طازة وعسل ومكسرات.",ONE(12)],
  ["sweets","rice-lotus","رز بلبن لوتس","رز بالحليب مع صوص اللوتس.",ONE(12)],
  ["sweets","rice-pistachio","رز بلبن بيستاشيو","رز بالحليب مع كريمة الفستق الحلبي.",ONE(12)],
  ["sweets","rice-nutella","رز بلبن نوتيلا","رز بالحليب مع نوتيلا ومكسرات.",ONE(10)],
  ["sweets","donuts","دونتس","دونتس محشي ومغطّى بالشوكولاتة.",ONE(8)],
  ["sweets","cookies","كوكيز","كوكيز طري بقطع الشوكولاتة.",ONE(6)],
].map(([cat, id, name, desc, opts]) => ({ cat, id, name, desc, opts, img: `assets/items/${id}.jpg` }));

{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const catName = id => CATS.find(c => c.id === id).name;
const priceTxt = it => it.opts.length === 2 && it.opts[0].k === "M"
  ? `<span class="pr"><small>وسط</small>₪${it.opts[0].price}</span><span class="pr"><small>كبير</small>₪${it.opts[1].price}</span>`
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
try { cart = JSON.parse(localStorage.getItem("bs-cart") || "[]").filter(l => byId[l.id]); } catch (e) { cart = []; }
const save = () => { try { localStorage.setItem("bs-cart", JSON.stringify(cart)); } catch (e) {} };
const optOf = l => byId[l.id].opts.find(o => o.k === l.k) || byId[l.id].opts[0];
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
  cur = byId[id]; curK = cur.opts[0].k; curQ = 1;
  sheet.querySelector(".sh-img img").src = cur.img;
  sheet.querySelector(".sh-img img").alt = cur.name;
  sheet.querySelector(".sh-cat").textContent = catName(cur.cat);
  sheet.querySelector("#shName").textContent = cur.name;
  sheet.querySelector(".sh-desc").textContent = cur.desc;
  sheet.querySelector(".sh-note").value = "";
  const o = sheet.querySelector(".sh-opts");
  o.hidden = cur.opts.length < 2;
  o.innerHTML = cur.opts.length < 2 ? "" : `<span class="f-lbl">${cur.opts[0].k === "M" ? "اختر الحجم" : "اختر النوع"}</span><div class="opts">` +
    cur.opts.map((op, i) => `<label><input type="radio" name="opt" value="${esc(op.k)}" ${i ? "" : "checked"}><span><em>${op.k === "M" || op.k === "L" ? `${op.label} ${op.k}` : esc(op.label)}</em><small>₪${op.price}</small></span></label>`).join("") + `</div>`;
  updSheet(); sheet.hidden = false; document.body.classList.add("lock");
  setTimeout(() => sheet.classList.add("in"), 20);
}
function updSheet() {
  sheet.querySelector(".sh-q").textContent = curQ;
  sheet.querySelector(".sh-p").textContent = "₪" + (cur.opts.find(o => o.k === curK).price * curQ);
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

function optLabel(l) { const o = optOf(l); return o.k === "M" || o.k === "L" ? `${o.label} ${o.k}` : o.label; }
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
try { const c = JSON.parse(localStorage.getItem("bs-cust") || "{}"); ["name", "phone", "address"].forEach(k => { if (c[k]) form[k].value = c[k]; }); if (c.area) form.area.value = c.area; } catch (e) {}
const mode = () => form.mode.value;
function totals() {
  const del = mode() === "delivery" ? DELIVERY[form.area.value].fee : 0;
  document.querySelectorAll(".del-only").forEach(el => el.hidden = mode() !== "delivery");
  $("#sSub").textContent = "₪" + subtotal(); $("#sDel").textContent = "₪" + del; $("#sTot").textContent = "₪" + (subtotal() + del);
}
form.addEventListener("change", totals);
form.addEventListener("submit", e => {
  e.preventDefault();
  const err = $("#err"), f = form, isDel = mode() === "delivery";
  const name = f.name.value.trim(), phone = f.phone.value.trim(), addr = f.address.value.trim(), notes = f.notes.value.trim();
  const miss = [];
  if (!name) miss.push("الاسم"); if (!/^[0-9+\s-]{9,15}$/.test(phone)) miss.push("رقم جوال صحيح");
  if (isDel && !addr) miss.push("العنوان");
  if (miss.length) { err.textContent = "الرجاء تعبئة: " + miss.join("، "); err.hidden = false; return; }
  err.hidden = true;
  try { localStorage.setItem("bs-cust", JSON.stringify({ name, phone, address: addr, area: f.area.value })); } catch (e) {}
  const sub = subtotal(), area = DELIVERY[f.area.value], del = isDel ? area.fee : 0;
  const lines = cart.map((l, i) => {
    const it = byId[l.id], ol = optLabel(l);
    return `${i + 1}) ${it.name}${ol ? ` (${ol})` : ""} × ${l.qty} = ₪${lineTotal(l)}${l.note ? `\n   📝 ${l.note}` : ""}`;
  });
  const msg = [
    "🧾 *طلب جديد - Black Shot Café*", "",
    ...lines, "",
    `المجموع: ₪${sub}`,
    isDel ? `التوصيل (${area.label}): ₪${del}` : "الاستلام: من المحل",
    `*الإجمالي: ₪${sub + del}*`, "",
    `👤 الاسم: ${name}`, `📞 الجوال: ${phone}`,
    isDel ? `📍 العنوان: ${area.label} - ${addr}` : "",
    notes ? `📝 ملاحظات: ${notes}` : "",
  ].filter((x, i, a) => x !== "" || a[i - 1] !== "").join("\n");
  const num = WHATSAPP_NUMBER.replace(/\D/g, "");
  const url = (/^0+$/.test(num.slice(3)) ? "https://wa.me/" : `https://wa.me/${num}`) + "?text=" + encodeURIComponent(msg);
  window.open(url, "_blank") || (location.href = url);
});

/* ---------- toast ---------- */
let tt;
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("on"), 2200); }

renderCart();
}

/* ===== إعدادات سريعة: غيّر الرقم والأسعار من هنا ===== */
const WHATSAPP_NUMBER = "201000000000"; // رقم واتساب المطعم بكود الدولة وبدون +

const CATEGORIES = [
  { id: "shawarma", name: "الشاورما" },
  { id: "grill",    name: "المشويات" },
  { id: "starters", name: "المقبلات" },
  { id: "dishes",   name: "أطباق شامية" },
  { id: "sweets",   name: "الحلويات" },
  { id: "drinks",   name: "المشروبات" },
];

const MENU = [
  // الشاورما
  { id: 1,  cat: "shawarma", hot: true, name: "شاورما فراخ صاج", desc: "فراخ متتبّلة، ثومية، مخلل، بطاطس، في رغيف صاج مكبوس.", price: 85 },
  { id: 2,  cat: "shawarma", hot: true, name: "شاورما لحمة صاج", desc: "لحمة بلدي على الشيش، طحينة، بقدونس وبصل بالسماق.", price: 110 },
  { id: 3,  cat: "shawarma", name: "شاورما عربي فراخ", desc: "رغيف عربي محمّص، ثومية، مخلل وطماطم.", price: 70 },
  { id: 4,  cat: "shawarma", name: "صحن شاورما مشكّل", desc: "فراخ ولحمة مع أرز بالشعرية، سلطة وثومية.", price: 150 },
  { id: 5,  cat: "shawarma", name: "وجبة شاورما عائلية", desc: "6 سندويتشات مشكّلة، بطاطس كبيرة، مخلل وثومية.", price: 420 },
  // المشويات
  { id: 6,  cat: "grill", name: "شيش طاووق", desc: "صدور فراخ متبّلة بالزبادي والليمون على الفحم.", price: 130 },
  { id: 7,  cat: "grill", name: "كباب حلبي", desc: "لحمة مفرومة بالفلفل الحلبي والبقدونس، مع بصل مشوي.", price: 160 },
  { id: 8,  cat: "grill", name: "مشاوي مشكّلة", desc: "شيش طاووق وكباب وكفتة مع خضار مشوية.", price: 260 },
  // المقبلات
  { id: 9,  cat: "starters", name: "حمص بالطحينة", desc: "حمص ناعم بزيت الزيتون وحبوب الحمص.", price: 45 },
  { id: 10, cat: "starters", name: "متبّل باذنجان", desc: "باذنجان مشوي بالطحينة ودبس الرمان.", price: 45 },
  { id: 11, cat: "starters", name: "محمّرة حلبية", desc: "فلفل أحمر وجوز مطحون ودبس رمان.", price: 55 },
  { id: 12, cat: "starters", name: "تبولة", desc: "بقدونس مفروم ناعم، برغل، طماطم وليمون.", price: 40 },
  { id: 13, cat: "starters", name: "كبة مقلية (4 قطع)", desc: "برغل محشي لحمة وصنوبر، مقرمشة.", price: 80 },
  // أطباق شامية
  { id: 14, cat: "dishes", name: "فتّة حمص باللحمة", desc: "خبز محمّص، حمص، زبادي، لحمة وصنوبر بالسمنة.", price: 120 },
  { id: 15, cat: "dishes", name: "مقلوبة باللحمة", desc: "أرز وباذنجان وقرنبيط ولحمة، تتقلب قدامك.", price: 140 },
  { id: 16, cat: "dishes", name: "شاكرية", desc: "لحمة مطبوخة في لبن مطبوخ، مع أرز.", price: 135 },
  // الحلويات
  { id: 17, cat: "sweets", name: "حلاوة الجبن", desc: "جبنة وسميد بالقشطة وماء الورد والفستق.", price: 70 },
  { id: 18, cat: "sweets", name: "بقلاوة بالفستق الحلبي", desc: "6 قطع بعجين رقيق وقطر خفيف.", price: 95 },
  { id: 19, cat: "sweets", name: "معمول بالتمر", desc: "3 قطع، بتتقدم مع قهوة.", price: 40 },
  // المشروبات
  { id: 20, cat: "drinks", name: "عيران", desc: "زبادي مخفوق بالنعناع.", price: 25 },
  { id: 21, cat: "drinks", name: "تمر هندي", desc: "مشروب شامي بارد بالتمر الهندي.", price: 30 },
  { id: 22, cat: "drinks", name: "ليمون بالنعناع", desc: "عصير ليمون طازة.", price: 30 },
  { id: 23, cat: "drinks", name: "شاي بالنعناع", desc: "براد شاي أخضر بالنعناع.", price: 25 },
];

/* ===== عناصر الصفحة ===== */
const $ = (s) => document.querySelector(s);
const tabsEl = $("#tabs"), gridEl = $("#grid");
const cartEl = $("#cart"), overlay = $("#overlay");
let activeCat = CATEGORIES[0].id;
let cart = load();

/* ===== حفظ السلة ===== */
function load() {
  try { return JSON.parse(localStorage.getItem("mohab-cart")) || {}; }
  catch (e) { return {}; }
}
function save() {
  try { localStorage.setItem("mohab-cart", JSON.stringify(cart)); } catch (e) {}
}

/* ===== المنيو ===== */
function renderTabs() {
  tabsEl.innerHTML = CATEGORIES.map((c) =>
    `<button class="tab" role="tab" data-cat="${c.id}" aria-selected="${c.id === activeCat}">${c.name}</button>`
  ).join("");
}
function renderGrid() {
  gridEl.innerHTML = MENU.filter((m) => m.cat === activeCat).map((m) => `
    <article class="item ${m.hot ? "hot" : ""}">
      <h3>${m.name}</h3>
      <p>${m.desc}</p>
      <div class="row">
        <span class="price">${m.price} جنيه</span>
        <button class="add" data-id="${m.id}">زوّد للسلة</button>
      </div>
    </article>`).join("");
}
tabsEl.addEventListener("click", (e) => {
  const t = e.target.closest(".tab");
  if (!t) return;
  activeCat = t.dataset.cat;
  renderTabs();
  renderGrid();
});
gridEl.addEventListener("click", (e) => {
  const b = e.target.closest(".add");
  if (!b) return;
  change(b.dataset.id, 1);
  const old = b.textContent;
  b.textContent = "اتزوّد ✓";
  setTimeout(() => (b.textContent = old), 900);
});

/* ===== السلة ===== */
function change(id, d) {
  cart[id] = (cart[id] || 0) + d;
  if (cart[id] <= 0) delete cart[id];
  save();
  renderCart();
}
function renderCart() {
  const ids = Object.keys(cart);
  let total = 0, count = 0;
  $("#cartItems").innerHTML = ids.length
    ? ids.map((id) => {
        const m = MENU.find((x) => x.id == id);
        if (!m) return "";
        total += m.price * cart[id];
        count += cart[id];
        return `<li>
          <span class="nm">${m.name}<br><small>${m.price * cart[id]} جنيه</small></span>
          <span class="qty">
            <button data-id="${id}" data-d="-1" aria-label="نقّص">−</button>
            <span>${cart[id]}</span>
            <button data-id="${id}" data-d="1" aria-label="زوّد">+</button>
          </span></li>`;
      }).join("")
    : `<li class="empty">السلة فاضية. اختار من المنيو وابدأ طلبك.</li>`;
  $("#cartTotal").textContent = total;
  $("#cartCount").textContent = count;
}
$("#cartItems").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-id]");
  if (b) change(b.dataset.id, +b.dataset.d);
});

function openCart(open) {
  cartEl.classList.toggle("open", open);
  overlay.classList.toggle("show", open);
}
$("#cartBtn").addEventListener("click", () => openCart(true));
$("#closeCart").addEventListener("click", () => openCart(false));
overlay.addEventListener("click", () => openCart(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") openCart(false); });
$("#clearCart").addEventListener("click", () => { cart = {}; save(); renderCart(); });

/* ===== إرسال الطلب على واتساب ===== */
$("#sendOrder").addEventListener("click", () => {
  const ids = Object.keys(cart);
  if (!ids.length) { alert("السلة فاضية، اختار أكلك الأول."); return; }
  let total = 0;
  const lines = ids.map((id) => {
    const m = MENU.find((x) => x.id == id);
    total += m.price * cart[id];
    return `• ${m.name} × ${cart[id]} = ${m.price * cart[id]} جنيه`;
  });
  const msg = `أهلًا مهاب يميم، عايز أطلب:\n${lines.join("\n")}\n\nالإجمالي: ${total} جنيه\nالاسم والعنوان:`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
});

/* ===== تشغيل ===== */
$("#year").textContent = new Date().getFullYear();
renderTabs();
renderGrid();
renderCart();
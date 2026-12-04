// Dữ liệu mẫu — thay bằng API gz_platform khi tích hợp
const GAME = { name: "Tên Game", avatar: "https://ossstaticos.ltgamesglobal.com/gamepayapios/apiupload/20251027/176153345136586479145645.png" };

const SERVERS = [
  { id: "s1", name: "S1 - Khởi Nguyên", roles: ["KiếmKhách01", "TiểuYêu"] },
  { id: "s2", name: "S2 - Long Đằng", roles: ["ThiênHạ", "VôDanh88"] },
  { id: "s3", name: "S3 - Phượng Vũ", roles: ["HànBăng"] },
];

const IMG_BASE = "https://ossstaticos.ltgamesglobal.com/gamepayapios/apiupload/20260612/";
const TABS = [
  { id: "voucher", name: "Voucher" },
  { id: "valuepack", name: "Value Pack" },
  { id: "pavilion", name: "Exquisite Pavilion first recharge" },
];
const PACKAGES = [
  // Tab: Voucher
  { id: 1, group: "voucher", name: "Voucher×499", price: 4.99, img: IMG_BASE + "178125266136586479143390.jpg?x-oss-process=image/resize,w_220" },
  { id: 2, group: "voucher", name: "Voucher×999", price: 9.99, img: IMG_BASE + "178125282336586479148737.jpg?x-oss-process=image/resize,w_220" },
  { id: 3, group: "voucher", name: "Voucher×1999", price: 19.99, img: IMG_BASE + "178125286736586479148439.jpg?x-oss-process=image/resize,w_220" },
  { id: 4, group: "voucher", name: "Voucher×4999", price: 49.99, img: IMG_BASE + "178125294836586479146403.jpg?x-oss-process=image/resize,w_220" },
  { id: 5, group: "voucher", name: "Voucher×9999", price: 99.99, img: IMG_BASE + "178125300236586479142969.jpg?x-oss-process=image/resize,w_220" },
  { id: 6, group: "voucher", name: "Voucher×19999", price: 199.99, img: IMG_BASE + "178125305636586479145751.jpg?x-oss-process=image/resize,w_220" },
  { id: 7, group: "voucher", name: "Voucher×29999", price: 299.99, img: IMG_BASE + "178125309736586479141993.jpg?x-oss-process=image/resize,w_220" },
  { id: 8, group: "voucher", name: "Voucher×39999", price: 399.99, img: IMG_BASE + "178125335036586479141129.jpg?x-oss-process=image/resize,w_220" },
  { id: 9, group: "voucher", name: "Voucher×49999", price: 499.99, img: IMG_BASE + "178125344536586479147648.jpg?x-oss-process=image/resize,w_220" },
  { id: 10, group: "voucher", name: "Voucher×99999", price: 999.99, img: IMG_BASE + "178125360236586479148509.jpg?x-oss-process=image/resize,w_220" },
  { id: 11, group: "voucher", name: "Voucher×299999", price: 2999.99, img: IMG_BASE + "178125390936586479147630.jpg?x-oss-process=image/resize,w_220" },
  // Tab: Value Pack (dữ liệu mẫu)
  { id: 21, group: "valuepack", name: "Gói Tu Luyện", price: 0.99, img: IMG_BASE + "178125269636586479144529.jpg?x-oss-process=image/resize,w_220" },
  { id: 22, group: "valuepack", name: "Gói Tiến Bảo", price: 4.99, img: IMG_BASE + "178125288836586479146066.jpg?x-oss-process=image/resize,w_220" },
  { id: 23, group: "valuepack", name: "Gói Tuần · 7 Ngày", price: 9.99, img: IMG_BASE + "178125295436586479147348.jpg?x-oss-process=image/resize,w_220" },
  { id: 24, group: "valuepack", name: "Gói Tháng · 30 Ngày", price: 19.99, img: IMG_BASE + "178125300836586479146658.jpg?x-oss-process=image/resize,w_220" },
  { id: 25, group: "valuepack", name: "Gói Tài Nguyên", price: 49.99, img: IMG_BASE + "178125310236586479148630.jpg?x-oss-process=image/resize,w_220" },
  { id: 26, group: "valuepack", name: "Gói Chí Tôn", price: 99.99, img: IMG_BASE + "178125335836586479141648.jpg?x-oss-process=image/resize,w_220" },
  // Tab: Exquisite Pavilion first recharge (dữ liệu mẫu)
  { id: 31, group: "pavilion", name: "Lầu Tinh Tế · Nạp Lần Đầu", price: 0.99, img: IMG_BASE + "178125354836586479147231.jpg?x-oss-process=image/resize,w_220" },
];

// Icon lấy từ gz_portal/frontend/public/icons
const METHODS = [
  { id: "momo", name: "Ví MoMo", desc: "Quét QR / app", icon: "assets/pay/momo.png" },
  { id: "atm", name: "Thẻ ATM", desc: "Napas nội địa", icon: "assets/pay/atm.png" },
  { id: "visa", name: "Visa / Master", desc: "Thẻ quốc tế", icon: "assets/pay/visa.png" },
  { id: "card", name: "Thẻ cào", desc: "Viettel, Vina, Mobi", icon: "assets/pay/card.png" },
  { id: "gcoin", name: "Gcoin", desc: "Số dư tài khoản", icon: "assets/pay/xcoin.png" },
];

// Cửa hàng điểm — clone pshop.ltgamesglobal.com/99
const PS_ICON = "https://ossstaticos.ltgamesglobal.com/static/common/images/pshopImages/";
const PS_IMG = "https://ltcososs.boltray.com/ltc/post/";
const POINTS = 165000; // điểm mẫu
let storeCat = "all";
const STORE_CATS = [
  { id: "all", name: "All Items" },
  { id: "promo", name: "Top-up Promo" },
  { id: "pack", name: "Game Pack" },
];
const STORE_ITEMS = [
  { id: 1, cat: "pack", name: "[Skyblade] Springfruit Pack", price: 16500, limit: "Weekly Limit 2pcs", img: PS_IMG + "202604/c7ca385ee5cc4b16976eed426010ce3f.png" },
  { id: 2, cat: "pack", name: "[Skyblade] Citta Insight Pack", price: 18150, limit: "Weekly Limit 2pcs", img: PS_IMG + "202604/3b9b3d1613844baca4a603060bf44f65.png" },
  { id: 3, cat: "pack", name: "[Skyblade] Artifact Upgrade Pack", price: 26400, limit: "Weekly Limit 2pcs", img: PS_IMG + "202604/01371f251ab54de9b26defbafb678c06.png" },
  { id: 4, cat: "pack", name: "[Skyblade] Smithrite Pack", price: 33000, limit: "Weekly Limit 2pcs", img: PS_IMG + "202604/a5bed4670b9047159a504237132a8702.png" },
  { id: 5, cat: "pack", name: "[Skyblade] Starchart Pack", price: 66000, limit: "Weekly Limit 2pcs", img: PS_IMG + "202604/df25ec263b3a49c68e3e9016eb4363a2.png" },
  { id: 6, cat: "promo", name: "[Skyblade] 15% Off Coupon for 499 Voucher", price: 8250, limit: "Daily Limit 5pcs", img: PS_IMG + "202606/020b145586a74fe782956c6aeb588e37.png" },
  { id: 7, cat: "promo", name: "[Skyblade] 30% Off Coupon for 999 Voucher", price: 33000, limit: "Daily Limit 5pcs", img: PS_IMG + "202606/c25f6e87cdad4320b986606058c546c0.png" },
  { id: 8, cat: "promo", name: "[Skyblade] 20% Off Coupon for 1999 Voucher", price: 49500, limit: "Daily Limit 5pcs", img: PS_IMG + "202606/3385a41ad35842d18e549b08fd9ffcdb.png" },
  { id: 9, cat: "promo", name: "[Skyblade] 15% Off Coupon for 4999 Voucher", price: 82500, limit: "Daily Limit 5pcs", img: PS_IMG + "202606/6c18b490e6054b24a962e250fd2728f9.png" },
  { id: 10, cat: "promo", name: "[Skyblade] 15% Off Coupon for 9999 Voucher", price: 165000, limit: "Daily Limit 5pcs", img: PS_IMG + "202606/5c3ae73de71d47a681c84101c6dd48dd.png" },
];

const state = { tab: "voucher", server: null, role: null, pkg: null, pay: null };
const $ = (id) => document.getElementById(id);
const usd = (n) => "USD " + n.toFixed(2);

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 2200);
}

// Biến <select> thành ô chọn có tìm kiếm. <select> gốc vẫn giữ giá trị và phát sự kiện "change".
// Gọi el._ss.refresh() sau khi đổi danh sách option.
function searchSelect(sel) {
  const norm = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();
  const wrap = document.createElement("div");
  wrap.className = "ss";
  wrap.innerHTML = `
    <button type="button" class="ss-trigger"><span class="ss-val"></span></button>
    <div class="ss-pop" hidden>
      <input type="text" class="ss-search" placeholder="Tìm kiếm…" autocomplete="off" />
      <ul class="ss-list" role="listbox"></ul>
    </div>`;
  sel.after(wrap);
  sel.hidden = true;
  const trigger = wrap.querySelector(".ss-trigger");
  const val = wrap.querySelector(".ss-val");
  const pop = wrap.querySelector(".ss-pop");
  const input = wrap.querySelector(".ss-search");
  const list = wrap.querySelector(".ss-list");
  let active = -1;

  const opts = () => [...sel.options].filter((o) => o.value !== "");
  const items = () => [...list.querySelectorAll("li[data-v]")];

  function refresh() {
    const cur = sel.options[sel.selectedIndex];
    val.textContent = cur ? cur.text : "";
    trigger.classList.toggle("placeholder", !sel.value);
    trigger.disabled = sel.disabled;
    if (sel.disabled) close();
  }

  function renderList() {
    const q = norm(input.value.trim());
    const found = opts().filter((o) => norm(o.text).includes(q));
    list.innerHTML = "";
    found.forEach((o) => {
      const li = document.createElement("li");
      li.dataset.v = o.value;
      li.textContent = o.text;
      li.setAttribute("role", "option");
      if (o.value === sel.value) li.classList.add("sel");
      list.append(li);
    });
    if (!found.length) list.innerHTML = '<li class="ss-empty">Không tìm thấy kết quả</li>';
    setActive(Math.max(0, found.findIndex((o) => o.value === sel.value)));
  }

  function setActive(i) {
    const li = items();
    if (!li.length) return (active = -1);
    active = (i + li.length) % li.length;
    li.forEach((x, k) => x.classList.toggle("act", k === active));
    li[active].scrollIntoView({ block: "nearest" });
  }

  function open() {
    if (sel.disabled) return;
    document.querySelectorAll(".ss.open").forEach((w) => w !== wrap && w._close());
    wrap.classList.add("open");
    pop.hidden = false;
    input.value = "";
    renderList();
    input.focus();
  }

  function close() {
    wrap.classList.remove("open");
    pop.hidden = true;
  }

  function pick(v) {
    sel.value = v;
    sel.dispatchEvent(new Event("change", { bubbles: true }));
    refresh();
    close();
    trigger.focus();
  }

  trigger.addEventListener("click", () => (pop.hidden ? open() : close()));
  trigger.addEventListener("keydown", (e) => {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) { e.preventDefault(); open(); }
  });
  input.addEventListener("input", renderList);
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive(active + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(active - 1); }
    else if (e.key === "Enter") { e.preventDefault(); const li = items()[active]; if (li) pick(li.dataset.v); }
    else if (e.key === "Escape") { close(); trigger.focus(); }
  });
  list.addEventListener("click", (e) => {
    const li = e.target.closest("li[data-v]");
    if (li) pick(li.dataset.v);
  });
  document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) close(); });

  wrap._close = close;
  sel._ss = { refresh, trigger };
  refresh();
}

function renderGame() {
  $("gameName").textContent = GAME.name;
  if (GAME.avatar) $("gameAvatar").innerHTML = `<img src="${GAME.avatar}" alt="">`;
}

function renderServers() {
  $("server").innerHTML += SERVERS.map((s) => `<option value="${s.id}">${s.name}</option>`).join("");
}

function renderRoles() {
  const sel = $("role");
  const sv = SERVERS.find((s) => s.id === state.server);
  sel.innerHTML = '<option value="">-- Chọn nhân vật --</option>' +
    (sv ? sv.roles.map((r) => `<option>${r}</option>`).join("") : "");
  sel.disabled = !sv;
  sel._ss?.refresh();
}

function renderTabs() {
  $("pkgTabs").innerHTML = TABS.map((t) => `
    <li class="item${state.tab === t.id ? " active" : ""}" data-id="${t.id}"><i class="txt">${t.name}</i></li>`).join("");
}

function renderPackages() {
  $("pkgGrid").innerHTML = PACKAGES.filter((p) => p.group === state.tab).map((p) => `
    <button class="pkg${state.pkg === p.id ? " on" : ""}" data-id="${p.id}">
      <div class="pkg-img"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
      <div class="pkg-name">${p.name}</div>
      <div class="pkg-price">${usd(p.price)}</div>
    </button>`).join("");
}

function renderMethods() {
  $("payGrid").innerHTML = METHODS.map((m) => `
    <button class="pay${state.pay === m.id ? " on" : ""}" data-id="${m.id}">
      <img class="ico" src="${m.icon}" alt="">
      <span><div class="nm">${m.name}</div><div class="ds">${m.desc}</div></span>
    </button>`).join("");
}

function renderStoreCats() {
  $("pstoreTabs").innerHTML = STORE_CATS.map((c) => `
    <li class="item${storeCat === c.id ? " active" : ""}" data-id="${c.id}"><i class="txt">${c.name}</i></li>`).join("");
}

function renderStoreItems() {
  $("pstoreGrid").innerHTML = STORE_ITEMS.filter((i) => storeCat === "all" || i.cat === storeCat).map((i) => `
    <button class="pitem" data-id="${i.id}">
      <span class="pitem-limit">${i.limit}<img src="${PS_ICON}goods-item-label.png" alt=""></span>
      <span class="pitem-img"><img src="${i.img}" alt="${i.name}" loading="lazy"></span>
      <span class="pitem-name">${i.name}</span>
      <span class="pitem-price"><img src="${PS_ICON}price-icon.png" alt="">${i.price.toLocaleString("en-US")}</span>
    </button>`).join("");
}

function renderSummary() {
  const sv = SERVERS.find((s) => s.id === state.server);
  const pk = PACKAGES.find((p) => p.id === state.pkg);
  const pm = METHODS.find((m) => m.id === state.pay);
  $("sServer").textContent = sv ? sv.name : "—";
  $("sRole").textContent = state.role || "—";
  $("sPkg").textContent = pk ? pk.name : "—";
  $("sPay").textContent = pm ? pm.name : "—";
  const total = pk ? usd(pk.price) : "USD 0.00";
  $("sTotal").textContent = total;
  $("mTotal").textContent = total;
  $("mPkg").textContent = pk ? pk.name : "Chưa chọn gói";
  const miss = missing();
  $("sHint").textContent = miss ? miss.msg : "";
  document.querySelectorAll(".btn-primary").forEach((b) => b.classList.toggle("ready", !miss));
  document.querySelectorAll(".box.need").forEach((b) => b.classList.remove("need"));
}

// Bước đầu tiên còn thiếu (theo thứ tự trên trang)
function missing() {
  if (!state.server) return { box: "stepRole", focus: "server", msg: "Vui lòng chọn máy chủ" };
  if (!state.role) return { box: "stepRole", focus: "role", msg: "Vui lòng chọn nhân vật" };
  if (!state.pkg) return { box: "stepPkg", msg: "Vui lòng chọn gói nạp" };
  if (!state.pay) return { box: "stepPay", msg: "Vui lòng chọn phương thức thanh toán" };
  return null;
}

$("server").addEventListener("change", (e) => {
  state.server = e.target.value || null;
  state.role = null;
  renderRoles();
  renderSummary();
});

$("role").addEventListener("change", (e) => {
  state.role = e.target.value || null;
  renderSummary();
});

$("pkgTabs").addEventListener("click", (e) => {
  const li = e.target.closest(".item");
  if (!li || state.tab === li.dataset.id) return;
  state.tab = li.dataset.id;
  // Gói đang chọn thuộc tab khác thì bỏ chọn
  const cur = PACKAGES.find((p) => p.id === state.pkg);
  if (cur && cur.group !== state.tab) state.pkg = null;
  renderTabs();
  renderPackages();
  renderSummary();
});

$("pkgGrid").addEventListener("click", (e) => {
  const b = e.target.closest(".pkg");
  if (!b) return;
  state.pkg = Number(b.dataset.id);
  renderPackages();
  renderSummary();
});

$("payGrid").addEventListener("click", (e) => {
  const b = e.target.closest(".pay");
  if (!b) return;
  state.pay = b.dataset.id;
  renderMethods();
  renderSummary();
});

// Purchase / Events
$("subNav").addEventListener("click", (e) => {
  const li = e.target.closest(".item");
  if (!li || li.classList.contains("active")) return;
  document.querySelectorAll("#subNav .item").forEach((x) => x.classList.toggle("active", x === li));
  $("panelPurchase").hidden = li.dataset.id !== "purchase";
  $("panelEvents").hidden = li.dataset.id !== "events";
});

// Chuyển view ở header: Nạp game / Points Store
function showView(id) {
  $("viewTopup").hidden = id !== "viewTopup";
  $("viewPoints").hidden = id !== "viewPoints";
  document.querySelectorAll(".hd-nav a[data-view]").forEach((a) => a.classList.toggle("active", a.dataset.view === id));
  document.body.classList.toggle("store-mode", id === "viewPoints");
}

document.querySelectorAll(".hd-nav a[data-view]").forEach((a) => {
  a.addEventListener("click", (e) => { e.preventDefault(); showView(a.dataset.view); });
});

$("pstoreTabs").addEventListener("click", (e) => {
  const li = e.target.closest(".item");
  if (!li || storeCat === li.dataset.id) return;
  storeCat = li.dataset.id;
  renderStoreCats();
  renderStoreItems();
});

$("pstoreGrid").addEventListener("click", (e) => {
  const b = e.target.closest(".pitem");
  if (!b) return;
  const it = STORE_ITEMS.find((x) => x.id === Number(b.dataset.id));
  toast(`Đổi "${it.name}" · ${it.price.toLocaleString("en-US")} điểm (chưa tích hợp)`);
});

function submit() {
  const miss = missing();
  if (miss) {
    const box = $(miss.box);
    box.classList.remove("need");
    void box.offsetWidth; // chạy lại animation
    box.classList.add("need");
    box.scrollIntoView({ behavior: "smooth", block: "center" });
    if (miss.focus) {
      const el = $(miss.focus);
      (el._ss ? el._ss.trigger : el).focus({ preventScroll: true });
    }
    toast(miss.msg);
    return;
  }
  // TODO: gọi API tạo đơn của gz_platform, rồi chuyển hướng sang cổng thanh toán
  console.log("Order:", { ...state });
  toast("Đang tạo đơn hàng…");
}
$("btnPay").addEventListener("click", submit);
$("mPay").addEventListener("click", submit);
$("btnLogin").addEventListener("click", () => toast("Chức năng đăng nhập chưa tích hợp"));

renderGame();
renderServers();
searchSelect($("server"));
searchSelect($("role"));
renderTabs();
renderPackages();
renderMethods();
renderSummary();
renderStoreCats();
renderStoreItems();
$("pointsBal").textContent = POINTS.toLocaleString("en-US");

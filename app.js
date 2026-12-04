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

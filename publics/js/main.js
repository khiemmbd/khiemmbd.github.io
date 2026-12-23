/* =====================================================================
 * DÒNG MÁU ANH HÙNG — ĐÊM NOEL DIỆU KỲ | script giao diện landing
 *
 * - Giữ tên hàm / id / class giống landing cũ (uu-dai-nap-24) để phần tích
 *   hợp API có thể copy lại: openPopup, closePopup, requireLogin, getCode,
 *   checkDailyRecharge, showHistory, getFanpageLink ...
 * - Các chỗ ghi chú `TODO API` là chỗ thay bằng $.ajax thật.
 * ===================================================================== */

var IMG = 'publics/images/';

/* ---------------------------------------------------------------------
 * 1. CẤU HÌNH
 * ------------------------------------------------------------------- */
var CONFIG = {
    // TODO: cập nhật thời gian kết thúc sự kiện (giờ Việt Nam, GMT+7)
    endTime: '2026-12-24T23:59:59+07:00',

    // true  = xem giao diện không cần đăng nhập
    // TODO API: đặt false khi tích hợp xong để bắt buộc đăng nhập
    demoMode: true,

    links: {
        home: '/',
        payment: 'https://zoneplay.vn/payment',
        fanpage: '725038787368879',
        group: '933550322381286',
    },

    // Santa vi vu: mỗi lượt chơi mở ngẫu nhiên 1 mảnh châu lục (7 mảnh)
    santa: {
        // số lượt chơi khi xem thử; TODO API: thay bằng số lượt còn lại của tài khoản
        turns: 10,
    },
};

/* ---------------------------------------------------------------------
 * 2. DỮ LIỆU GIAO DIỆN (theo design — thay bằng dữ liệu API khi tích hợp)
 * ------------------------------------------------------------------- */

// BXH đua top: 10 hạng, mỗi hạng 4 ô quà — ảnh gift_bxh_1-4 dùng chung cho
// hạng 1 → 10, chỉ khác số lượng theo hạng (hạng 4 → 10 cùng mức quà)
var BXH_GIFTS = [
    { icon: IMG + 'all_gift/gift_bxh_1.webp', label: 'KC' },
    { icon: IMG + 'all_gift/gift_bxh_2.webp', label: 'Bonus Vàng (1h)' },
    { icon: IMG + 'all_gift/gift_bxh_3.webp', label: 'Chìa Khoá Thần Ban' },
    { icon: IMG + 'all_gift/gift_bxh_4.webp', label: 'Tinh Hoa Thần Ban' },
];

// số lượng quà theo hạng, theo thứ tự BXH_GIFTS — hạng không liệt kê (4 → 10) dùng mảng hạng 4
var BXH_GIFT_QTY = {
    1: [20000, 100, 3, 500000],
    2: [10000, 80, 2, 300000],
    3: [8000, 50, 1, 200000],
    4: [5000, 30, 1, 100000],
};

var BXH_TOP = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (rank) {
    const qty = BXH_GIFT_QTY[Math.min(rank, 4)];
    return {
        name: '',
        gifts: BXH_GIFTS.map(function (gift, i) {
            return { icon: gift.icon, name:'*' + qty[i] };
        }),
    };
});

// Quà nhận được khi rung cây (popup "Lần Rung Cây này nhận Được").
// File gift-N.webp được cắt theo thứ tự cột trong design (1,3,5 = hàng 1; 2,4,6 = hàng 2)
// nên thứ tự hiển thị theo hàng là 1, 3, 5, 2, 4, 6.
var TREE_REWARDS = [
    { icon: IMG + 'popup/gift-1.webp', qty: '*00' },
    { icon: IMG + 'popup/gift-3.webp', qty: '*00' },
    { icon: IMG + 'popup/gift-5.webp', qty: '*00' },
    { icon: IMG + 'popup/gift-2.webp', qty: '*00' },
    { icon: IMG + 'popup/gift-4.webp', qty: '*00' },
    { icon: IMG + 'popup/gift-6.webp', qty: '*00' },
];

// Popup "Tích nạp nhận quà": 16 ô như design (4 ô cuối trong design là bản sao
// của 4 ô trước — xoá bớt trong mảng này nếu danh sách thật ít hơn)
var TICH_NAP_GIFTS = [
    { name: 'Rương Rune Cao cấp IV *4', img: 'gift_tab2_charge_1', point: 250 },
    { name: 'Trang Bị Vĩnh Hằng Ngẫu Nhiên *1', img: 'gift_tab2_charge_2', point: 500 },
    { name: 'Rương Rune Cao cấp IV *8', img: 'gift_tab2_charge_3', point: 1000 },
    { name: 'Nhẫn Cưới *50', img: 'gift_tab2_charge_4', point: 2500, bonus: '+5 huyết ấn' },
    { name: 'Bonus Vàng (1h) *20', img: 'gift_tab2_charge_5', point: 5000, bonus: '+5 huyết ấn' },
    { name: 'Sư Vương Trên Mây *1', img: 'gift_tab2_charge_6', point: 10000, bonus: '+10 huyết ấn' },
    { name: 'Tinh Thể Triệu Hồi *100', img: 'gift_tab2_charge_7', point: 20000 },
    { name: 'Nhẫn Cưới *100', img: 'gift_tab2_charge_8', point: 30000, bonus: '+15 huyết ấn' },
    { name: 'Rương Rune VII *4', img: 'gift_tab2_charge_9', point: 50000, bonus: '+20 huyết ấn' },
    { name: 'Chìa Khóa Thần Ban *1', img: 'gift_tab2_charge_10', point: 75000 },
    { name: 'La Bàn Thăng Hoa *10', img: 'gift_tab2_charge_11', point: 100000, bonus: '+25 huyết ấn' },
    { name: 'Rương Rune IX *1', img: 'gift_tab2_charge_12', point: 150000, bonus: '+30 huyết ấn' },
    { name: 'Tinh Hoa Thần Ban *100000', img: 'gift_tab2_charge_13', point: 200000 },
    { name: 'Chìa Khóa Thần Ban *1', img: 'gift_tab2_charge_14', point: 250000 },
    { name: 'Rương Rune IX *2', img: 'gift_tab2_charge_15', point: 350000 },
    { name: 'Rương Rune IX *2', img: 'gift_tab2_charge_16', point: 500000 },
];

// Popup "Đổi điểm nhận quà": mỗi hàng = các ô quà + nút giá vé
// Ảnh ô quà: all_gift/gift_tab2_change_{hàng}_{thứ tự} (hàng 1→6 có 4 ô, hàng 7→8 có 3 ô)
// Riêng ô cuối hàng 4 & 6 gộp 2 phần thưởng vào 1 ô
var DOI_DIEM_ROWS = [
    {
        price: '25 điểm',
        gifts: [
            { img: 'gift_tab2_change_1_1', name: 'Kim Cương<br> *656' },
            { img: 'gift_tab2_change_1_2', name: 'Năng Lượng<br> Tinh Tú *1000' },
            { img: 'gift_tab2_change_1_3', name: 'Bonus Vàng (1h)<br> *10' },
            { img: 'gift_tab2_change_1_4', name: 'Điểm Vip<br> *1000' },
        ],
    },
    {
        price: '150 điểm',
        gifts: [
            { img: 'gift_tab2_change_2_1', name: 'Kim Cương<br> *3280' },
            { img: 'gift_tab2_change_2_2', name: 'Rương Rune Cao Cấp VII *8' },
            { img: 'gift_tab2_change_2_3', name: 'Rương Rune Cao cấp IV *20' },
            { img: 'gift_tab2_change_2_4', name: 'Điểm Vip<br> *5000' },
        ],
    },
    {
        price: '150 điểm',
        gifts: [
            { img: 'gift_tab2_change_3_1', name: 'Kim Cương<br> *3280' },
            { img: 'gift_tab2_change_3_2', name: 'Keo Hội Tụ<br> *5' },
            { img: 'gift_tab2_change_3_3', name: 'VP Dung Hợp Thánh Hồn II *5' },
            { img: 'gift_tab2_change_3_4', name: 'Điểm Vip<br> *5000' },
        ],
    },
    {
        price: '150 điểm',
        gifts: [
            { img: 'gift_tab2_change_4_1', name: 'Kim Cương<br> *3280' },
            { img: 'gift_tab2_change_4_2', name: 'Hoa Hẹn Hò<br> *150' },
            { img: 'gift_tab2_change_4_3', name: 'Nhẫn Cưới<br> *150' },
            { img: 'gift_tab2_change_4_4', name: 'Thuốc Năng Lượng<br> *900' },
        ],
    },
    {
        price: '150 điểm',
        gifts: [
            { img: 'gift_tab2_change_5_1', name: 'Kim Cương<br> *3280' },
            { img: 'gift_tab2_change_5_2', name: 'Tinh Thể<br> Triệu Hồi *300' },
            { img: 'gift_tab2_change_5_3', name: 'Nhẫn Cưới<br> *10' },
            { img: 'gift_tab2_change_5_4', name: 'Điểm Vip<br> *5000' },
        ],
    },
    {
        price: '150 điểm',
        gifts: [
            { img: 'gift_tab2_change_6_1', name: 'Kim Cương<br> *1640' },
            { img: 'gift_tab2_change_6_2', name: 'Gói Tình Yêu<br> *500' },
            { img: 'gift_tab2_change_6_3', name: 'Trang Sức<br> *500' },
            { img: 'gift_tab2_change_6_4', name: 'Nhẫn *500' },
        ],
    },
    {
        price: '75 điểm',
        gifts: [
            { img: 'gift_tab2_change_7_1', name: 'Kim Cương<br> *3230' },
            { img: 'gift_tab2_change_7_2', name: 'Tàn Lửa<br> Tân Tinh *300' },
            { img: 'gift_tab2_change_7_3', name: 'Điểm Vip<br> *1500' },
        ],
    },
    {
        price: '75 điểm',
        gifts: [
            { img: 'gift_tab2_change_8_1', name: 'Kim Cương<br> *656' },
            { img: 'gift_tab2_change_8_2', name: 'Bonus Vàng (1h)<br> *50' },
            { img: 'gift_tab2_change_8_3', name: 'Điểm Vip<br> *1000' },
        ],
    },
];

// Santa vi vu: 7 mảnh châu lục theo số hiệu trên huy hiệu trong design (1 → 7)
var PIECES = ['Châu Âu', 'Châu Á', 'Châu Phi', 'Châu Mỹ', 'Châu Úc', 'Nam Cực', 'Bắc Cực'].map(function (name, index) {
    return {
        id: index + 1,
        name: name,
        icon: IMG + 'tab3/piece-' + (index + 1) + '.webp',
        iconOpen: IMG + 'tab3/piece-' + (index + 1) + '-open.webp',
    };
});

// Kho mảnh của hội viên (số mảnh đang có theo số hiệu) — dùng cho popup Trao đổi mảnh
// TODO API: thay bằng dữ liệu thật
var SHARDS = [2, 1, 3, 1, 1, 2, 1].map(function (qty, index) {
    return { id: index + 1, qty: qty };
});

// Mã hội viên (bạn bè dùng mã này để tặng mảnh)
// TODO API: lấy từ thông tin tài khoản đăng nhập
var USER = { code: 'Anhkiembeo' };

// Nội dung thể lệ theo từng mục
var THE_LE = {
    // "Santa vi vu": nội dung in giữa như design
    santa: 'Mỗi lượt <strong>Vi Vu</strong> sẽ ngẫu nhiên mở một trong 7 mảnh châu lục: Châu Âu, Châu Á, Châu Phi, Châu Mỹ, Châu Úc, Nam Cực, Bắc Cực. Mở đủ 7 mảnh để hoàn thành bản đồ thế giới. Mảnh thừa có thể tặng cho bạn bè qua mục <strong>Đổi Mảnh</strong>.',
    // TODO: cập nhật thể lệ các mục còn lại
    tree: '📅 <strong>Thời gian:</strong> đang cập nhật<br><br>📜 <strong>Thể lệ:</strong> đang cập nhật',
    home: '📅 <strong>Thời gian:</strong> đang cập nhật<br><br>📜 <strong>Thể lệ:</strong> đang cập nhật',
};

/* ---------------------------------------------------------------------
 * 3. LOADER & TRẠNG THÁI ĐĂNG NHẬP (giống landing cũ)
 * ------------------------------------------------------------------- */
function showLoading() {
    $('.load-api').css('display', 'flex');
}

function hideLoading() {
    $('.load-api').css('display', 'none');
}

function setItemWithExpiry(key, value, ttlHours) {
    const item = {
        value: value,
        expiry: new Date().getTime() + ttlHours * 60 * 60 * 1000,
    };
    localStorage.setItem(key, JSON.stringify(item));
}

function getItemWithExpiry(key) {
    const itemStr = localStorage.getItem(key);
    if (!itemStr) return null;

    const item = JSON.parse(itemStr);
    if (new Date().getTime() > item.expiry) {
        localStorage.removeItem(key);
        return null;
    }
    return item.value;
}

const STORAGE_KEYS = {
    APP_KEY: 'app_key_noel_gp01',
    AUTH_ID: 'auth_id_noel_gp01',
    ACCESS_TOKEN: 'access_token_noel_gp01',
};

function getAuthId() {
    return getItemWithExpiry(STORAGE_KEYS.AUTH_ID) || '';
}

function getAccessToken() {
    return getItemWithExpiry(STORAGE_KEYS.ACCESS_TOKEN) || '';
}

function isLoggedIn() {
    return !!getItemWithExpiry(STORAGE_KEYS.APP_KEY) ||
        !!getItemWithExpiry(STORAGE_KEYS.AUTH_ID) ||
        !!getItemWithExpiry(STORAGE_KEYS.ACCESS_TOKEN);
}

function requireLogin() {
    if (CONFIG.demoMode || isLoggedIn()) {
        return true;
    }
    openPopup('popup-dang-nhap');
    return false;
}

function logout() {
    localStorage.removeItem(STORAGE_KEYS.APP_KEY);
    localStorage.removeItem(STORAGE_KEYS.AUTH_ID);
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    location.reload();
}

function showToast(icon, message) {
    if (typeof Swal === 'undefined') {
        notify(message);
        return;
    }
    Swal.fire({
        icon: icon,
        title: 'Thông báo',
        text: message,
        width: '400px',
    });
}

/* ---------------------------------------------------------------------
 * 4. POPUP
 * ------------------------------------------------------------------- */

/**
 * Mở popup theo id.
 * @param {string} element id popup, ví dụ 'popup-thong-bao'
 * @param {string} mess   nội dung HTML của #popup_mess-noti (có thể bỏ trống)
 * @param {string} mess2  giữ tương thích landing cũ (không dùng)
 * @param {string} image  giữ tương thích landing cũ (không dùng)
 * @param {string} giftCode có giá trị → hiện khung mã code + nút copy
 */
function openPopup(element, mess, mess2, image, giftCode) {
    closePopup();
    $('#popup').addClass('active');
    $('#backdrop').addClass('active');
    $('html').addClass('no-scroll');
    $('#' + element).addClass('active');

    if (mess) {
        $('#popup_mess-noti').html(mess);
    }
    if (giftCode) {
        $('#giftcode-text').text(giftCode);
        $('#giftcode-wrapper').show();
    }

    // đưa focus vào nút Đóng để bàn phím thao tác được ngay
    $('#' + element).find('.btn-close').trigger('focus');
}

function closePopup() {
    $('html').removeClass('no-scroll');
    $('#popup').removeClass('active');
    $('#backdrop').removeClass('active');
    $('.item-popup').removeClass('active');

    // đưa popup thông báo về trạng thái mặc định (chỉ hiện chữ)
    $('#popup_mess-noti').empty().show();
    $('#giftcode-wrapper').hide();
    $('#reward-grid').removeClass('show').empty();
    $('#thong-bao-title').hide().empty();
}

// thông báo dạng chữ
function notify(message) {
    openPopup('popup-thong-bao', message);
}

// thông báo kèm lưới quà nhận được (dùng cho rung cây)
function showRewards(title, rewards) {
    const html = rewards.map(function (gift) {
        return '<div class="item">' +
            '<img class="bg-item" src="' + IMG + 'bg-item.webp" alt="" />' +
            '<img class="icon" src="' + gift.icon + '" alt="" />' +
            '<span class="qty">' + gift.qty + '</span>' +
            '</div>';
    }).join('');

    openPopup('popup-thong-bao');
    $('#popup_mess-noti').hide();
    $('#reward-grid').html(html).addClass('show');
    $('#thong-bao-title').text(title).show();
}

// chỗ chưa nối API: báo để biết nút nào còn chờ tích hợp
function apiPending(feature) {
    notify('Tính năng <strong>' + feature + '</strong> đang chờ tích hợp API.');
}

/** Chép văn bản vào clipboard: dùng Clipboard API, không được thì dùng cách cũ; xong gọi done(). */
function copyToClipboard(value, done) {
    const fallback = function () {
        fallbackCopy(value);
        done();
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done, fallback);
    } else {
        fallback();
    }
}

function copyGiftCode() {
    const $btn = $('#giftcode-wrapper button');
    copyToClipboard($('#giftcode-text').text(), function () {
        $btn.text('Đã copy!');
        setTimeout(function () {
            $btn.text('Copy');
        }, 1500);
    });
}

function fallbackCopy(value) {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
    } catch (err) {
        console.error('Copy failed:', err);
    }
    document.body.removeChild(textarea);
}

/* ---------------------------------------------------------------------
 * 5. THỂ LỆ / LỊCH SỬ / ĐĂNG NHẬP
 * ------------------------------------------------------------------- */
function openTheLe(section) {
    const $content = $('#the-le-content');
    // "santa" là nội dung ngắn in giữa như design, thể lệ dài thì căn trái
    $content.toggleClass('left', section !== 'santa').html(THE_LE[section] || THE_LE.home);
    openPopup('popup-the-le');
}

function showHistory() {
    if (!requireLogin()) {
        return;
    }
    openPopup('popup-lich-su');
    loadHistory();
}

function loadHistory() {
    // TODO API: POST gp01/history { auth_id, access_token }
    //   → render từng dòng: STT | Mã Code | Loại Code | Thời gian | nút COPY
    $('#lich-su-nhan-code').html('<tr><td colspan="5" class="empty">Bạn chưa nhận code nào</td></tr>');
}

function checkLogin() {
    if (isLoggedIn()) {
        notify('Hộ Vệ đã đăng nhập rồi nha!');
        return;
    }
    openPopup('popup-dang-nhap');
}

function submitLogin() {
    const username = $('#phone_number').val().trim();
    const password = $('#password').val().trim();
    const agree = $('#dieu-khoan').is(':checked');

    if (username === '' || password === '') {
        showToast('error', 'Số điện thoại và mật khẩu không được bỏ trống!');
        return;
    }
    if (!/^\d{10}$/.test(username)) {
        showToast('error', 'Số điện thoại không đúng định dạng!');
        return;
    }
    if (!agree) {
        showToast('warning', 'Vui lòng đồng ý với điều khoản trước khi đăng nhập!');
        return;
    }

    // TODO API: POST gp01/login/zoneplay { username, password, _token }
    //   thành công → setItemWithExpiry(STORAGE_KEYS.APP_KEY / AUTH_ID / ACCESS_TOKEN, ..., 3)
    showToast('info', 'Chưa tích hợp API đăng nhập.');
}

/* ---------------------------------------------------------------------
 * 6. TAB 1 — ĐIỂM DANH
 * ------------------------------------------------------------------- */

/** Quà đăng nhập hằng ngày. @param {number} type 1 → 7 */
function getCode(type) {
    if (!requireLogin()) {
        return;
    }
    // TODO API: POST gp01/get-code { type, auth_id, access_token }
    apiPending('Nhận quà ngày ' + type);
}

/** Quà nạp 20K/ngày. @param {number} type 11 → 17 */
function checkDailyRecharge(type) {
    if (!requireLogin()) {
        return;
    }
    // TODO API: POST gp01/check-daily-recharge { type, auth_id, access_token }
    apiPending('Nhận quà nạp ngày ' + (type - 10));
}

/** Nút "Kiểm Tra Nạp" ở hero */
function checkRecharge() {
    if (!requireLogin()) {
        return;
    }
    // TODO API: kiểm tra / cập nhật mốc tích nạp rồi mở popup "Tích nạp nhận quà"
    apiPending('Kiểm Tra Nạp');
}

function updateCountdown() {
    const now = new Date().getTime();
    const end = new Date(CONFIG.endTime).getTime();
    let diff = Math.max(0, end - now);

    const days = Math.floor(diff / 86400000);
    diff -= days * 86400000;
    const hours = Math.floor(diff / 3600000);
    diff -= hours * 3600000;
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    $('#countdown-text').text(
        days + ' Ngày ' + hours + ' Giờ ' + minutes + ' Phút ' + seconds + ' Giây'
    );
}

/* ---------------------------------------------------------------------
 * 7. TAB 2 — CÂY THÔNG ƯỚC NGUYỆN
 * ------------------------------------------------------------------- */
function giftItemHtml(icon, name) {
    return '<div class="item">' +
        '<img class="bg-item" src="' + icon + '" alt="" />' +
        '<p class="name text-outline">' + name + '</p>' +
        '</div>';
}

function bxhRowHtml(rank, row, index) {
    const gifts = row.gifts.map(function (gift) {
        return giftItemHtml(gift.icon, gift.name);
    }).join('');

    return '<div class="bxh-row" style="transition-delay:' + (index * 0.08) + 's">' +
        '<span class="col-rank"><b class="text-gold">' + String(rank).padStart(2, '0') + '</b></span>' +
        '<span class="col-name">' + (row.name || '') + '</span>' +
        '<span class="col-gift">' + gifts + '</span>' +
        '</div>';
}

function renderBxh() {
    const html = BXH_TOP.map(function (row, index) {
        return bxhRowHtml(index + 1, row, index);
    }).join('');
    $('#bxh-body, #bxh-body-popup').html(html);
}

/**
 * Rung cây nhận quà.
 * @param {number} times số lần rung (1 / 10 / 50)
 */
function shakeTree(times) {
    if (!requireLogin()) {
        return;
    }

    const $tree = $('.tab2 .img-tree');
    if ($tree.hasClass('shaking')) {
        return;
    }
    $tree.addClass('shaking');

    // animationend có thể không bắn (trình duyệt tắt animation) nên chạy hẹn giờ dự phòng
    let done = false;
    const finish = function () {
        if (done) {
            return;
        }
        done = true;
        clearTimeout(fallback);
        $tree.removeClass('shaking');
        // TODO API: POST rung cây { times, auth_id, access_token }
        //   → showRewards('Lần Rung Cây này nhận Được', quà từ API)
        showRewards('Lần Rung Cây này nhận Được', TREE_REWARDS);
    };
    // treeShake chạy 0.5s x 3 lần = 1.5s; hẹn giờ dự phòng dài hơn một chút
    const fallback = setTimeout(finish, 1900);
    $tree.one('animationend', finish);
}

/** Nút "Xem Quà": xem danh sách quà của cây */
function showTreeRewards() {
    if (!requireLogin()) {
        return;
    }
    showRewards('Lần Rung Cây này nhận Được', TREE_REWARDS);
}

/* ---------------------------------------------------------------------
 * 8. TAB 3 — SANTA VI VU (mở mảnh châu lục)
 * ------------------------------------------------------------------- */
const santa = {
    rolling: false,                                // đang quay chọn mảnh
    timer: null,                                   // hẹn giờ của bước quay đang chạy
    turns: CONFIG.santa.turns,                     // TODO API: số lượt còn lại của tài khoản
    opened: new Array(PIECES.length).fill(false),  // mảnh đã mở, đánh theo số hiệu - 1
    shardSelected: 0,                              // mảnh đang chọn trong popup Trao đổi mảnh
};

function pieceLabel(piece) {
    return 'Mảnh ' + piece.id + ' - ' + piece.name;
}

function openedCount() {
    return santa.opened.filter(Boolean).length;
}

function updateSantaHud() {
    $('#santa-open').text(openedCount());
    $('#santa-turns').text(santa.turns);
    $('#santa-total').text(PIECES.length);
}

/** Nút "Vi Vu": tốn 1 lượt và ngẫu nhiên mở một mảnh chưa mở. */
function playSantaGame() {
    if (!requireLogin() || santa.rolling) {
        return;
    }

    const total = PIECES.length;
    if (openedCount() >= total) {
        notify('Bạn đã mở đủ ' + total + ' mảnh châu lục rồi!');
        return;
    }
    if (santa.turns <= 0) {
        notify('Bạn đã hết lượt chơi. Nhận thêm lượt ở mục <strong>Nhận Lượt</strong> nhé!');
        return;
    }

    // TODO API: POST gp01/santa/roll { auth_id, access_token }
    //   → { piece: số hiệu mảnh được mở, turns: số lượt còn lại } rồi gọi rollSanta(piece - 1)
    const pool = [];
    santa.opened.forEach(function (open, index) {
        if (!open) {
            pool.push(index);
        }
    });
    const picked = pool[Math.floor(Math.random() * pool.length)];

    santa.turns -= 1;
    rollSanta(picked);
}

/**
 * Quay chọn mảnh: vệt sáng chạy qua các mảnh chưa mở, chậm dần rồi dừng ở mảnh được mở.
 * @param {number} index vị trí mảnh được mở (số hiệu - 1)
 */
function rollSanta(index) {
    const $tab = $('.tab3');
    const $pieces = $tab.find('.piece');
    const pool = [];
    santa.opened.forEach(function (open, i) {
        if (!open || i === index) {
            pool.push(i);
        }
    });

    // dãy mảnh lần lượt được tô sáng, phần tử cuối là mảnh được mở
    const target = pool.indexOf(index);
    const steps = [];
    const total = pool.length + 4 + Math.floor(Math.random() * 4);
    for (let i = 0; i < total; i++) {
        steps.push(pool[(((target - (total - 1 - i)) % pool.length) + pool.length) % pool.length]);
    }

    santa.rolling = true;
    $tab.addClass('started rolling').find('.btn-play').attr('disabled', 'disabled');
    updateSantaHud();

    let delay = 70;
    const step = function () {
        $pieces.removeClass('hot').eq(steps.shift()).addClass('hot');
        if (steps.length) {
            delay = Math.min(330, delay * 1.18);
            santa.timer = setTimeout(step, delay);
        } else {
            santa.timer = null;
            openSantaPiece(index);
        }
    };
    step();
}

function openSantaPiece(index) {
    const $tab = $('.tab3');
    const $piece = $tab.find('.piece').eq(index);
    const piece = PIECES[index];

    $tab.removeClass('rolling');
    $tab.find('.piece').removeClass('hot');
    $piece.addClass('hit');
    santa.opened[index] = true;

    // mây tan dần trong vùng quanh châu lục
    const hole = $tab.find('.hole').eq(index)[0];
    hole.classList.add('open');
    openHole(hole);

    // huy hiệu nảy xong thì đổi sang bản vàng (đã mở)
    setTimeout(function () {
        $piece.removeClass('hit').addClass('open');
        $piece.find('img').attr('src', piece.iconOpen);
    }, 560);

    setTimeout(function () {
        $tab.find('.btn-play').removeAttr('disabled');
        santa.rolling = false;
        updateSantaHud();

        const done = openedCount();
        const message = 'Bạn đã mở <strong>' + pieceLabel(piece) + '</strong> (' + done + '/' + PIECES.length + ').';
        if (done >= PIECES.length) {
            // TODO API: nhận thưởng khi mở đủ bộ sưu tập
            notify('Chúc mừng! Bạn đã mở <strong>' + pieceLabel(piece) + '</strong> và hoàn thành đủ ' + PIECES.length + ' mảnh châu lục!');
        } else if (santa.turns > 0) {
            notify(message + ' Còn ' + santa.turns + ' lượt chơi.');
        } else {
            notify(message + ' Bạn đã hết lượt chơi, nhận thêm lượt nhé!');
        }
    }, 1300);
}

/** Mở rộng dần vùng mây tan (--k: 0 → 1 trong 0.9 giây); bật "giảm chuyển động" thì mở ngay. */
function openHole(hole) {
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !window.requestAnimationFrame) {
        hole.style.setProperty('--k', 1);
        return;
    }

    const start = performance.now();
    const duration = 900;
    hole.style.setProperty('--k', 0);
    const tick = function (now) {
        const t = Math.min(1, (now - start) / duration);
        hole.style.setProperty('--k', (1 - Math.pow(1 - t, 3)).toFixed(4));
        if (t < 1) {
            window.requestAnimationFrame(tick);
        }
    };
    window.requestAnimationFrame(tick);
}

function getTurn() {
    if (!requireLogin()) {
        return;
    }
    openPopup('popup-nhiem-vu');
}

/** Nút "Đổi Mảnh": mở popup Trao đổi mảnh với danh sách mảnh đang có. */
function exchangeShard() {
    if (!requireLogin()) {
        return;
    }
    renderShards();
    $('#shard-receiver').val('');
    openPopup('popup-doi-manh');
}

function renderShards() {
    const owned = SHARDS.filter(function (shard) {
        return shard.qty > 0;
    });

    // tối đa 4 nút mỗi hàng, hàng dưới đầy trước (7 mảnh → 3 + 4 như design)
    const rows = [];
    let count = owned.length;
    while (count > 0) {
        const inRow = count > 4 ? Math.min(4, Math.max(2, count - 4)) : count;
        rows.push(owned.slice(owned.length - count, owned.length - count + inRow));
        count -= inRow;
    }

    const html = rows.map(function (row) {
        const buttons = row.map(function (shard) {
            return '<button type="button" class="shard-btn" data-id="' + shard.id + '" onclick="selectShard(' + shard.id + ')">' +
                pieceLabel(PIECES[shard.id - 1]) + '</button>';
        }).join('');
        return '<div class="shard-row">' + buttons + '</div>';
    }).join('');

    $('#shard-list').html(html || '<p class="shard-empty">Bạn chưa có mảnh nào để tặng.</p>');
    $('#shard-code').text(USER.code);
    santa.shardSelected = 0;
}

function selectShard(id) {
    santa.shardSelected = id;
    $('#shard-list .shard-btn').removeClass('active').filter('[data-id="' + id + '"]').addClass('active');
}

/** Nút "Sao Chép": chép mã hội viên để gửi cho bạn bè. */
function copyShardCode() {
    const $btn = $('#btn-copy-shard');
    copyToClipboard(USER.code, function () {
        $btn.text('Đã copy!');
        setTimeout(function () {
            $btn.text('Sao Chép');
        }, 1500);
    });
}

/** Nút "Gửi Mảnh": tặng một mảnh cho bạn bè theo mã hội viên. */
function sendShard() {
    if (!requireLogin()) {
        return;
    }
    const receiver = $('#shard-receiver').val().trim();
    if (!santa.shardSelected) {
        showToast('warning', 'Vui lòng chọn mảnh muốn tặng!');
        return;
    }
    if (receiver === '') {
        showToast('warning', 'Vui lòng nhập mã người nhận!');
        return;
    }

    // TODO API: POST gp01/santa/send-shard { piece, receiver_code, auth_id, access_token }
    apiPending('Gửi ' + pieceLabel(PIECES[santa.shardSelected - 1]) + ' cho ' + receiver);
}

function openCollection() {
    if (!requireLogin()) {
        return;
    }
    // TODO API: mở bộ sưu tập (design chưa có popup riêng cho mục này)
    apiPending('Bộ Sưu Tập');
}

/* ---------------------------------------------------------------------
 * 9. TAB 4 — SHOP ĐỔI HUYẾT ẤN + POPUP TÍCH NẠP / ĐỔI ĐIỂM
 * ------------------------------------------------------------------- */

/**
 * Đổi quà ở shop huyết ấn.
 * @param {number} type 1 = 15 huyết ấn, 2 = 25 huyết ấn, 3 = 100 huyết ấn
 */
function exchangeShop(type) {
    if (!requireLogin()) {
        return;
    }
    // TODO API: POST đổi huyết ấn { type, auth_id, access_token }
    apiPending('Đổi quà ' + type);
}

function renderTichNap() {
    const html = TICH_NAP_GIFTS.map(function (gift, index) {
        const bonus = gift.bonus
            ? '<div class="bonus">' +
            '<span class="bonus-shape"></span>' +
            '<img src="' + IMG + 'popup/ic-huyet-an.webp" alt="" />' +
            '<span>' + gift.bonus + '</span>' +
            '</div>'
            : '';

        return '<div class="gift-cell">' +
            '<div class="item">' +
            '<img class="bg-item" src="' + IMG + 'all_gift/' + gift.img + '.webp" alt="" />' +
            '<p class="name text-outline">' + gift.name + '</p>' +
            bonus +
            '</div>' +
            '<div class="btn btn-red" onclick="exchangeGift(' + index + ')">' + gift.point.toLocaleString('en-US') + ' Điểm</div>' +
            '</div>';
    }).join('');

    $('#tich-nap-grid').html(html);
}

/** Đổi quà trong popup "Tích nạp nhận quà" */
function exchangeGift(index) {
    if (!requireLogin()) {
        return;
    }
    // TODO API: POST đổi quà { index / id quà, auth_id, access_token }
    apiPending('Đổi "' + TICH_NAP_GIFTS[index].name + '"');
}

function renderDoiDiem() {
    const html = DOI_DIEM_ROWS.map(function (row, index) {
        const gifts = row.gifts.map(function (gift) {
            return '<div class="item">' +
                '<img class="bg-item" src="' + IMG + 'all_gift/' + gift.img + '.webp" alt="" />' +
                '<p class="name text-outline">' + gift.name + '</p>' +
                '</div>';
        }).join('');

        return '<li>' + gifts +
            '<div class="btn btn-red" onclick="exchangePoints(' + index + ')">' + row.price + '</div>' +
            '</li>';
    }).join('');

    $('#doi-diem-list').html(html);
}

/** Đổi vé ở popup "Đổi điểm nhận quà" */
function exchangePoints(index) {
    if (!requireLogin()) {
        return;
    }
    // TODO API: POST đổi điểm { index / id gói, auth_id, access_token }
    apiPending('Đổi gói ' + DOI_DIEM_ROWS[index].price);
}

/* ---------------------------------------------------------------------
 * 10. HEADER MOBILE & LINK
 * ------------------------------------------------------------------- */
function handleMenuMobile() {
    $('#btn-menu_mobile').toggleClass('active');
    $('#menu_mobile').toggleClass('active');
}

function getFanpageLink() {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    if (/android/i.test(userAgent)) {
        window.location.href = 'fb://page/' + CONFIG.links.fanpage;
    } else if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
        window.location.href = 'fb://profile/' + CONFIG.links.fanpage;
    } else {
        window.open('https://www.facebook.com/' + CONFIG.links.fanpage, '_blank');
    }
}

function getGroupLink() {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    if (/android/i.test(userAgent)) {
        window.location.href = 'fb://group/' + CONFIG.links.group;
    } else if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
        window.location.href = 'fb://profile/' + CONFIG.links.group;
    } else {
        window.open('https://www.facebook.com/groups/' + CONFIG.links.group, '_blank');
    }
}

/* ---------------------------------------------------------------------
 * 10b. THANH CUỘC NGANG TỰ VẼ (mobile)
 * ------------------------------------------------------------------- */

/**
 * Gắn từng .scrollbar-x vào danh sách cuộn ngang mà nó trỏ tới (thuộc tính data-target).
 * Kéo "bóng" để cuộn danh sách; bấm vào ray (không kéo) thì lùi / tiến một thẻ.
 */
function initScrollbarX() {
    $('.scrollbar-x').each(function () {
        const bar = this;
        const $bar = $(bar);
        const $thumb = $bar.find('.scrollbar-x-thumb');
        const list = document.querySelector($bar.data('target'));
        if (!list) {
            return;
        }

        const maxScroll = function () {
            return Math.max(1, list.scrollWidth - list.clientWidth);
        };
        // một bước = sang thẻ kế tiếp (thẻ + khoảng cách giữa 2 thẻ)
        const stepWidth = function () {
            return list.children.length > 1
                ? list.children[1].offsetLeft - list.children[0].offsetLeft
                : list.clientWidth * 0.9;
        };

        const layout = function () {
            const trackWidth = $bar.width();
            if (!trackWidth) {
                return;
            }
            const ratio = list.clientWidth / list.scrollWidth;
            const thumbWidth = Math.max(24, Math.round(trackWidth * ratio));
            const x = (trackWidth - thumbWidth) * (list.scrollLeft / maxScroll());
            $bar.toggleClass('disabled', ratio >= 1);
            $thumb.outerWidth(thumbWidth).css('transform', 'translateX(' + x + 'px)');
        };

        list.addEventListener('scroll', layout, { passive: true });
        $(window).on('resize orientationchange', layout);
        if ('ResizeObserver' in window) {
            new ResizeObserver(layout).observe(list);
        }
        layout();

        let dragging = false;
        let moved = false;
        let onThumb = false;
        let startX = 0;
        let startScroll = 0;

        $bar.on('pointerdown', function (e) {
            dragging = true;
            moved = false;
            onThumb = $.contains($thumb[0], e.target);
            startX = e.clientX;
            startScroll = list.scrollLeft;
            // tắt snap tạm thời để vị trí không bị nhảy khi kéo
            list.style.scrollSnapType = 'none';
            $bar.addClass('dragging');
            bar.setPointerCapture(e.pointerId);
            e.preventDefault();
        });

        $bar.on('pointermove', function (e) {
            if (!dragging) {
                return;
            }
            const delta = e.clientX - startX;
            if (Math.abs(delta) > 4) {
                moved = true;
            }
            const trackWidth = $bar.width();
            const scrollPerPixel = maxScroll() / Math.max(1, trackWidth - $thumb.outerWidth());
            list.scrollLeft = startScroll + delta * scrollPerPixel;
        });

        const endDrag = function (e) {
            if (!dragging) {
                return;
            }
            dragging = false;
            $bar.removeClass('dragging');
            list.style.scrollSnapType = '';

            // bấm mà không kéo vào ray: lùi / tiến một thẻ về phía bấm
            if (!moved && !onThumb) {
                const barLeft = bar.getBoundingClientRect().left;
                const thumbRect = $thumb[0].getBoundingClientRect();
                const forward = e.clientX - barLeft > thumbRect.left - barLeft + thumbRect.width / 2;
                list.scrollBy({ left: (forward ? 1 : -1) * stepWidth(), behavior: 'smooth' });
            }
        };
        $bar.on('pointerup pointercancel', endDrag);
    });
}

/* ---------------------------------------------------------------------
 * 11. KHỞI TẠO
 * ------------------------------------------------------------------- */
$(function () {
    // loading
    $('#loading').addClass('hide');
    setTimeout(function () {
        $('#loading').css('display', 'none');
    }, 500);

    renderBxh();
    renderTichNap();
    renderDoiDiem();
    updateSantaHud();
    initScrollbarX();

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // sự kiện
    $('#btn_dangnhap').on('click', submitLogin);
    $('#popup-dang-nhap input').on('keyup', function (e) {
        if (e.key === 'Enter') {
            submitLogin();
        }
    });
    $('#shard-receiver').on('keyup', function (e) {
        if (e.key === 'Enter') {
            sendShard();
        }
    });

    // tải sẵn huy hiệu vàng (trạng thái đã mở) để lúc mở mảnh không bị nháy
    setTimeout(function () {
        PIECES.forEach(function (piece) {
            const img = new Image();
            img.src = piece.iconOpen;
        });
    }, 2000);

    $(document).on('click', '.action_copy', function () {
        fallbackCopy($(this).data('code'));
    });

    $(document).on('keyup', function (e) {
        if (e.key === 'Escape') {
            closePopup();
        }
    });

    $('#menu_mobile a').on('click', function () {
        handleMenuMobile();
    });

    // các thẻ div có onclick: focus + Enter/Space hoạt động như nút thật
    $('.btn[onclick], .item[onclick], .frame-login, #btn_dangnhap, #btn-menu_mobile, .btn-close').attr({ role: 'button', tabindex: 0 }).on('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            $(this).trigger('click');
        }
    });

    let isOpen = true;

        $("#btn-toggle-redirect").click(function() {
            let items = $(".layout-redirect .item");
            isOpen = !isOpen;

            $(this).find("img").toggleClass("hide");

            if (!isOpen) {
                $(items.get().reverse()).each(function(index) {
                    setTimeout(() => $(this).addClass("hide-item"), index * 60);
                });
            } else {
                items.each(function(index) {
                    setTimeout(() => $(this).removeClass("hide-item"), index * 60);
                });
            }
        });

    /*
     * Hiện dần khi cuộn tới: hàng BXH (tab2), thẻ quà (tab4), sân chơi tab 3
     * (mây pop vào rồi trôi, huy hiệu pop vào rồi bồng bềnh — xem mục 11 trong style.css)
     * và hero tab1 (các phần tử pop vào lần lượt khi mở trang — xem mục 9b).
     * Dùng IntersectionObserver, cộng hai lớp dự phòng để nội dung không bao giờ bị ẩn vĩnh viễn:
     * khi cuộn / đổi cỡ màn hình thì tự kiểm tra vị trí, và nếu trình quan sát không phản hồi thì hiện hết.
     */
    const $revealTargets = $('.tab2 .frame-bxh, .tab4 .list-gift, .tab3 .stage, .tab1');
    const INTRO_DELAY = 300; // chờ màn hình loading mờ bớt rồi hero mới bắt đầu pop vào
    const reveal = function (target) {
        $(target).find('.bxh-row, .gift').addBack('.list-gift').addClass('animate-in');
        $(target).filter('.stage').addClass('floats-in');
        if ($(target).is('.tab1')) {
            setTimeout(function () {
                $(target).addClass('intro-in');
            }, INTRO_DELAY);
        }
        target.setAttribute('data-revealed', '1');
    };

    if ('IntersectionObserver' in window) {
        let observerFired = false;
        const observer = new IntersectionObserver(function (entries) {
            observerFired = true;
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    reveal(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });

        $revealTargets.each(function () {
            observer.observe(this);
        });

        let ticking = false;
        const revealInView = function () {
            if (ticking) {
                return;
            }
            ticking = true;
            window.requestAnimationFrame(function () {
                ticking = false;
                $revealTargets.each(function () {
                    if (this.hasAttribute('data-revealed')) {
                        return;
                    }
                    const rect = this.getBoundingClientRect();
                    if (rect.height && rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
                        reveal(this);
                        observer.unobserve(this);
                    }
                });
            });
        };
        $(window).on('scroll resize', revealInView);

        setTimeout(function () {
            if (!observerFired) {
                $revealTargets.each(function () {
                    reveal(this);
                });
            }
        }, 1500);
    } else {
        $revealTargets.each(function () {
            reveal(this);
        });
    }
});

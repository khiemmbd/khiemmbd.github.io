/* =====================================================================
   layout.js – khung trang: thanh điều hướng, thanh nổi bên phải,
               menu mobile, footer, banner cookie
   ---------------------------------------------------------------------
   Mọi hàm nhận `ctx` do boot.js tạo ra. Link trong site đi qua
   ctx.url('/news') và ctx.link(hrefTừDữLiệu) để bản clone đổi sang
   file tĩnh tương ứng (xem chú thích trong boot.js).
   ===================================================================== */
(function () {
  window.App = window.App || {};
  var util = App.util;

  /** Tên liên kết -> class CSS, ví dụ "YouTube" -> "flo-YouTube" */
  function nameClass(name) {
    return 'flo-' + String(name || '').trim().replace(/\s+/g, '-');
  }

  function has(game, name) {
    return ((game && game.home_module) || []).indexOf(name) > -1;
  }

  /** Có menu con không (cấu trúc subList của API) */
  function hasSub(item) {
    return !!(item.subList && item.subList.length);
  }

  /* ---------- màu -> CSS variable ---------- */
  function applyColors(config) {
    var h = config.headerNavStyle || {};
    var f = config.homeFooter || {};
    var inner = config.innerStyle || {};
    util.setVars({
      // thanh điều hướng + menu mobile
      '--navBgColor': util.rgba(h.colorBg),
      '--navBgBorderColor': util.rgba(h.colorBorder),
      '--navTxtColor': util.rgba(h.colorTxtDefault),
      '--navTxtHoverColor': util.rgba(h.colorHoverTxt),
      '--navBgHoverColor': util.rgba(h.colorHoverBg),
      '--dropIconColor': util.rgba(h.colorIcon),
      '--floatTxtColor': util.rgba(h.colorFLoatTxt),
      '--floatBgColor768': util.rgba(h.colorFLoatBg768),
      '--floatBgborderColor768': util.rgba(h.colorFLoatBorder768),
      // nền, chữ, đường kẻ của các trang con
      '--contentwarpBg': util.rgba(inner.colorBg),
      '--contentwarpTxt': util.rgba(inner.colorTxt),
      '--contentwarpLine': util.rgba(inner.colorLine),
      // thanh nổi bên phải
      '--floatQrTitle': util.rgba(h.colorQrTitle),
      '--floatSideNavDefault': util.rgba(h.colorSideNavDefault),
      '--floatSideNavHover': util.rgba(h.colorSideNavHover),
      // footer + cookie
      '--footBg': util.rgba(f.colorBg),
      '--footcolorTxt': util.rgba(f.colorTxt),
      '--cookieBg': util.rgba(f.colorCookieBg),
      '--cookieBtn': util.rgba(f.colorCookieBtn),
      '--cookieTxt': util.rgba(f.colorCookieTxt),
      '--cookieLinkColor': util.rgba(f.cookieLinkColor),
    });
  }

  /* ---------- thanh điều hướng ---------- */
  // mục có menu con thì không nhảy link; mục trang chủ dồn thêm ?mid=
  function navHref(item, ctx) {
    if (hasSub(item) || !item.href) return 'javascript:;';
    var href = item.href;
    if (item.id === 'home' && ctx.mid) href += '&mid=' + encodeURIComponent(ctx.mid);
    return util.esc(ctx.link(href));
  }

  function headerHtml(config, game, ctx) {
    var h = config.headerNavStyle || {};
    var langs = game.langList || [];

    var navHtml = (config.headerNavList || []).map(function (item) {
      return (
        '<div class="pr nav-txt">' +
          '<a href="' + navHref(item, ctx) + '" class="pr nav-a' + (item.id === ctx.pageName ? ' active' : '') + '">' +
            util.esc(item.title) + '<i></i>' +
          '</a>' +
          (hasSub(item)
            ? '<div class="pa drop-nav">' + item.subList.map(function (sub) {
                return '<a href="' + util.esc(sub.href) + '" class="nav-b" target="_blank" rel="noopener">' + util.esc(sub.title) + '</a>';
              }).join('') + '</div>'
            : '') +
        '</div>'
      );
    }).join('');

    var langHtml = langs.length > 1
      ? '<div class="pa language-box">' +
          '<img src="' + util.esc(h.imgBtnSwitch) + '" class="language-icon" alt="">' +
          '<a href="javascript:;" class="pr lan-a"><span>' + util.esc(game.curLang) + '</span><i class="pa triangle"></i></a>' +
          '<div class="pa drop-lan">' + langs.map(function (l) {
            return '<a href="' + util.esc(ctx.url('/', { lang: l.code, mid: ctx.mid })) + '" class="lan-b">' + util.esc(l.name) + '</a>';
          }).join('') + '</div>' +
        '</div>'
      : '';

    return (
      '<header class="navigation">' +
        '<div class="pr nav-box">' +
          '<a href="' + util.esc(ctx.url('/', { mid: ctx.mid })) + '" class="nav-logo"><img src="' + util.esc(game.icon) + '" alt="logo"></a>' +
          '<div class="nav-txt-box">' + navHtml + '</div>' +
          langHtml +
          '<img src="' + util.esc(h.imgNavM) + '" class="pa menu" alt="">' +
        '</div>' +
      '</header>'
    );
  }

  /* ---------- thanh nổi bên phải ---------- */
  function sidebarHtml(config, game) {
    var h = config.headerNavStyle || {};
    var style = String(game.style_conf && game.style_conf.sidebar);
    var list = config.sideNavList || [];
    var bg = h.imgNavBg ? ' style="' + util.esc('background-image:' + util.url(h.imgNavBg)) + '"' : '';

    function link(s, withName) {
      return '<a href="' + util.esc(s.href) + '" class="' + nameClass(s.name) + '" target="_blank" rel="noopener">' +
        '<img src="' + util.esc(s.imgBtn) + '" alt="' + util.esc(s.name) + '">' +
        (withName ? '<span>' + util.esc(s.name) + '</span>' : '') +
      '</a>';
    }

    // kiểu 1: chỉ icon. Kiểu 2 (mặc định): mã QR + danh sách kèm tên
    if (style === '1') {
      return '<aside class="pf float-btn"' + bg + '><div class="float-box">' + list.map(function (s) { return link(s, false); }).join('') + '</div></aside>';
    }
    return (
      '<aside class="pf float-module-1"' + bg + '>' +
        '<div class="float-box">' +
          '<div class="qr-title">' + util.esc(h.qrName) + '</div>' +
          '<div class="pr qr-code"><canvas></canvas>' +
            '<img src="' + util.esc(h.qrIcon) + '" class="pa qr-icon" alt="">' +
          '</div>' +
          '<div class="flo-btn">' + list.map(function (s) { return link(s, true); }).join('') + '</div>' +
        '</div>' +
      '</aside>'
    );
  }

  /* ---------- menu mobile / tablet ---------- */
  function menuHtml(config, game, ctx) {
    var h = config.headerNavStyle || {};
    var list = config.sideNavList || [];
    var showSocial = has(game, 'home_sidebar');

    return (
      '<div class="pf menu-pop" hidden>' +
        '<div class="pr menu-box">' +
          '<a href="javascript:;" class="pa menu-close" aria-label="Đóng menu"></a>' +
          (config.headerNavList || []).map(function (item) {
            return (
              '<div class="pr nav-txt">' +
                '<a href="' + navHref(item, ctx) + '" class="pr nav-a">' +
                  util.esc(item.title) + (hasSub(item) ? '<i class="pa icon-drop"></i>' : '') +
                '</a>' +
                (hasSub(item)
                  ? '<div class="drop-nav">' + item.subList.map(function (sub) {
                      return '<a href="' + util.esc(sub.href) + '" class="nav-b" target="_blank" rel="noopener">' + util.esc(sub.title) + '</a>';
                    }).join('') + '</div>'
                  : '') +
              '</div>'
            );
          }).join('') +
          (showSocial
            ? '<div class="float-box"><p>' + util.esc(h.followUsText) + '</p>' + list.map(function (s) {
                return '<a href="' + util.esc(s.href) + '" class="flo-a ' + nameClass(s.name) + '" target="_blank" rel="noopener">' +
                  '<img src="' + util.esc(s.imgBtn) + '" alt="' + util.esc(s.name) + '">' +
                '</a>';
              }).join('') + '</div>'
            : '') +
        '</div>' +
      '</div>'
    );
  }

  function wireMenu(app) {
    var pop = app.querySelector('.menu-pop');
    var openBtn = app.querySelector('.navigation .menu');
    var closeBtn = pop.querySelector('.menu-close');
    var hideTimer;

    // hiện / ẩn có mờ dần 0.3s, giống hiệu ứng fade của trang gốc
    function open() {
      clearTimeout(hideTimer);
      pop.hidden = false;
      pop.classList.add('is-leaving');
      void pop.offsetWidth; // ép trình duyệt vẽ trạng thái mờ trước khi chuyển
      pop.classList.remove('is-leaving');
    }
    function close() {
      pop.classList.add('is-leaving');
      hideTimer = setTimeout(function () {
        pop.hidden = true;
        pop.classList.remove('is-leaving');
      }, 300);
    }

    openBtn.addEventListener('click', open);
    closeBtn.addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !pop.hidden) close();
    });

    // mục có menu con: bấm để xổ ra, chỉ một mục mở tại một thời điểm
    pop.querySelectorAll('.nav-txt').forEach(function (item) {
      if (!item.querySelector('.drop-nav')) return;
      item.querySelector('.nav-a').addEventListener('click', function () {
        var wasActive = item.classList.contains('active');
        pop.querySelectorAll('.nav-txt.active').forEach(function (other) {
          other.classList.remove('active');
        });
        if (!wasActive) item.classList.add('active');
      });
    });
  }

  /* ---------- footer + banner cookie ---------- */
  function wireCookie(box) {
    var buttons = box.querySelectorAll('.cookie-btn a');
    function hide() {
      box.remove();
    }
    try {
      if (window.localStorage.getItem('cookieAgree')) {
        hide();
        return;
      }
    } catch (err) {
      /* trình duyệt chặn localStorage: luôn hiện banner */
    }
    // "từ chối": chỉ ẩn trong phiên này. "đồng ý": ghi lại, lần sau không hỏi nữa
    if (buttons[0]) buttons[0].addEventListener('click', hide);
    if (buttons[1]) {
      buttons[1].addEventListener('click', function () {
        try {
          window.localStorage.setItem('cookieAgree', 'true');
        } catch (err) {
          /* bỏ qua nếu không ghi được */
        }
        hide();
      });
    }
  }

  App.layout = {
    applyColors: applyColors,

    /** Header + thanh nổi + menu mobile. Gọi TRƯỚC khi render nội dung trang. */
    mountHeader: function (app, ref) {
      var config = ref.config;
      var game = ref.game;
      var style = String(game.style_conf && game.style_conf.sidebar);

      applyColors(config);

      var html = '';
      if (has(game, 'home_nav')) html += headerHtml(config, game, ref.ctx);
      if (has(game, 'home_sidebar') && (style === '1' || style === '2')) html += sidebarHtml(config, game);
      if (has(game, 'home_nav')) html += menuHtml(config, game, ref.ctx);
      app.insertAdjacentHTML('afterbegin', html);

      if (has(game, 'home_nav')) wireMenu(app);

      var canvas = app.querySelector('.qr-code canvas');
      var qrHref = config.headerNavStyle && config.headerNavStyle.qrHref;
      if (canvas && qrHref) App.qrcode.draw(canvas, qrHref, { level: 'H' });

      var favicon = document.getElementById('favicon');
      if (favicon && game.icon) favicon.setAttribute('href', game.icon);
    },

    /** Footer + banner cookie. Gọi SAU khi render nội dung trang. */
    mountFooter: function (app, ref) {
      var footer = ref.config.homeFooter || {};
      var el = document.createElement('footer');
      el.className = 'footer';
      el.innerHTML = footer.copyright || ''; // nội dung dạng HTML từ API
      app.appendChild(el);

      if (!has(ref.game, 'home_privacy')) return;
      var box = document.createElement('div');
      box.className = 'cookie-box';
      box.innerHTML =
        '<div class="cookie-txt"><p>' + (footer.cookie || '') + '</p></div>' +
        '<div class="cookie-btn">' +
          '<a href="javascript:;">' + util.esc(footer.CookieBtnNo) + '</a>' +
          '<a href="javascript:;">' + util.esc(footer.CookieBtnYes) + '</a>' +
        '</div>';
      app.appendChild(box);
      wireCookie(box);
    },
  };
})();

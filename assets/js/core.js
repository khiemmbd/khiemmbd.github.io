/* =====================================================================
   core.js – nền tảng chung: tính đơn vị rem + tiện ích dùng mọi nơi
   ---------------------------------------------------------------------
   Nạp trong <head> để font-size của <html> được tính trước khi vẽ trang
   (tránh nháy layout). Toàn trang dùng rem, 1rem = 1% chiều rộng thiết kế.

   Bảng breakpoint (theo dải màn hình của trang gốc):
     >= 1920        : 100 * w / screen.width   (tối đa 100px)
     1179 – 1919    : 100 * w / 1920
     768  – 1178    : 100 * w / 1179
     <  768         : 100 * min(w, 750) / 750   (w = chiều rộng tài liệu)
   ===================================================================== */
(function () {
  window.App = window.App || {};

  /* ---------- đơn vị rem ---------- */
  var docEl = document.documentElement;
  var currentRem = 0;
  var currentWinW = 0;

  function computeRem() {
    var w = window.innerWidth;
    if (w >= 1920) {
      return Math.min(100, (100 * w) / (window.screen.width || w));
    }
    if (w >= 1179) {
      return Math.min(100, (100 * w) / 1920);
    }
    if (w >= 768) {
      return Math.min(100, (100 * w) / 1179);
    }
    // mobile: lấy chiều rộng tài liệu (đã trừ thanh cuộn nếu có)
    return (100 * Math.min(docEl.getBoundingClientRect().width, 750)) / 750;
  }

  function setRem() {
    var winW = window.innerWidth;
    var size = Math.round(computeRem() * 100) / 100;
    if (size === currentRem) return; // tránh tính lại / lặp vô ích
    // Ở dải mobile rem tính theo chiều rộng tài liệu, nên nhỏ đi khi thanh cuộn xuất hiện.
    // Nếu cho tăng lại khi thanh cuộn vừa biến mất thì trang cao trở lại, thanh cuộn lại
    // xuất hiện... -> nhấp nháy không dứt. Cửa sổ không đổi cỡ thì giữ nguyên rem.
    if (winW === currentWinW && winW < 768 && size > currentRem) return;
    currentWinW = winW;
    currentRem = size;
    docEl.style.fontSize = size.toFixed(2) + 'px';
    window.dispatchEvent(new Event('remchange'));
  }

  setRem();

  // Tính lại khi đổi cỡ màn hình và cả khi thanh cuộn xuất hiện / biến mất
  // (lúc đó chiều rộng tài liệu đổi nhưng cửa sổ không đổi).
  if (window.ResizeObserver) {
    new ResizeObserver(setRem).observe(docEl);
  } else {
    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(setRem, 300);
    });
  }

  /* ---------- tiện ích ---------- */
  var ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  App.util = {
    /** Escape chuỗi trước khi chèn vào HTML */
    esc: function (str) {
      return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
        return ESC_MAP[c];
      });
    },

    /** "35,41,43,1" -> "rgba(35,41,43,1)" */
    rgba: function (str) {
      return str ? 'rgba(' + str + ')' : '';
    },

    /**
     * "a.png" -> url("https://…/a.png") ; rỗng -> "none".
     * Luôn trả về URL tuyệt đối: biến CSS được dùng trong file .css nên
     * đường dẫn tương đối sẽ bị tính theo thư mục của file CSS đó.
     */
    url: function (str) {
      if (!str) return 'none';
      try {
        return 'url("' + new URL(str, window.document.baseURI).href + '")';
      } catch (err) {
        return 'url("' + String(str).replace(/["'\\\n]/g, '') + '")';
      }
    },

    /** Gán nhiều CSS variable lên :root, bỏ qua giá trị rỗng */
    setVars: function (map) {
      var style = docEl.style;
      Object.keys(map).forEach(function (key) {
        var val = map[key];
        if (val != null && val !== '') style.setProperty(key, val);
      });
    },

    /** Đọc query string -> { lang: 'zh-tw', ... } */
    getQuery: function () {
      var query = {};
      new URLSearchParams(window.location.search).forEach(function (val, key) {
        query[key] = val;
      });
      return query;
    },

    /** 1rem hiện tại bằng bao nhiêu px */
    rem: function () {
      return parseFloat(window.getComputedStyle(docEl).fontSize) || 100;
    },

    clamp: function (v, min, max) {
      return Math.max(min, Math.min(max, v));
    },

    /* ---------- toast (thay cho thư viện UI của trang gốc) ---------- */
    toast: (function () {
      var el, timer;
      return function (message) {
        if (!el) {
          el = document.createElement('div');
          el.className = 'toast';
          document.body.appendChild(el);
        }
        el.textContent = message || '';
        el.hidden = false;
        el.classList.remove('is-leaving');
        clearTimeout(timer);
        timer = setTimeout(function () {
          el.classList.add('is-leaving');
          setTimeout(function () {
            el.hidden = true;
          }, 300);
        }, 2200);
      };
    })(),
  };
})();

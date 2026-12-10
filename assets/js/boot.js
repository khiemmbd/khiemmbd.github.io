/* =====================================================================
   boot.js – phần khởi động chung của mọi trang
   ---------------------------------------------------------------------
   1. Đọc ?lang= và ?mid= trên URL
   2. Gọi API lấy cấu hình, gán SEO, gắn thanh điều hướng
   3. Gọi hàm `render` của trang để vẽ nội dung, rồi gắn footer

   Cách dùng (ở file khởi động của từng trang):
     App.boot({
       pageName: 'news',      // 'home' | 'news' | 'details' – đánh dấu mục đang chọn trên thanh điều hướng
       cookie: false,         // true = có banner cookie (trang gốc chỉ đặt nó ở trang chủ)
       render: function (app, ref) { ... }   // ref = { config, game, ctx }
     });

   Link trong site
   ---------------
   Trang gốc là một SPA với route kiểu /wjcsasia/news/157. Bản clone gồm
   các file tĩnh nên link được đổi qua hai hàm của `ctx`:
     ctx.url('/news/157')     -> news-detail.html?id=157&lang=vi
     ctx.link(hrefTừDữLiệu)   -> đổi link trong dữ liệu API (vd. "/wjcsasia/news?lang=vi")
                                 sang file tương ứng; link ngoài site giữ nguyên
   Đặt App.api.settings.mapLinks = false để giữ route kiểu trang gốc.
   ===================================================================== */
(function () {
  window.App = window.App || {};
  var util = App.util;
  var settings = App.api.settings;

  /** Trang của site ứng với "đường dẫn logic" của trang gốc: "", "/news", "/news/157" */
  function routeOf(path) {
    var parts = String(path || '').replace(/^\/+|\/+$/g, '').split('/');
    if (!parts[0]) return { page: 'home' };
    if (parts[0] === 'news') return parts[1] ? { page: 'details', id: parts.slice(1).join('/') } : { page: 'news' };
    return { page: '' };
  }

  function toQuery(params) {
    var q = new URLSearchParams();
    Object.keys(params || {}).forEach(function (k) {
      if (params[k] !== '' && params[k] != null) q.set(k, params[k]);
    });
    return q.toString();
  }

  function setMeta(name, content) {
    var meta = document.querySelector('meta[name="' + name + '"]');
    if (meta && content) meta.setAttribute('content', content);
  }

  /** Gán thẻ SEO từ cấu hình (như trang gốc: sau khi có dữ liệu) */
  function applySeo(seo) {
    seo = seo || {};
    if (seo.title) document.title = seo.title;
    setMeta('description', seo.desc);
    setMeta('keywords', seo.kwd);
  }

  App.boot = function (opts) {
    var app = document.getElementById('app');
    var query = util.getQuery();
    var lang = query.lang || settings.defaultLang;
    var mid = query.mid || '';

    // ngôn ngữ của tài liệu: "zh-tw" -> "zh" (dùng để chọn font). Ngôn ngữ chưa có
    // dữ liệu thì trang hiện theo ngôn ngữ mặc định, nên thẻ lang cũng theo ngôn ngữ đó.
    document.documentElement.lang = (App.api.resolveLang(lang) || lang).split('-')[0];

    // khi trang được serve theo route của trang gốc thì mã tin nằm trên đường dẫn
    var routeId = '';
    var parts = window.location.pathname.split('/').filter(Boolean);
    if (parts[0] === settings.gameId && parts[1] === 'news' && parts[2]) routeId = parts.slice(2).join('/');

    var ctx = {
      lang: lang,
      mid: mid,
      pageName: opts.pageName,
      query: query, // các tham số trên URL: lang, id, mid...
      routeId: routeId,

      /** Link tới một trang của site. `path` là đường dẫn logic: "/", "/news", "/news/157" */
      url: function (path, extra) {
        var r = routeOf(path);
        var file = settings.pages[r.page];
        if (!file) return path;
        var params = Object.assign({ lang: lang }, extra || {});
        var search = toQuery(params);
        if (settings.mapLinks) {
          if (r.page === 'details') search = toQuery(Object.assign({ id: r.id }, params));
          return file + (search ? '?' + search : '');
        }
        var route = r.page === 'home' ? '' : r.page === 'news' ? '/news' : '/news/' + r.id;
        return '/' + settings.gameId + route + '?' + search;
      },

      /** Đổi một link lấy từ dữ liệu API sang link thật của bản clone */
      link: function (href) {
        if (!href || !settings.mapLinks) return href || '';
        var path, search;
        if (href.charAt(0) === '/' && href.charAt(1) !== '/') {
          // đường dẫn từ gốc site (vd. "/wjcsasia/news?lang=vi"): đọc thẳng, không quy đổi theo URL hiện tại
          var q = href.indexOf('?');
          path = (q > -1 ? href.slice(0, q) : href).split('/').filter(Boolean);
          search = q > -1 ? href.slice(q + 1) : '';
        } else {
          var url;
          try {
            url = new URL(href, window.location.href);
          } catch (err) {
            return href;
          }
          if (url.origin !== window.location.origin) return href; // link ngoài site
          path = url.pathname.split('/').filter(Boolean);
          search = url.search.slice(1);
        }
        if (path[0] !== settings.gameId) return href;
        var r = routeOf(path.slice(1).join('/'));
        var file = settings.pages[r.page];
        if (!file) return href;
        if (r.page !== 'details') return file + (search ? '?' + search : '');
        return file + '?id=' + encodeURIComponent(r.id) + (search ? '&' + search : '');
      },
    };
    App.ctx = ctx; // để code mở rộng có thể dùng: App.ctx.lang, App.ctx.url('/news')...

    function busy() {
      util.toast(App.api.text('busy', lang));
    }

    App.api.getInit({ game: settings.gameId, lang: lang, mid: mid })
      .then(function (init) {
        if (!init) throw new Error('no data');
        if (init.status === 1) return init;
        if (init.status === 302) {
          // server yêu cầu đổi ngôn ngữ
          window.location.href = ctx.url('/', { lang: init.data.lang, mid: mid });
          return null;
        }
        if (init.status === 303) {
          window.location.href = init.data.url;
          return null;
        }
        util.toast(init.message);
        return null;
      })
      .then(function (init) {
        if (!init) return;
        var ref = { config: init.data.config || {}, game: init.data.game || {}, ctx: ctx };

        applySeo(ref.config.seo);
        App.layout.mountHeader(app, ref);

        return Promise.resolve()
          .then(function () {
            return opts.render && opts.render(app, ref);
          })
          .then(function () {
            App.layout.mountFooter(app, opts.cookie ? ref : { config: ref.config, ctx: ctx });
          });
      })
      .catch(function (err) {
        console.error(err); // để lại lỗi trong Console khi gỡ lỗi, rồi báo cho người dùng
        busy();
      });
  };
})();

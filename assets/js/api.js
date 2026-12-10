/* =====================================================================
   api.js – LỚP API
   ---------------------------------------------------------------------
   Khi bạn có backend, chỉ cần sửa file này. Các hàm dưới đây trả về
   Promise có đúng cấu trúc như trang gốc mong đợi:

     getInit({ game, lang, mid })                -> { status, data: { game, config } }
     getNews({ game, lang })                     -> { status, data: { newsBanner, newsCategory } }
     getCategory({ game, lang })                 -> { status, data: { cateList } }
     getNewsList({ game, lang, category, page }) -> { status, data: { hasMore, list } }
     getDetail({ game, lang, id })               -> { status, data: { info } }

   Cách gọi thật của trang gốc (đã kiểm tra: API cho phép CORS + cookie):
     POST https://gameapi.ltgamesglobal.com/home/init?game=wjcsasia&lang=zh-tw&mid=
     POST https://gameapi.ltgamesglobal.com/news/getTopNewsCate?game=wjcsasia&lang=zh-tw
     POST https://gameapi.ltgamesglobal.com/news/getCategory?game=wjcsasia&lang=zh-tw
     POST https://gameapi.ltgamesglobal.com/news/getList?game=wjcsasia&lang=zh-tw&category=0&page=1
     POST https://gameapi.ltgamesglobal.com/news/detail?game=wjcsasia&lang=zh-tw&id=157
   - tham số nằm trên query string, body rỗng, gửi kèm cookie (credentials)
   - status = 1 thành công; 302 / 303 = chuyển hướng theo data; khác đi là lỗi
   - API gốc chưa có tiếng Việt: lang=vi chỉ trả về status 302
   ===================================================================== */
(function () {
  window.App = window.App || {};

  var settings = {
    gameId: 'wjcsasia',          // mã game – tham số `game` gửi lên API
    defaultLang: 'vi',           // ngôn ngữ dùng khi URL không có ?lang=
    apiBase: 'https://gameapi.ltgamesglobal.com',
    useMock: true,               // true = dùng dữ liệu mẫu (data.js, data.vi.js), false = gọi API thật
    timeout: 5000,               // ms

    // Tên file của từng trang. Trang gốc dùng route kiểu /wjcsasia/news/157; bản clone
    // là file tĩnh nên các link trong site được đổi sang file tương ứng (xem boot.js).
    // Nếu server của bạn có route thật như trang gốc thì đặt mapLinks = false.
    pages: { home: 'index.html', news: 'news.html', details: 'news-detail.html' },
    mapLinks: true,
  };

  /** Gọi API thật: POST, query string, kèm cookie, có thời gian chờ */
  function request(path, params) {
    var controller = new AbortController();
    var timer = setTimeout(function () {
      controller.abort();
    }, settings.timeout);
    var query = new URLSearchParams(params).toString();
    return fetch(settings.apiBase + path + (query ? '?' + query : ''), {
      method: 'POST',
      credentials: 'include',
      signal: controller.signal,
    })
      .then(function (res) {
        return res.json();
      })
      .finally(function () {
        clearTimeout(timer);
      });
  }

  /* ---------- dữ liệu mẫu ---------- */
  var EMPTY_GEO = { exists: 0, meta_tags: null, ldjson: null, noscript: null };
  var HOME_PAGE_SIZE = 4;  // số tin mỗi danh mục ở khối tin tức của trang chủ
  var PAGE_SIZE = 10;      // số tin mỗi trang ở danh sách tin

  /** Ngôn ngữ thực sự dùng được cho `lang`: ngôn ngữ chưa có dữ liệu mẫu thì dùng ngôn ngữ mặc định */
  function resolveLang(lang) {
    if (!settings.useMock) return lang;
    var all = window.MOCK_DATA || {};
    return all[lang] ? lang : settings.defaultLang;
  }

  /** Dữ liệu mẫu của một ngôn ngữ; ngôn ngữ chưa có thì dùng ngôn ngữ mặc định */
  function dataset(lang) {
    var all = window.MOCK_DATA || {};
    var data = all[resolveLang(lang)];
    if (!data) return null;
    if (lang && !all[lang]) {
      console.info('[api] Chưa có dữ liệu mẫu cho lang="' + lang + '", dùng tạm lang="' + settings.defaultLang + '".');
    }
    return data;
  }

  /** Bản sao của một nhóm dữ liệu mẫu để phần render thoải mái chỉnh sửa */
  function mock(lang, pick) {
    var ds = dataset(lang);
    if (!ds) return Promise.reject(new Error('Không có dữ liệu mẫu (window.MOCK_DATA).'));
    return Promise.resolve(JSON.parse(JSON.stringify(pick(ds))));
  }

  var byId = function (list, id) {
    return list.filter(function (x) { return String(x.id) === String(id); })[0];
  };
  var inCategory = function (items, category) {
    return String(category) === '0' ? items : items.filter(function (i) { return String(i.category) === String(category); });
  };
  /** Các trường của một tin khi hiện trong danh sách */
  var summary = function (i) {
    return { id: i.id, imageUrl: i.imageUrl, title: i.title, link: i.link, publishTime: i.publishTime, resume: i.resume };
  };

  var MOCKS = {
    init: function (p) { return mock(p.lang, function (ds) { return ds.init; }); },

    // trang chủ: banner xoay + 4 tin mới nhất của mỗi danh mục
    getNews: function (p) {
      return mock(p.lang, function (ds) {
        return {
          status: 1,
          data: {
            newsBanner: ds.news.newsBanner,
            newsCategory: ds.news.category.map(function (c) {
              return { id: c.id, name: c.name, list: inCategory(ds.news.items, c.id).slice(0, HOME_PAGE_SIZE).map(summary) };
            }),
          },
        };
      });
    },

    getCategory: function (p) {
      return mock(p.lang, function (ds) { return { status: 1, data: { cateList: ds.news.category } }; });
    },

    getNewsList: function (p) {
      return mock(p.lang, function (ds) {
        var all = inCategory(ds.news.items, p.category);
        var page = Math.max(1, parseInt(p.page, 10) || 1);
        return {
          status: 1,
          data: {
            hasMore: page * PAGE_SIZE < all.length ? 1 : 0,
            geo: EMPTY_GEO,
            list: all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map(summary),
          },
        };
      });
    },

    getDetail: function (p) {
      return mock(p.lang, function (ds) {
        var item = byId(ds.news.items, p.id);
        if (!item) return { status: 0, message: ds.messages.notFound };
        return {
          status: 1,
          data: { info: { id: item.id, title: item.title, content: item.content, link: item.link, publishTime: item.publishTime }, geo: EMPTY_GEO },
        };
      });
    },
  };

  App.api = {
    settings: settings,

    /** Ngôn ngữ thực sự hiển thị khi URL có ?lang=... (để chọn font, thẻ <html lang>) */
    resolveLang: resolveLang,

    /** Câu thông báo của site theo ngôn ngữ (lấy trong dữ liệu mẫu) */
    text: function (key, lang) {
      var ds = dataset(lang);
      return (ds && ds.messages && ds.messages[key]) || '';
    },

    getInit: function (params) {
      return call('init', '/home/init', { game: params.game, lang: params.lang || '', mid: params.mid || '' });
    },

    /** Tin hiển thị ở trang chủ */
    getNews: function (params) {
      return call('getNews', '/news/getTopNewsCate', { game: params.game, lang: params.lang || '' });
    },

    /** Danh mục tin của trang danh sách */
    getCategory: function (params) {
      return call('getCategory', '/news/getCategory', { game: params.game, lang: params.lang || '' });
    },

    /** Một trang của danh sách tin */
    getNewsList: function (params) {
      return call('getNewsList', '/news/getList', { game: params.game, lang: params.lang || '', category: params.category, page: params.page });
    },

    /** Chi tiết một tin */
    getDetail: function (params) {
      return call('getDetail', '/news/detail', { game: params.game, lang: params.lang || '', id: params.id });
    },
  };

  function call(mockName, path, params) {
    return settings.useMock ? MOCKS[mockName](params) : request(path, params);
  }
})();

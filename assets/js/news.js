/* =====================================================================
   news.js – trang danh sách tin (news.html)
   ---------------------------------------------------------------------
   Gọi 2 API: danh mục tin (getCategory) và danh sách tin theo từng trang
   (getNewsList). Bấm vào tab để đổi danh mục; cuộn gần tới cuối trang
   thì tự tải trang kế tiếp – giống trang gốc.
   ===================================================================== */
(function () {
  window.App = window.App || {};
  var util = App.util;
  var api = App.api;

  /** Màu của trang lấy từ config.newsStyle */
  function applyTheme(config) {
    var s = config.newsStyle || {};
    util.setVars({
      '--newsColorBg': util.rgba(s.colorBg),
      '--newsColorContent': util.rgba(s.colorContent),
      '--newsColorTitle': util.rgba(s.colorTitle),
      '--newsColorTypeChecked': util.rgba(s.colorTypeChecked),
      '--newsColorTypeDefault': util.rgba(s.colorTypeDefault),
    });
  }

  // tiêu đề, tóm tắt và ngày đăng là HTML từ API: gán bằng innerHTML như trang gốc
  function itemHtml(item, ctx) {
    var external = !!item.link;
    var href = external ? item.link : ctx.url('/news/' + item.id);
    return (
      '<li><a href="' + util.esc(href) + '" target="' + (external ? '_blank' : '_self') + '" class="pr news-a">' +
        '<div class="pr news-img"><img src="' + util.esc(item.imageUrl) + '" alt=""></div>' +
        '<div class="pr text-box">' +
          '<h3>' + (item.title || '') + '</h3>' +
          '<p class="p-txt">' + (item.resume || '') + '</p>' +
          '<p class="pa p-time">' + (item.publishTime || '') + '</p>' +
        '</div>' +
      '</a></li>'
    );
  }

  function mount(app, ref) {
    var ctx = ref.ctx;
    var game = api.settings.gameId;
    applyTheme(ref.config);

    var box = document.createElement('div');
    box.className = 'pr content-wrap';
    box.innerHTML =
      '<div class="news-wrap com-box">' +
        '<img src="' + util.esc(ref.config.newsStyle && ref.config.newsStyle.imgBg) + '" class="wrap-title" alt="">' +
        '<div class="pr news-tab"></div>' +
        '<ul class="news-list"></ul>' +
      '</div>';
    app.appendChild(box);
    var tabBox = box.querySelector('.news-tab');
    var listBox = box.querySelector('.news-list');

    var categories = [];
    var state = { index: -1, category: '', page: 1, list: [], hasMore: '', ready: false }; // ready: đang không tải
    var requestNo = 0; // để bỏ qua phản hồi của lần tải cũ khi vừa đổi danh mục

    function renderTabs() {
      tabBox.innerHTML = categories.map(function (c, i) {
        return '<a href="javascript:;" class="pr tab-a' + (i === state.index ? ' active' : '') + '">' +
          util.esc(c.name) + '<i></i></a>';
      }).join('');
      Array.prototype.forEach.call(tabBox.querySelectorAll('.tab-a'), function (tab, i) {
        tab.addEventListener('click', function () { select(i, categories[i].id); });
      });
    }

    function renderList() {
      listBox.innerHTML = state.list.map(function (item) { return itemHtml(item, ctx); }).join('');
    }

    /** Tải trang hiện tại của danh mục đang chọn và nối vào danh sách */
    function load() {
      var no = ++requestNo;
      state.ready = false;
      return api.getNewsList({ game: game, lang: ctx.lang, category: state.category, page: state.page })
        .then(function (res) {
          if (no !== requestNo) return; // đã đổi danh mục trong lúc chờ
          if (!res || res.status !== 1) {
            util.toast(res && res.message);
            return;
          }
          state.hasMore = res.data.hasMore;
          state.list = state.list.concat(res.data.list || []);
          if (Number(state.hasMore) === 1) state.page++;
          state.ready = true;
          renderList();
        }, function () {
          if (no === requestNo) util.toast(api.text('busy', ctx.lang));
        });
    }

    /** Chọn danh mục thứ `index`: xóa danh sách cũ rồi tải từ trang 1 */
    function select(index, id) {
      state.list = [];
      state.index = index;
      state.category = id;
      state.page = 1;
      renderTabs();
      renderList();
      return load();
    }

    // cuộn tới cách cuối trang dưới 100px thì tải trang kế tiếp
    function onScroll() {
      var de = document.documentElement;
      var top = de.scrollTop || document.body.scrollTop;
      var height = de.clientHeight || document.body.clientHeight;
      var full = de.scrollHeight || document.body.scrollHeight;
      if (top + height >= full - 100 && state.ready && Number(state.hasMore) === 1) load();
    }
    document.addEventListener('scroll', onScroll, true);

    return api.getCategory({ game: game, lang: ctx.lang })
      .then(function (res) {
        if (!res || res.status !== 1) {
          util.toast(res && res.message);
          return;
        }
        categories = res.data.cateList || [];
        if (categories.length) return select(0, categories[0].id);
      }, function () {
        util.toast(api.text('busy', ctx.lang));
      });
  }

  App.news = { applyTheme: applyTheme, mount: mount };

  App.boot({
    pageName: 'news',
    render: mount,
  });
})();

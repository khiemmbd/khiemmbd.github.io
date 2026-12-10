/* =====================================================================
   news-detail.js – trang chi tiết tin (news-detail.html?id=157)
   ---------------------------------------------------------------------
   Gọi API /news/detail để lấy bài viết. Mã tin lấy từ ?id= trên URL
   (hoặc từ đường dẫn /{game}/news/157 khi dùng route kiểu trang gốc).
   Tin có `link` thì trang gốc chuyển thẳng tới link đó.
   ===================================================================== */
(function () {
  window.App = window.App || {};
  var util = App.util;
  var api = App.api;

  function mount(app, ref) {
    var ctx = ref.ctx;
    var id = ctx.query.id || ctx.routeId || '';

    var box = document.createElement('div');
    box.className = 'pr content-wrap';
    box.innerHTML =
      '<div class="details-wrap com-box">' +
        '<div class="details-title"><h3></h3><div class="details-date"></div></div>' +
        '<div class="details-content"></div>' +
      '</div>';
    app.appendChild(box);

    return api.getDetail({ game: api.settings.gameId, lang: ctx.lang, id: id })
      .then(function (res) {
        if (!res || res.status !== 1) {
          util.toast(res && res.message);
          return;
        }
        var info = res.data.info || {};
        if (info.link) {
          window.location.href = info.link;
          return;
        }
        box.querySelector('h3').textContent = info.title || '';
        box.querySelector('.details-date').textContent = info.publishTime || '';
        box.querySelector('.details-content').innerHTML = info.content || ''; // nội dung HTML từ API
      }, function () {
        util.toast(api.text('busy', ctx.lang));
      });
  }

  App.newsDetail = { mount: mount };

  App.boot({
    pageName: 'details', // trang gốc không đánh dấu mục nào trên thanh điều hướng ở trang này
    render: mount,
  });
})();

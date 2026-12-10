/* =====================================================================
   main.js – khởi động trang chủ
   ---------------------------------------------------------------------
   Sau khi có cấu hình (xem boot.js): lấy tin tức, rồi vẽ các khối trang chủ.
   ===================================================================== */
(function () {
  var api = App.api;
  var util = App.util;

  App.boot({
    pageName: 'home',
    cookie: true,
    render: function (app, ref) {
      // API tin tức lỗi thì trang vẫn hiển thị, chỉ thiếu phần tin
      return api.getNews({ game: api.settings.gameId, lang: ref.ctx.lang })
        .then(function (news) {
          if (news && news.status !== 1) util.toast(news.message);
          return news && news.status === 1 ? news.data : null;
        }, function () {
          util.toast(api.text('busy', ref.ctx.lang));
          return null;
        })
        .then(function (news) {
          App.home.mount(app, { config: ref.config, game: ref.game, news: news, ctx: ref.ctx });
        });
    },
  });
})();

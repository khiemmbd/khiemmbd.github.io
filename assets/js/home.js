/* =====================================================================
   home.js – nội dung trang chủ
   ---------------------------------------------------------------------
   Thứ tự các khối (mỗi khối chỉ xuất hiện khi `game.home_module` có tên):
     home_kv       banner đầu trang (+ nút tải nếu có home_download)
     home_news     banner xoay + tab danh mục tin tức
     home_roles    nhân vật / lớp nhân vật
     home_feature  slider tính năng
   ===================================================================== */
(function () {
  window.App = window.App || {};
  var util = App.util;
  var rem = function (v) {
    return v != null && v !== '' ? v + 'rem' : '';
  };
  var list = function (items, fn) {
    return (items || []).map(fn).join('');
  };

  function has(game, name) {
    return (game.home_module || []).indexOf(name) > -1;
  }

  /* ---------- màu / ảnh nền -> CSS variable ---------- */
  function applyTheme(config) {
    var ns = config.homeNewsStyle || {};
    var rs = config.homeRoleStyle || {};
    var fs = config.homeFeatureStyle || {};
    var kv = config.homeKv || {};
    util.setVars({
      // khối tin tức
      '--pageOne': util.url(ns.imgBg1920),
      '--pageMoOne': util.url(ns.imgBg768),
      '--homeNewsBgMain1920': util.url(ns.imgBgMain1920),
      '--homeNewsBgMain768': util.url(ns.imgBgMain768),
      '--homeNewsImgMore': util.url(ns.imgMore),
      '--homeNewsTitle': util.rgba(ns.colorTitle),
      '--homeNewsDate': util.rgba(ns.colorDate),
      // hai màu này chỉ có ở một số game (màu nền + chữ của khối tin tức)
      '--homeNewsBg': util.rgba(ns.colorBg),
      '--homeNewsContent': util.rgba(ns.colorContent),
      '--homeNewsCategoryDefault': util.rgba(ns.colorCategoryDefault),
      '--homeNewsCategoryChecked': util.rgba(ns.colorCategoryChecked),
      '--homeNewsCategoryUnderline': util.rgba(ns.colorCategoryUnderline),
      '--homeNewsLine': util.rgba(ns.colorLine),
      '--homeNewsLineContent': util.rgba(ns.colorLineContent),
      '--homeNewsDot': util.rgba(ns.colorDot),
      '--homeNewsMoreIcon': util.rgba(ns.colorMoreIcon),
      '--homeNewsMoreIconBg': util.rgba(ns.colorMoreIconBg),
      // khối nhân vật
      '--pageTwo': util.url(rs.imgBg1920),
      '--pageMoTwo': util.url(rs.imgBg768),
      '--roleActive': util.url(rs.imgRoleBg),
      // khối tính năng
      '--pageThree': util.url(fs.imgBg1920),
      '--pageMoThree': util.url(fs.imgBg768),
      '--dian': util.url(fs.imgDefault),
      '--dianActive': util.url(fs.imgChecked),
      // vị trí cụm nút tải theo từng cỡ màn hình
      '--btnBoxPositionY768': rem(kv.btnBoxPositionY768),
      '--btnBoxPositionY1179': rem(kv.btnBoxPositionY1179),
      '--btnBoxPositionY1920': rem(kv.btnBoxPositionY1920),
      '--btnBoxPositionY4k': rem(kv.btnBoxPositionY4k),
    });
  }

  /* ---------- banner đầu trang ---------- */
  function kvHtml(config, game) {
    var kv = config.homeKv || {};
    var layout = String(game.style_conf && game.style_conf.home_btn_m);
    var btnClass = layout === '2' ? ' tile' : layout === '3' ? ' tile-two' : '';
    var buttons = config.homeDownload || [];

    var buttonsHtml = has(game, 'home_download') && buttons.length
      ? '<div class="pa index-btn' + btnClass + '">' + list(buttons, function (b) {
          return '<a href="' + util.esc(b.href) + '" class="' + util.esc(b.name) + '" target="_blank" rel="noopener">' +
            '<img src="' + util.esc(b.imgBtn) + '" alt="' + util.esc(b.name) + '"> ' + util.esc(b.name) +
          '</a>';
        }) + '</div>'
      : '';

    return (
      '<section class="pr page-index">' +
        '<img src="' + util.esc(kv.img768) + '" class="pa bg-kv bg-kv-0" alt="">' +
        '<img src="' + util.esc(kv.img1920) + '" class="pa bg-kv bg-kv-1" alt="">' +
        (kv.video
          ? '<video class="pa bg-kv bg-kv-1" muted loop autoplay preload="auto" playsinline>' +
              '<source type="video/mp4" src="' + util.esc(kv.video) + '">' +
            '</video>'
          : '') +
        buttonsHtml +
      '</section>'
    );
  }

  /** Ghi tỉ lệ rộng / cao của ảnh banner vào --kvRatio: khung banner ở màn lớn lấy đó làm chiều cao */
  function initKv(section) {
    var img = section && section.querySelector('.bg-kv-1');
    if (!img) return;
    function setRatio() {
      if (img.naturalWidth && img.naturalHeight) {
        section.style.setProperty('--kvRatio', img.naturalWidth + ' / ' + img.naturalHeight);
      }
    }
    if (img.complete) setRatio();
    else img.addEventListener('load', setRatio);
  }

  /* ---------- tin tức ---------- */
  function newsItemHtml(item, ctx) {
    // có `link` thì dùng nguyên; không thì ghép theo đường dẫn tin trong site
    var external = !!item.link;
    var href = external ? item.link : ctx.url('/news/' + item.id);
    var target = item.target || (external ? '_blank' : '_self');
    return (
      '<a href="' + util.esc(href) + '" target="' + util.esc(target) + '">' +
        '<span>' + util.esc(item.title) + '</span>' +
        '<dfn>' + util.esc(item.publishTime) + '</dfn>' +
      '</a>'
    );
  }

  function newsHtml(config, data, ctx) {
    var slides = (data.newsBanner && data.newsBanner.length ? data.newsBanner : config.homeNewsSlides) || [];
    var categories = data.newsCategory || [];
    var moreText = (config.homeNewsStyle && config.homeNewsStyle.moreText) || '';
    var moreHref = util.esc(ctx.url('/news'));

    return (
      '<section class="pr page page-module-1">' +
        '<div class="pr news-box">' +
          '<div class="rotation">' +
            '<div class="swiper rotation-swiper"><div class="swiper-wrapper">' +
              list(slides, function (s) {
                return '<div class="swiper-slide">' +
                  '<a href="' + (s.href ? util.esc(ctx.link(s.href)) : 'javascript:;') + '">' +
                    '<img src="' + util.esc(s.img) + '" alt="' + util.esc(s.name) + '">' +
                  '</a>' +
                '</div>';
              }) +
            '</div></div>' +
          '</div>' +
          '<div class="news-wrap">' +
            '<div class="news-tab">' + list(categories, function (c, i) {
              return '<a href="javascript:;" class="' + (i === 0 ? 'active' : '') + '" data-index="' + i + '">' + util.esc(c.name) + '</a>';
            }) + '</div>' +
            '<div class="news-content-list"><div class="news-content"></div></div>' +
          '</div>' +
          '<a href="' + moreHref + '" class="btn-more btn-more-pc"><i>+</i><span>' + util.esc(moreText) + '</span></a>' +
          '<a href="' + moreHref + '" class="btn-more btn-more-mobile"><i>+</i><span>' + util.esc(moreText) + '</span></a>' +
        '</div>' +
      '</section>'
    );
  }

  function initNews(section, data, ctx) {
    var categories = data.newsCategory || [];
    var content = section.querySelector('.news-content');

    function show(index) {
      var category = categories[index];
      if (!category) return;
      content.innerHTML = list(category.list, function (item) {
        return newsItemHtml(item, ctx);
      });
      section.querySelectorAll('.news-tab a').forEach(function (tab, i) {
        tab.classList.toggle('active', i === index);
      });
    }

    section.querySelectorAll('.news-tab a').forEach(function (tab) {
      tab.addEventListener('click', function () {
        show(Number(tab.getAttribute('data-index')));
      });
    });
    show(0);

    if (section.querySelector('.swiper-slide')) {
      new App.Slider(section.querySelector('.rotation-swiper'), { loop: true, autoplay: 5000, speed: 300, pagination: true });
    }
  }

  /* ---------- nhân vật ---------- */
  // Trạng thái ban đầu (nhân vật đầu tiên đang chọn) được ghi sẵn vào mẫu HTML,
  // nên lúc tải trang không phát sinh chuyển tiếp dư thừa.
  var hidden = ' style="display:none"';

  function rolesHtml(config, game) {
    var roles = config.homeRoleList || [];
    var style = config.homeRoleStyle || {};
    var reverse = String(game.style_conf && game.style_conf.role_layout) === '2' ? ' layout-reverse' : '';

    return (
      '<section class="pr page page-2">' +
        '<div class="pa blacksmith' + reverse + '">' +
          '<div class="pa blacksmith-role-name">' +
            list(roles, function (r, i) { return '<img class="pc-role-name" src="' + util.esc(r.imgName) + '" alt=""' + (i ? hidden : '') + '>'; }) +
            list(roles, function (r, i) { return '<img class="m-role-name" src="' + util.esc(r.imgNameMobile || r.imgName) + '" alt=""' + (i ? hidden : '') + '>'; }) +
          '</div>' +
          '<div class="pa blacksmith-role blacksmith-role-1920">' +
            list(roles, function (r, i) { return '<img src="' + util.esc(r.imgBig1920) + '" alt=""' + (i ? hidden : '') + '>'; }) +
          '</div>' +
          '<div class="pa blacksmith-role blacksmith-role-768">' +
            list(roles, function (r, i) { return '<img src="' + util.esc(r.imgBig768) + '" alt=""' + (i ? hidden : '') + '>'; }) +
          '</div>' +
          '<div class="pa blacksmith-introduce">' +
            list(roles, function (r, i) { return '<div' + (i ? hidden : '') + '><p class="pc-introduce"></p><p class="m-introduce"></p></div>'; }) +
          '</div>' +
          '<div class="pa role-tab">' +
            '<div class="custom-thumb-container">' +
              '<div class="warpper-div">' +
                '<div class="thumb-wrapper">' +
                  list(roles, function (r, i) {
                    return '<div class="thumb-item' + (i ? '' : ' role-active') + '" data-index="' + i + '"><div class="pa role-img">' +
                      '<img src="' + util.esc(r.imgSmall) + '" alt="' + i + '">' +
                    '</div></div>';
                  }) +
                '</div>' +
              '</div>' +
              '<div class="thumb-controls">' +
                '<img src="' + util.esc(style.imgBtnLeft) + '" class="pa tab-prev" alt="">' +
                '<img src="' + util.esc(style.imgBtnRight) + '" class="pa tab-next" alt="">' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function initRoles(section, roles) {
    var ITEM = 1.2; // bề rộng mỗi thumbnail (rem)
    var PER_VIEW = 5; // số thumbnail nằm gọn trong thanh chọn
    var total = roles.length;
    if (!total) return;

    var groups = [
      section.querySelectorAll('.pc-role-name'),
      section.querySelectorAll('.m-role-name'),
      section.querySelectorAll('.blacksmith-role-1920 img'),
      section.querySelectorAll('.blacksmith-role-768 img'),
      section.querySelectorAll('.blacksmith-introduce > div'),
    ];
    var thumbs = section.querySelectorAll('.thumb-item');
    var wrapper = section.querySelector('.thumb-wrapper');
    var container = section.querySelector('.custom-thumb-container');
    var state = { index: 0, shift: 0 }; // shift: dịch ngang của dải thumbnail (rem)
    var minShift = -(total - PER_VIEW) * ITEM;
    var drag = null; // trạng thái kéo dải thumbnail
    var dragMoved = false;

    // mô tả là HTML từ API: gán bằng innerHTML cho từng phần tử như trang gốc
    section.querySelectorAll('.blacksmith-introduce > div').forEach(function (el, i) {
      el.querySelector('.pc-introduce').innerHTML = roles[i].desc || '';
      el.querySelector('.m-introduce').innerHTML = roles[i].descMobile || roles[i].desc || '';
    });

    // chỉ hiện phần tử của nhân vật đang chọn; ảnh ẩn rồi hiện lại sẽ chạy lại hiệu ứng vào
    function render() {
      groups.forEach(function (nodes) {
        nodes.forEach(function (el, i) {
          el.style.display = i === state.index ? '' : 'none';
        });
      });
      thumbs.forEach(function (el, i) {
        el.classList.toggle('role-active', i === state.index);
      });
      wrapper.style.transform = 'translateX(' + state.shift + 'rem)';
    }

    function select(index) {
      state.index = index;
      // nhiều hơn 5 nhân vật: bấm vào thumbnail cuối cùng đang thấy (không phải nhân vật cuối)
      // thì dải trượt tiếp một ô; bấm vào thumbnail đầu đang thấy thì dải trượt lùi một ô
      if (total > PER_VIEW) {
        var first = Math.round(-state.shift / ITEM);
        var last = first + PER_VIEW - 1;
        if (index === last && index < total - 1) state.shift = Math.max(minShift, state.shift - ITEM);
        else if (index === first && state.shift < 0) state.shift = Math.min(0, state.shift + ITEM);
      }
      render();
    }

    function step(dir) {
      var next;
      if (total <= PER_VIEW) {
        next = (state.index + dir + total) % total; // vòng qua đầu
      } else {
        next = state.index + dir;
        var shifted = state.shift - dir * ITEM; // mỗi bước trượt dải đi một ô
        var outOfRange = dir > 0 ? shifted < minShift : shifted > 0;
        if (next < 0 || next >= total || outOfRange) {
          next = dir > 0 ? 0 : total - 1; // chạm mép thì quay về đầu bên kia
          state.shift = dir > 0 ? 0 : minShift;
        } else {
          state.shift = shifted;
        }
      }
      state.index = next;
      render();
    }

    wrapper.classList.toggle('thumb-center', total <= PER_VIEW);
    thumbs.forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.stopPropagation();
        if (!dragMoved) select(Number(el.getAttribute('data-index')));
      });
    });
    section.querySelector('.tab-prev').addEventListener('click', function () {
      step(-1);
    });
    section.querySelector('.tab-next').addEventListener('click', function () {
      step(1);
    });
    render();

    // kéo dải thumbnail bằng chuột / ngón tay (chỉ khi nhân vật nhiều hơn 5)
    container.addEventListener('dragstart', function (e) {
      e.preventDefault();
    });

    container.addEventListener('pointerdown', function (e) {
      if (total <= PER_VIEW || e.target.closest('.tab-prev') || e.target.closest('.tab-next')) return;
      drag = { id: e.pointerId, x: e.clientX, shift: state.shift };
      dragMoved = false;
    });

    container.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var delta = (e.clientX - drag.x) / util.rem();
      if (!dragMoved) {
        if (Math.abs(delta) <= 0.03) return; // chưa tính là kéo -> giữ nguyên cú nhấp thường
        dragMoved = true;
        container.classList.add('dragging');
        try {
          container.setPointerCapture(drag.id);
        } catch (err) {
          /* không hỗ trợ capture */
        }
      }
      state.shift = util.clamp(drag.shift + delta, minShift, 0);
      wrapper.style.transform = 'translateX(' + state.shift + 'rem)';
    });

    function endDrag(e) {
      if (!drag || e.pointerId !== drag.id) return;
      drag = null;
      container.classList.remove('dragging');
      if (!dragMoved) return;
      // bật về đúng một thumbnail
      state.shift = -util.clamp(Math.round(-state.shift / ITEM), 0, total - PER_VIEW) * ITEM;
      var first = Math.round(-state.shift / ITEM);
      if (state.index < first || state.index >= first + PER_VIEW) {
        state.index = util.clamp(state.index, first, first + PER_VIEW - 1);
      }
      render();
      // cú click sinh ra ngay sau khi kéo không được tính là chọn nhân vật
      setTimeout(function () {
        dragMoved = false;
      }, 0);
    }

    container.addEventListener('pointerup', endDrag);
    container.addEventListener('pointercancel', endDrag);
  }

  /* ---------- tính năng ---------- */
  function featuresHtml(config, game) {
    var features = config.homeFeatureList || [];
    var style = config.homeFeatureStyle || {};
    var vertical = String(game.style_conf && game.style_conf.feature) === '1';

    return (
      '<section class="pr page page-3">' +
        '<div class="pa features-box' + (vertical ? ' vertical-box' : '') + '">' +
          '<div class="swiper features-swiper"><div class="swiper-wrapper">' +
            list(features, function (f, i) {
              return '<div class="swiper-slide" data-index="' + i + '">' +
                '<img src="' + util.esc(f.img) + '" class="features-img" alt="">' +
              '</div>';
            }) +
          '</div></div>' +
          '<img src="' + util.esc(style.imgBtnLeft) + '" class="pa feature-prev" alt="" draggable="false">' +
          '<img src="' + util.esc(style.imgBtnRight) + '" class="pa feature-next" alt="" draggable="false">' +
        '</div>' +
      '</section>'
    );
  }

  function initFeatures(section, game) {
    var vertical = String(game.style_conf && game.style_conf.feature) === '1';
    if (!section.querySelector('.swiper-slide')) return;
    var slider = new App.Slider(section.querySelector('.features-swiper'), {
      effect: 'coverflow',
      loop: true,
      autoplay: 5000,
      speed: 300,
      grabCursor: true,
      centeredSlides: true,
      pagination: true,
      slidesPerView: vertical ? 3 : 'auto',
      coverflow: vertical ? { stretch: -0.18, depth: 140, modifier: 1 } : { stretch: 0.818, depth: 200, modifier: 1 },
    });
    section.querySelector('.feature-prev').addEventListener('click', function () {
      slider.prev();
    });
    section.querySelector('.feature-next').addEventListener('click', function () {
      slider.next();
    });
  }

  /* ---------- gắn toàn bộ vào trang ---------- */
  App.home = {
    applyTheme: applyTheme,

    /**
     * Render các khối của trang chủ vào #app.
     * ref.news = dữ liệu của getNews (null nếu API tin tức lỗi)
     */
    mount: function (app, ref) {
      var config = ref.config;
      var game = ref.game;
      var news = ref.news || {};

      applyTheme(config);

      var html = '';
      if (has(game, 'home_kv')) html += kvHtml(config, game);
      if (has(game, 'home_news')) html += newsHtml(config, news, ref.ctx);
      if (has(game, 'home_roles')) html += rolesHtml(config, game);
      if (has(game, 'home_feature')) html += featuresHtml(config, game);

      var warp = document.createElement('div');
      warp.className = 'pr warp';
      warp.innerHTML = html;
      app.appendChild(warp);

      if (has(game, 'home_kv')) initKv(warp.querySelector('.page-index'));
      if (has(game, 'home_news')) initNews(warp.querySelector('.page-module-1'), news, ref.ctx);
      if (has(game, 'home_roles')) initRoles(warp.querySelector('.page-2'), config.homeRoleList || []);
      if (has(game, 'home_feature')) initFeatures(warp.querySelector('.page-3'), game);
    },
  };
})();

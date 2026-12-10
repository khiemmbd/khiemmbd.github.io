/* =====================================================================
   slider.js – carousel nhẹ thay cho thư viện Swiper của trang gốc
   ---------------------------------------------------------------------
   Cấu trúc HTML tối thiểu:
     <div class="swiper">
       <div class="swiper-wrapper">
         <div class="swiper-slide">…</div>
       </div>
     </div>

   new App.Slider(element, {
     speed: 300,             // ms cho mỗi lần chuyển
     loop: true,             // chạy vòng (nhân bản slide ở hai đầu)
     autoplay: 5000,         // ms giữa hai lần chuyển; 0 = không tự chạy
     slidesPerView: 1,       // số slide hiển thị, hoặc 'auto' (bề rộng do CSS quyết định)
     centeredSlides: false,  // slide đang chọn nằm giữa
     effect: 'slide',        // 'slide' | 'coverflow'
     coverflow: { stretch: 0, depth: 0, modifier: 1 },  // chỉ dùng cho effect 'coverflow'
     grabCursor: false,      // đổi con trỏ chuột khi kéo
     pagination: false,      // tạo chấm điều hướng
   });
   ===================================================================== */
(function () {
  window.App = window.App || {};

  /* Đường cong cubic-bezier(0.25, 0.1, 0.25, 1) – giống hàm "ease" của CSS */
  var ease = (function () {
    var ax = 1;
    var bx = -0.75;
    var cx = 0.75;
    var ay = -1.7;
    var by = 2.4;
    var cy = 0.3;
    function curveX(t) {
      return ((ax * t + bx) * t + cx) * t;
    }
    function curveY(t) {
      return ((ay * t + by) * t + cy) * t;
    }
    function slopeX(t) {
      return (3 * ax * t + 2 * bx) * t + cx;
    }
    return function (time) {
      if (time <= 0) return 0;
      if (time >= 1) return 1;
      var t = time;
      for (var i = 0; i < 6; i++) {
        var err = curveX(t) - time;
        if (Math.abs(err) < 1e-5) return curveY(t);
        t -= err / slopeX(t);
      }
      return curveY(t);
    };
  })();

  function Slider(el, options) {
    var o = (this.o = Object.assign({
      speed: 300,
      loop: true,
      autoplay: 0,
      slidesPerView: 1,
      centeredSlides: false,
      effect: 'slide',
      coverflow: null,
      grabCursor: false,
      pagination: false,
    }, options));

    this.el = el;
    el.slider = this; // truy cập từ ngoài: element.slider.next(), .stopAutoplay()...
    this.wrap = el.querySelector('.swiper-wrapper');
    this.originals = Array.from(this.wrap.children);
    this.count = this.originals.length;

    var numeric = typeof o.slidesPerView === 'number';
    this.loop = !!o.loop && this.count > (numeric ? o.slidesPerView : 1);
    // số slide nhân bản ở mỗi đầu để chạy vòng liền mạch
    this.clones = this.loop ? (numeric ? o.slidesPerView : 1) : 0;

    el.classList.add('swiper-initialized', 'swiper-horizontal', 'swiper-pointer-events');
    if (o.effect === 'coverflow') el.classList.add('swiper-3d');
    if (o.grabCursor) el.classList.add('is-grab');

    // xen bản nhân bản: [n-k .. n-1] + [0 .. n-1] + [0 .. k-1]
    this.all = [];
    for (var i = this.count - this.clones; i < this.count; i++) this.all.push(this.duplicate(this.originals[i]));
    this.all = this.all.concat(this.originals);
    for (i = 0; i < this.clones; i++) this.all.push(this.duplicate(this.originals[i]));
    this.wrap.innerHTML = '';
    this.all.forEach(function (slide) {
      this.wrap.appendChild(slide);
    }, this);

    this.pos = this.clones; // vị trí hiện tại, tính theo chỉ số trong this.all
    this.index = 0; // chỉ số slide thật đang chọn
    this.anim = null;
    this.dragging = false;
    this.suppressClick = false;
    this.autoplayOn = false;

    this.tick = this.tick.bind(this);
    this.onResize = this.update.bind(this);

    if (o.pagination) this.buildPagination();
    this.bindDrag();
    // slider từ ẩn sang hiện (hoặc khối chứa đổi cỡ) thì đo lại
    if (window.ResizeObserver) {
      this.observer = new ResizeObserver(this.onResize);
      this.observer.observe(el);
    }
    this.update();
    this.settle(); // đánh dấu slide + chấm đang chọn ngay từ đầu
    if (o.autoplay) this.startAutoplay();
    window.addEventListener('remchange', this.onResize);
  }

  Slider.prototype = {
    duplicate: function (slide) {
      var copy = slide.cloneNode(true);
      copy.classList.add('swiper-slide-duplicate');
      copy.removeAttribute('id');
      return copy;
    },

    /** Chỉ số slide thật ứng với một vị trí */
    indexAt: function (pos) {
      if (!this.loop) return Math.round(pos);
      return ((Math.round(pos) - this.clones) % this.count + this.count) % this.count;
    },

    /** Đo lại kích thước (gọi khi cỡ màn hình đổi) */
    update: function () {
      var width = this.el.clientWidth;
      if (!width) return;
      this.width = width;
      if (typeof this.o.slidesPerView === 'number') {
        this.slideW = width / this.o.slidesPerView;
        var w = this.slideW + 'px';
        this.all.forEach(function (slide) {
          slide.style.width = w;
        });
      } else {
        this.slideW = this.originals[0].getBoundingClientRect().width;
      }
      this.offset = this.o.centeredSlides ? (width - this.slideW) / 2 : 0;
      this.limit = this.o.centeredSlides ? this.count - 1 : this.count - Math.max(1, Math.floor(width / this.slideW));
      if (!this.loop && this.anim == null) this.pos = Math.min(this.pos, Math.max(0, this.limit));
      this.render();
    },

    render: function () {
      this.wrap.style.transform = 'translate3d(' + (this.offset - this.pos * this.slideW) + 'px, 0, 0)';
      if (this.o.effect !== 'coverflow') return;
      var cf = this.o.coverflow || {};
      var stretch = cf.stretch || 0;
      var depth = cf.depth || 0;
      var modifier = cf.modifier || 1;
      // slide cách slide đang chọn k bước: đẩy ngang ra ngoài và lùi về sau
      for (var i = 0; i < this.all.length; i++) {
        var p = i - this.pos;
        var abs = Math.abs(p);
        this.all[i].style.transform = 'translate3d(' + -stretch * this.slideW * p + 'px, 0px, ' + -depth * abs * modifier + 'px) rotateY(0deg)';
        this.all[i].style.zIndex = String(1 - Math.round(abs));
      }
    },

    /** Chuyển tới slide thật thứ `index`, đi theo đường ngắn nhất */
    slideTo: function (index, animate) {
      var from = this.anim ? this.indexAt(this.anim.to) : this.index;
      var steps;
      if (this.loop) {
        var forward = (index - from + this.count) % this.count;
        steps = forward <= this.count - forward ? forward : forward - this.count;
      } else {
        steps = Math.max(0, Math.min(index, Math.max(0, this.limit))) - from;
      }
      this.moveTo((this.anim ? this.anim.to : this.pos) + steps, animate);
    },

    next: function (animate) {
      this.step(1, animate);
    },

    prev: function (animate) {
      this.step(-1, animate);
    },

    step: function (dir, animate) {
      var base = this.anim ? this.anim.to : this.pos;
      var target = base + dir;
      if (!this.loop && (target < 0 || target > this.limit)) return;
      this.moveTo(target, animate);
    },

    moveTo: function (target, animate) {
      this.stopAnim();
      if (animate === false || !this.o.speed) {
        this.pos = target;
        this.settle();
        return;
      }
      this.anim = { from: this.pos, to: target, start: performance.now() };
      this.updateBullets(this.indexAt(target));
      this.raf = requestAnimationFrame(this.tick);
    },

    tick: function (now) {
      var a = this.anim;
      if (!a) return;
      var t = (now - a.start) / this.o.speed;
      if (t >= 1) {
        this.pos = a.to;
        this.anim = null;
        this.settle();
        return;
      }
      this.pos = a.from + (a.to - a.from) * ease(t);
      this.render();
      this.raf = requestAnimationFrame(this.tick);
    },

    stopAnim: function () {
      if (this.anim == null) return;
      this.anim = null;
      cancelAnimationFrame(this.raf);
    },

    /** Sau khi dừng: kéo vị trí về vùng slide thật nếu đang ở bản nhân bản */
    settle: function () {
      if (this.loop) {
        if (this.pos >= this.clones + this.count) this.pos -= this.count;
        else if (this.pos < this.clones) this.pos += this.count;
      }
      this.index = this.indexAt(this.pos);
      var active = Math.round(this.pos);
      this.all.forEach(function (slide, i) {
        slide.classList.toggle('swiper-slide-active', i === active);
      });
      this.render();
      this.updateBullets(this.index);
      if (this.autoplayOn) this.schedule();
    },

    /* ---------- tự chạy ---------- */
    startAutoplay: function () {
      this.autoplayOn = !!this.o.autoplay && this.count > 1;
      this.schedule();
    },

    stopAutoplay: function () {
      this.autoplayOn = false;
      clearTimeout(this.timer);
    },

    schedule: function () {
      clearTimeout(this.timer);
      if (!this.autoplayOn) return;
      var self = this;
      this.timer = setTimeout(function () {
        if (self.anim || self.dragging) {
          self.schedule();
        } else {
          self.step(1);
        }
      }, this.o.autoplay);
    },

    /* ---------- chấm điều hướng ---------- */
    buildPagination: function () {
      var box = document.createElement('div');
      box.className = 'swiper-pagination swiper-pagination-clickable swiper-pagination-bullets swiper-pagination-horizontal';
      this.bullets = [];
      for (var i = 0; i < this.count; i++) {
        var bullet = document.createElement('span');
        bullet.className = 'swiper-pagination-bullet';
        bullet.setAttribute('data-index', i);
        bullet.addEventListener('click', this.onBulletClick.bind(this, i));
        this.bullets.push(bullet);
      }
      this.el.appendChild(box);
      box.append.apply(box, this.bullets);
    },

    onBulletClick: function (i) {
      this.slideTo(i);
    },

    updateBullets: function (index) {
      if (!this.bullets) return;
      this.bullets.forEach(function (b, i) {
        b.classList.toggle('swiper-pagination-bullet-active', i === index);
      });
    },

    /* ---------- kéo bằng chuột / ngón tay ---------- */
    bindDrag: function () {
      var el = this.el;
      var self = this;
      var pointerId = null;
      var startX = 0;
      var startY = 0;
      var startPos = 0;
      var axis = null;

      el.addEventListener('dragstart', function (e) {
        e.preventDefault(); // không để trình duyệt kéo ảnh trong slider
      });

      // sau một lần kéo thật, bỏ qua cú click sinh ra trên link trong slide
      el.addEventListener('click', function (e) {
        if (self.suppressClick) {
          self.suppressClick = false;
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);

      el.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        self.suppressClick = false;
        pointerId = e.pointerId;
        startX = e.clientX;
        startY = e.clientY;
        startPos = self.pos;
        axis = null;
      });

      el.addEventListener('pointermove', function (e) {
        if (e.pointerId !== pointerId || axis === 'y') return;
        var dx = e.clientX - startX;
        var dy = e.clientY - startY;
        if (!axis) {
          if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return;
          axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
          if (axis === 'x') {
            self.stopAnim();
            self.dragging = true;
            el.classList.add('is-dragging');
            try {
              el.setPointerCapture(pointerId);
            } catch (err) {
              /* trình duyệt không hỗ trợ capture */
            }
          }
        }
        self.pos = startPos - dx / self.slideW;
        if (!self.loop) {
          // hai đầu có ma sát nhẹ, không kéo quá lề
          if (self.pos < 0) self.pos /= 3;
          if (self.pos > self.limit) self.pos = self.limit + (self.pos - self.limit) / 3;
        }
        self.render();
      });

      function release(e) {
        if (e.pointerId !== pointerId) return;
        pointerId = null;
        if (axis !== 'x') return;
        var moved = self.pos - startPos;
        var target = Math.round(self.pos);
        // kéo quá 15% bề rộng slide thì nhảy thêm một slide
        if (Math.abs(moved) > 0.15 && target === Math.round(startPos)) {
          target = startPos + (moved < 0 ? 1 : -1);
        }
        self.dragging = false;
        el.classList.remove('is-dragging');
        self.suppressClick = Math.abs(e.clientX - startX) > 5;
        self.moveTo(target);
      }

      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', release);
    },

    /** Gỡ sự kiện và dừng hẹn giờ */
    destroy: function () {
      this.stopAutoplay();
      this.stopAnim();
      window.removeEventListener('remchange', this.onResize);
      if (this.observer) this.observer.disconnect();
    },
  };

  App.Slider = Slider;
})();

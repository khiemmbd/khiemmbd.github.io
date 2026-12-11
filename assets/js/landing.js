/* Landing page: doi ngon ngu VI/EN + menu mobile + hieu ung cuon.
   CSP script-src 'self' -> bat buoc file rieng, khong inline. */
(function () {
    'use strict';

    // ----- Doi ngon ngu (5 thu tieng, dropdown, luu localStorage) -----
    var LANGS = ['vi', 'en', 'th', 'fil', 'ms'];
    var KEY = 'xteam_lang';
    var root = document.documentElement;
    var nodes = document.querySelectorAll('[data-vi]');
    var langBtn = document.getElementById('langBtn');
    var langLabel = document.getElementById('langBtnLabel');
    var langMenu = document.getElementById('langMenu');
    var items = langMenu ? langMenu.querySelectorAll('[data-setlang]') : [];

    function apply(lang) {
        if (LANGS.indexOf(lang) < 0) { lang = 'vi'; }
        root.lang = lang;
        for (var i = 0; i < nodes.length; i++) {
            // Thieu ngon ngu nao thi PHP da rot san ve en/vi trong thuoc tinh data-*
            var v = nodes[i].getAttribute('data-' + lang) || nodes[i].getAttribute('data-vi');
            if (v != null) { nodes[i].innerHTML = v; }
        }
        for (var j = 0; j < items.length; j++) {
            items[j].classList.toggle('cur', items[j].getAttribute('data-setlang') === lang);
        }
        if (langLabel) { langLabel.textContent = lang.toUpperCase(); }
        // Dong bo la co tren nut theo ngon ngu dang chon (copy tu item trong menu)
        var srcFlag = langMenu ? langMenu.querySelector('[data-setlang="' + lang + '"] .flag') : null;
        var btnFlag = document.getElementById('langBtnFlag');
        if (srcFlag && btnFlag) { btnFlag.innerHTML = srcFlag.innerHTML; }
        try { localStorage.setItem(KEY, lang); } catch (e) {}
    }
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    // Uu tien: lua chon da luu > ngon ngu server nhan dien theo IP (data-deflang) > tieng Anh.
    var detected = root.getAttribute('data-deflang');
    apply(saved || detected || 'en');

    // Mo/dong dropdown; chon xong hoac bam ra ngoai thi dong
    if (langBtn && langMenu) {
        langBtn.addEventListener('click', function (ev) {
            ev.stopPropagation();
            langMenu.hidden = !langMenu.hidden;
            langBtn.setAttribute('aria-expanded', langMenu.hidden ? 'false' : 'true');
        });
        for (var k = 0; k < items.length; k++) {
            items[k].addEventListener('click', function () {
                apply(this.getAttribute('data-setlang'));
                langMenu.hidden = true;
                langBtn.setAttribute('aria-expanded', 'false');
            });
        }
        document.addEventListener('click', function () {
            if (!langMenu.hidden) {
                langMenu.hidden = true;
                langBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // ----- Menu mobile (nut ☰) -----
    var burger = document.getElementById('navBurger');
    var links = document.getElementById('navLinks');
    if (burger && links) {
        burger.addEventListener('click', function () { links.classList.toggle('open'); });
        // Bam vao 1 link thi tu dong menu
        links.addEventListener('click', function (ev) {
            if (ev.target && ev.target.tagName === 'A') { links.classList.remove('open'); }
        });
    }

    // ----- Nut "Quay lai danh sach" cua bai viet (ban tinh: 1 file/bai, khong truyen ?cat= nhu ban goc) -----
    // Den tu 1 trang danh sach cung site -> quay lai dung trang do (giu vi tri cuon); mo truc tiep -> ve danh sach chinh.
    var backLink = document.querySelector('.back-row a');
    if (backLink && document.referrer && history.length > 1) {
        var sameSite = false;
        try {
            var ref = new URL(document.referrer);
            sameSite = ref.protocol === location.protocol && ref.host === location.host;
        } catch (e) {}
        backLink.addEventListener('click', function (ev) {
            if (sameSite) { ev.preventDefault(); history.back(); }
        });
    }

    // ----- Nav doi nen khi cuon xuong -----
    var nav = document.getElementById('mainNav');
    function onScroll() {
        if (nav) { nav.classList.toggle('scrolled', window.scrollY > 30); }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ----- Popup video gioi thieu (YouTube) -----
    // Chi gan iframe khi bam play (khong tai YouTube ngam), dong thi go iframe de dung phat.
    var pbtn = document.getElementById('trailerBtn');
    var modal = document.getElementById('trailerModal');
    if (pbtn && modal) {
        var frame = document.getElementById('trailerFrame');
        var openTrailer = function () {
            modal.hidden = false;
            document.body.style.overflow = 'hidden';
            var f = document.createElement('iframe');
            f.src = pbtn.getAttribute('data-embed');
            f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
            f.setAttribute('allowfullscreen', '');
            // Trang gui Referrer-Policy: same-origin -> iframe YouTube khong co Referer
            // se bi loi 153 (Video player configuration error). Gan policy rieng cho iframe.
            f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
            frame.appendChild(f);
        };
        var closeTrailer = function () {
            modal.hidden = true;
            document.body.style.overflow = '';
            frame.innerHTML = '';
        };
        pbtn.addEventListener('click', openTrailer);
        modal.addEventListener('click', function (ev) {
            if (ev.target && ev.target.hasAttribute('data-close')) { closeTrailer(); }
        });
        document.addEventListener('keydown', function (ev) {
            if (ev.key === 'Escape' && !modal.hidden) { closeTrailer(); }
        });
    }

    // ----- Dong ho gio may chu (tick tu gio server luc load, khong theo tz client) -----
    var clock = document.querySelector('.nav-clock');
    if (clock) {
        var out = clock.querySelector('.nav-clock-val');
        // Ban giao dien tinh khong co gio server -> lay gio hien tai tren may truy cap.
        var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
        var now = new Date();
        var secs = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
        if (out) { out.textContent = pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds()); }
        setInterval(function () {
            secs = (secs + 1) % 86400;
            if (out) {
                out.textContent = pad(Math.floor(secs / 3600)) + ':' + pad(Math.floor(secs / 60) % 60) + ':' + pad(secs % 60);
            }
        }, 1000);
    }

    // ----- Bo loc chung toc o bang xep hang: chon xong tu submit form -----
    // (inline onchange bi CSP script-src 'self' chan nen phai gan o day)
    var classFilter = document.querySelector('.rank-class-filter');
    if (classFilter) {
        classFilter.addEventListener('change', function () {
            if (this.form) { this.form.submit(); }
        });
    }
    // Bo loc Thang/Tuan su kien Top Boss Guild: doi Tuan -> gui ngay; doi Thang -> bo chon tuan
    // (server tu mo tuan moi nhat cua thang do) roi gui.
    var weekFilter = document.querySelector('.rank-week-filter');
    if (weekFilter) {
        var wkMonth = weekFilter.querySelector('.rank-week-month');
        var wkWeek = weekFilter.querySelector('.rank-week-week');
        if (wkMonth) {
            wkMonth.addEventListener('change', function () {
                if (wkWeek) { wkWeek.disabled = true; }
                weekFilter.submit();
            });
        }
        if (wkWeek) {
            wkWeek.addEventListener('change', function () { weekFilter.submit(); });
        }
    }

    // ----- Thu vien anh: carousel giua-to + cham tron (dots) + lightbox -----
    var track = document.getElementById('galleryTrack');
    if (track) {
        var items = [].slice.call(track.querySelectorAll('.gallery-item'));
        var prev = document.getElementById('galleryPrev');
        var next = document.getElementById('galleryNext');
        var dotsBox = document.getElementById('galleryDots');
        var current = 0;

        // Padding 2 dau de anh dau/cuoi cung ve giua duoc. (Ten rieng, tranh trung 'pad' cua dong ho!)
        var padTrack = function () {
            if (!items.length) { return; }
            var p = Math.max(0, (track.clientWidth - items[0].clientWidth) / 2);
            track.style.paddingLeft = track.style.paddingRight = p + 'px';
        };
        // Cuon sao cho anh i nam giua khung.
        var centerTo = function (i, smooth) {
            var it = items[i];
            if (!it) { return; }
            var left = it.offsetLeft - (track.clientWidth - it.clientWidth) / 2;
            track.scrollTo({ left: left, behavior: smooth === false ? 'auto' : 'smooth' });
        };
        // Danh dau anh o giua (active) + dot - CHI doi class, khong tu-scale (ti le do CSS quyet dinh).
        var setActive = function (i) {
            current = Math.max(0, Math.min(items.length - 1, i));
            for (var k = 0; k < items.length; k++) { items[k].classList.toggle('active', k === current); }
            if (dotsBox) {
                var ds = dotsBox.children;
                for (var d = 0; d < ds.length; d++) { ds[d].classList.toggle('active', d === current); }
            }
        };
        var goTo = function (i) { setActive(i); centerTo(current); };

        // Tao cham tron
        if (dotsBox) {
            for (var n = 0; n < items.length; n++) {
                var dot = document.createElement('button');
                dot.type = 'button';
                dot.className = 'gallery-dot';
                dot.setAttribute('aria-label', 'Ảnh ' + (n + 1));
                (function (idx) { dot.addEventListener('click', function () { goTo(idx); }); })(n);
                dotsBox.appendChild(dot);
            }
        }
        if (prev) { prev.addEventListener('click', function () { goTo(current - 1); }); }
        if (next) { next.addEventListener('click', function () { goTo(current + 1); }); }

        // Vuot/cuon tay -> cap nhat anh giua gan nhat (chi doi class, KHONG cuon lai de tranh lap).
        var syncTimer = null;
        track.addEventListener('scroll', function () {
            if (syncTimer) { clearTimeout(syncTimer); }
            syncTimer = setTimeout(function () {
                var mid = track.scrollLeft + track.clientWidth / 2, best = 0, bestD = Infinity;
                for (var k = 0; k < items.length; k++) {
                    var c = items[k].offsetLeft + items[k].clientWidth / 2, dd = Math.abs(c - mid);
                    if (dd < bestD) { bestD = dd; best = k; }
                }
                setActive(best);
            }, 120);
        }, { passive: true });

        var relayout = function () { padTrack(); centerTo(current, false); };
        window.addEventListener('resize', relayout);
        // Init: chon anh dau, dua ra giua.
        padTrack(); setActive(0); centerTo(0, false);
        window.addEventListener('load', relayout);

        // Lightbox: bam anh -> phong to (bam anh khong active se chuyen toi no)
        var lb = document.getElementById('galleryLightbox');
        var lbImg = document.getElementById('galleryLbImg');
        if (lb && lbImg) {
            var openLb = function (src) { lbImg.src = src; lb.hidden = false; document.body.style.overflow = 'hidden'; };
            var closeLb = function () { lb.hidden = true; lbImg.src = ''; document.body.style.overflow = ''; };
            track.addEventListener('click', function (ev) {
                var t = ev.target;
                if (!t || !t.classList.contains('gallery-item')) { return; }
                var idx = items.indexOf(t);
                if (idx !== current) { goTo(idx); return; } // chua chon -> dua ra giua truoc
                openLb(t.getAttribute('data-full') || t.src);
            });
            lb.addEventListener('click', function (ev) { if (ev.target && ev.target.hasAttribute('data-close')) { closeLb(); } });
            document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !lb.hidden) { closeLb(); } });
        }
    }

    // ----- Hieu ung hien dan (.rv) khi cuon toi -----
    var rvs = document.querySelectorAll('.rv');
    if ('IntersectionObserver' in window) {
        // Nguong 12% khong the dat duoc khi khoi .rv cao hon man hinh (bai viet dai tren dien thoai
        // -> mo ra trang trang). Doi sang: khoi cham vao vung nhin thay duoc 30px la hien.
        var io = new IntersectionObserver(function (entries) {
            for (var i = 0; i < entries.length; i++) {
                if (entries[i].isIntersecting) {
                    entries[i].target.classList.add('on');
                    io.unobserve(entries[i].target);
                }
            }
        }, { threshold: 0, rootMargin: '0px 0px -30px 0px' });
        for (var m = 0; m < rvs.length; m++) { io.observe(rvs[m]); }
    } else {
        for (var n = 0; n < rvs.length; n++) { rvs[n].classList.add('on'); }
    }
})();

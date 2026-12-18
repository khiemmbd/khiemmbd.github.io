/* =====================================================================
 * TUYẾT RƠI TOÀN MÀN HÌNH
 *
 * Vẽ vào <canvas id="snow"> nằm cố định, phủ hết màn hình: trên nội dung và header,
 * dưới lớp popup (xem CSS). Không phụ thuộc thư viện, không bắt sự kiện chuột.
 * - Số hạt thay theo diện tích màn hình (máy nhỏ ít hạt hơn), mỗi hạt có cỡ, tốc độ
 *   và độ mờ khác nhau để có chiều sâu.
 * - Dừng vẽ khi tab bị ẩn; tính lại khi đổi cỡ cửa sổ.
 * - Hệ điều hành bật "giảm chuyển động" thì không chạy.
 * ===================================================================== */
(function () {
    'use strict';

    var canvas = document.getElementById('snow');
    if (!canvas || !canvas.getContext || !window.requestAnimationFrame) {
        return;
    }

    var ctx = canvas.getContext('2d');
    var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

    var MIN_FLAKES = 40;
    var MAX_FLAKES = 260;
    var AREA_PER_FLAKE = 6500;  // px² màn hình cho 1 hạt (bị kẹp trong khoảng MIN → MAX)
    var MAX_DPR = 1.5;          // hạt vẽ mềm nên không cần nét theo hết devicePixelRatio

    var flakes = [];
    var sprites = [];
    var width = 0;
    var height = 0;
    var dpr = 1;
    var sizeScale = 1; // màn hẹp (điện thoại) thì hạt nhỏ lại cho bớt chọi mắt
    var frameId = null;
    var lastTime = 0;

    /** Vẽ sẵn một hạt mềm (lõi trắng, viền tan dần); "core" = bán kính lõi tính theo tỉ lệ của hạt. */
    function makeSprite(core) {
        var size = 64;
        var sprite = document.createElement('canvas');
        sprite.width = size;
        sprite.height = size;
        var g = sprite.getContext('2d');
        var grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
        grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
        grad.addColorStop(core, 'rgba(255, 255, 255, 0.95)');
        grad.addColorStop(Math.min(1, core + 0.25), 'rgba(255, 255, 255, 0.35)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        g.fillStyle = grad;
        g.fillRect(0, 0, size, size);
        return sprite;
    }

    /** Một hạt tuyết. Hạt to rơi nhanh và đậm hơn, hạt nhỏ rơi chậm và mờ hơn. */
    function createFlake(fromTop) {
        var size = (1.4 + Math.pow(Math.random(), 2.2) * 3.8) * sizeScale;
        return {
            x: Math.random() * width,
            y: fromTop ? -12 : Math.random() * height,
            size: size,
            sprite: size / sizeScale < 2.4 ? 0 : size / sizeScale < 3.5 ? 1 : 2,
            speed: 26 + size * 17,           // px / giây
            sway: 10 + Math.random() * 22,   // biên độ lắc ngang (px)
            phase: Math.random() * Math.PI * 2,
            freq: 0.5 + Math.random() * 0.9, // tốc độ lắc (rad / giây)
            alpha: 0.5 + (size / (5.2 * sizeScale)) * 0.5,
        };
    }

    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
        width = window.innerWidth;
        height = window.innerHeight;
        sizeScale = width < 768 ? 0.72 : 1;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);

        var target = Math.round(Math.min(MAX_FLAKES, Math.max(MIN_FLAKES, (width * height) / AREA_PER_FLAKE)));
        while (flakes.length < target) {
            flakes.push(createFlake(false));
        }
        if (flakes.length > target) {
            flakes.length = target;
        }
        canvas.setAttribute('data-flakes', String(flakes.length)); // để kiểm tra / đo đạc
    }

    function draw(now) {
        // tab vừa hiện lại hoặc máy đơ: không để hạt nhảy một nhịp quá 50ms
        var dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        var wind = Math.sin(now / 7000) * 12 + Math.sin(now / 2300) * 4; // gió nhẹ thổi qua lại

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);

        for (var i = 0; i < flakes.length; i++) {
            var f = flakes[i];
            f.phase += f.freq * dt;
            f.y += f.speed * dt;
            f.x += (Math.cos(f.phase) * f.sway * f.freq + wind) * dt;

            if (f.y > height + 12) {
                f = flakes[i] = createFlake(true);
            }
            if (f.x < -20) {
                f.x += width + 40;
            } else if (f.x > width + 20) {
                f.x -= width + 40;
            }

            var d = f.size * 3.2; // đường kính vẽ ra, tính cả viền tan
            ctx.globalAlpha = f.alpha;
            ctx.drawImage(sprites[f.sprite], f.x - d / 2, f.y - d / 2, d, d);
        }
        ctx.globalAlpha = 1;
        frameId = window.requestAnimationFrame(draw);
    }

    function isReduced() {
        return !!(motionQuery && motionQuery.matches);
    }

    function start() {
        if (frameId !== null || isReduced()) {
            return;
        }
        lastTime = window.performance.now();
        frameId = window.requestAnimationFrame(draw);
    }

    function stop() {
        if (frameId !== null) {
            window.cancelAnimationFrame(frameId);
            frameId = null;
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    sprites = [makeSprite(0.18), makeSprite(0.3), makeSprite(0.42)];
    resize();

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
            stop();
        } else {
            start();
        }
    });
    if (motionQuery) {
        var onMotionChange = function () {
            if (isReduced()) {
                stop();
            } else {
                start();
            }
        };
        if (motionQuery.addEventListener) {
            motionQuery.addEventListener('change', onMotionChange);
        } else if (motionQuery.addListener) {
            motionQuery.addListener(onMotionChange); // Safari cũ
        }
    }
    start();
})();

/* =====================================================================
   qrcode.js – tạo mã QR (theo chuẩn ISO/IEC 18004) và vẽ ra <canvas>
   ---------------------------------------------------------------------
   Hỗ trợ: chế độ byte (UTF-8), 4 cấp sửa lỗi L/M/Q/H, tự chọn version 1–40.
   Cách dùng:
     App.qrcode.draw(canvas, 'https://...', { level: 'H' });
     App.qrcode.matrix('văn bản', 'H');   // -> mảng 2 chiều true/false
   ===================================================================== */
(function () {
  window.App = window.App || {};

  /* ---------- Số học trong trường GF(256), đa thức x^8+x^4+x^3+x^2+1 ---------- */
  var EXP = new Uint8Array(512);
  var LOG = new Uint8Array(256);
  (function initGF() {
    for (var i = 0, x = 1; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  })();

  /** Nhân hai phần tử trong GF(256) */
  function gmul(a, b) {
    return a && b ? EXP[LOG[a] + LOG[b]] : 0;
  }

  /* ---------- Bảng chuẩn ----------
     BLOCKS[version-1][cấp L,M,Q,H] = [số byte sửa lỗi mỗi khối, [[số khối, số byte dữ liệu], ...]]
     ALIGN[version-1]  = toạ độ các mẫu căn chỉnh */
  var BLOCKS = [[[7,[1,19]],[10,[1,16]],[13,[1,13]],[17,[1,9]]],[[10,[1,34]],[16,[1,28]],[22,[1,22]],[28,[1,16]]],[[15,[1,55]],[26,[1,44]],[18,[2,17]],[22,[2,13]]],[[20,[1,80]],[18,[2,32]],[26,[2,24]],[16,[4,9]]],[[26,[1,108]],[24,[2,43]],[18,[[2,15],[2,16]]],[22,[[2,11],[2,12]]]],[[18,[2,68]],[16,[4,27]],[24,[4,19]],[28,[4,15]]],[[20,[2,78]],[18,[4,31]],[18,[[2,14],[4,15]]],[26,[[4,13],[1,14]]]],[[24,[2,97]],[22,[[2,38],[2,39]]],[22,[[4,18],[2,19]]],[26,[[4,14],[2,15]]]],[[30,[2,116]],[22,[[3,36],[2,37]]],[20,[[4,16],[4,17]]],[24,[[4,12],[4,13]]]],[[18,[[2,68],[2,69]]],[26,[[4,43],[1,44]]],[24,[[6,19],[2,20]]],[28,[[6,15],[2,16]]]],[[20,[4,81]],[30,[[1,50],[4,51]]],[28,[[4,22],[4,23]]],[24,[[3,12],[8,13]]]],[[24,[[2,92],[2,93]]],[22,[[6,36],[2,37]]],[26,[[4,20],[6,21]]],[28,[[7,14],[4,15]]]],[[26,[4,107]],[22,[[8,37],[1,38]]],[24,[[8,20],[4,21]]],[22,[[12,11],[4,12]]]],[[30,[[3,115],[1,116]]],[24,[[4,40],[5,41]]],[20,[[11,16],[5,17]]],[24,[[11,12],[5,13]]]],[[22,[[5,87],[1,88]]],[24,[[5,41],[5,42]]],[30,[[5,24],[7,25]]],[24,[11,12]]],[[24,[[5,98],[1,99]]],[28,[[7,45],[3,46]]],[24,[[15,19],[2,20]]],[30,[[3,15],[13,16]]]],[[28,[[1,107],[5,108]]],[28,[[10,46],[1,47]]],[28,[[1,22],[15,23]]],[28,[[2,14],[17,15]]]],[[30,[[5,120],[1,121]]],[26,[[9,43],[4,44]]],[28,[[17,22],[1,23]]],[28,[[2,14],[19,15]]]],[[28,[[3,113],[4,114]]],[26,[[3,44],[11,45]]],[26,[[17,21],[4,22]]],[26,[[9,13],[16,14]]]],[[28,[[3,107],[5,108]]],[26,[[3,41],[13,42]]],[30,[[15,24],[5,25]]],[28,[[15,15],[10,16]]]],[[28,[[4,116],[4,117]]],[26,[17,42]],[28,[[17,22],[6,23]]],[30,[[19,16],[6,17]]]],[[28,[[2,111],[7,112]]],[28,[17,46]],[30,[[7,24],[16,25]]],[24,[34,13]]],[[30,[[4,121],[5,122]]],[28,[[4,47],[14,48]]],[30,[[11,24],[14,25]]],[30,[[16,15],[14,16]]]],[[30,[[6,117],[4,118]]],[28,[[6,45],[14,46]]],[30,[[11,24],[16,25]]],[30,[[30,16],[2,17]]]],[[26,[[8,106],[4,107]]],[28,[[8,47],[13,48]]],[30,[[7,24],[22,25]]],[30,[[22,15],[13,16]]]],[[28,[[10,114],[2,115]]],[28,[[19,46],[4,47]]],[28,[[28,22],[6,23]]],[30,[[33,16],[4,17]]]],[[30,[[8,122],[4,123]]],[28,[[22,45],[3,46]]],[30,[[8,23],[26,24]]],[30,[[12,15],[28,16]]]],[[30,[[3,117],[10,118]]],[28,[[3,45],[23,46]]],[30,[[4,24],[31,25]]],[30,[[11,15],[31,16]]]],[[30,[[7,116],[7,117]]],[28,[[21,45],[7,46]]],[30,[[1,23],[37,24]]],[30,[[19,15],[26,16]]]],[[30,[[5,115],[10,116]]],[28,[[19,47],[10,48]]],[30,[[15,24],[25,25]]],[30,[[23,15],[25,16]]]],[[30,[[13,115],[3,116]]],[28,[[2,46],[29,47]]],[30,[[42,24],[1,25]]],[30,[[23,15],[28,16]]]],[[30,[17,115]],[28,[[10,46],[23,47]]],[30,[[10,24],[35,25]]],[30,[[19,15],[35,16]]]],[[30,[[17,115],[1,116]]],[28,[[14,46],[21,47]]],[30,[[29,24],[19,25]]],[30,[[11,15],[46,16]]]],[[30,[[13,115],[6,116]]],[28,[[14,46],[23,47]]],[30,[[44,24],[7,25]]],[30,[[59,16],[1,17]]]],[[30,[[12,121],[7,122]]],[28,[[12,47],[26,48]]],[30,[[39,24],[14,25]]],[30,[[22,15],[41,16]]]],[[30,[[6,121],[14,122]]],[28,[[6,47],[34,48]]],[30,[[46,24],[10,25]]],[30,[[2,15],[64,16]]]],[[30,[[17,122],[4,123]]],[28,[[29,46],[14,47]]],[30,[[49,24],[10,25]]],[30,[[24,15],[46,16]]]],[[30,[[4,122],[18,123]]],[28,[[13,46],[32,47]]],[30,[[48,24],[14,25]]],[30,[[42,15],[32,16]]]],[[30,[[20,117],[4,118]]],[28,[[40,47],[7,48]]],[30,[[43,24],[22,25]]],[30,[[10,15],[67,16]]]],[[30,[[19,118],[6,119]]],[28,[[18,47],[31,48]]],[30,[[34,24],[34,25]]],[30,[[20,15],[61,16]]]]];
  var ALIGN = [[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]];

  var LEVEL_INDEX = { L: 0, M: 1, Q: 2, H: 3 }; // vị trí trong bảng BLOCKS
  var LEVEL_BITS = { L: 1, M: 0, Q: 3, H: 2 };  // 2 bit mã hóa cấp sửa lỗi

  /** Đa thức sinh bậc `degree`, hệ số sắp từ bậc cao nhất xuống (đầu tiên luôn là 1) */
  function rsGenerator(degree) {
    var poly = [1];
    for (var i = 0; i < degree; i++) {
      // nhân với (x + a^i)
      var next = new Array(poly.length + 1).fill(0);
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gmul(poly[j], EXP[i]);
      }
      poly = next;
    }
    return poly;
  }

  /** Tính các byte sửa lỗi Reed–Solomon cho một khối dữ liệu */
  function rsEncode(data, degree) {
    var gen = rsGenerator(degree);
    var rem = new Array(degree).fill(0);
    for (var k = 0; k < data.length; k++) {
      var factor = data[k] ^ rem[0];
      rem.shift();
      rem.push(0);
      if (factor) {
        for (var j = 0; j < degree; j++) rem[j] ^= gmul(gen[j + 1], factor);
      }
    }
    return rem;
  }

  /* ---------- Mã hóa dữ liệu -> dòng bit đã xen kẽ ---------- */
  function codewords(text, level) {
    var bytes = new TextEncoder().encode(text);
    var li = LEVEL_INDEX[level];

    // chọn version nhỏ nhất chứa đủ
    var version = 0;
    var layout;
    for (var v = 1; v <= 40; v++) {
      var spec = BLOCKS[v - 1][li];
      var groups = typeof spec[1][0] === 'number' ? [spec[1]] : spec[1];
      var total = groups.reduce(function (sum, g) {
        return sum + g[0] * g[1];
      }, 0);
      var countBits = v < 10 ? 8 : 16;
      if (4 + countBits + bytes.length * 8 <= total * 8) {
        version = v;
        layout = { ec: spec[0], groups: groups, total: total, countBits: countBits };
        break;
      }
    }
    if (!version) throw new Error('qrcode: dữ liệu quá dài (' + bytes.length + ' byte)');

    // đóng gói bit theo từng byte
    var buf = [];
    var bitCount = 0;
    function push(val, len) {
      for (var i = len - 1; i >= 0; i--) {
        if (bitCount % 8 === 0) buf.push(0);
        buf[buf.length - 1] |= ((val >>> i) & 1) << (7 - (bitCount % 8));
        bitCount++;
      }
    }

    push(4, 4); // chỉ báo chế độ byte
    push(bytes.length, layout.countBits);
    for (var i = 0; i < bytes.length; i++) push(bytes[i], 8);
    push(0, Math.min(4, layout.total * 8 - bitCount)); // kết thúc dữ liệu
    while (bitCount % 8) push(0, 1);
    for (var pad = 0; buf.length < layout.total; pad ^= 1) buf.push(pad ? 0x11 : 0xec);

    // chia khối, tính sửa lỗi, rồi xen kẽ dữ liệu trước – sửa lỗi sau
    var blocks = [];
    var offset = 0;
    layout.groups.forEach(function (g) {
      for (var n = 0; n < g[0]; n++) {
        var d = buf.slice(offset, offset + g[1]);
        offset += g[1];
        blocks.push({ data: d, ec: rsEncode(d, layout.ec) });
      }
    });
    var stream = [];
    var longest = Math.max.apply(null, blocks.map(function (b) { return b.data.length; }));
    for (i = 0; i < longest; i++) {
      blocks.forEach(function (b) { if (i < b.data.length) stream.push(b.data[i]); });
    }
    for (i = 0; i < layout.ec; i++) {
      blocks.forEach(function (b) { stream.push(b.ec[i]); });
    }
    return { version: version, stream: stream };
  }

  /* ---------- Đặt bit vào ma trận, chọn mặt nạ ---------- */
  function build(text, level) {
    var packed = codewords(text, level);
    var version = packed.version;
    var stream = packed.stream;
    var n = version * 4 + 17;
    var modules = [];
    var reserved = [];
    for (var i = 0; i < n; i++) {
      modules.push(new Array(n).fill(false));
      reserved.push(new Array(n).fill(false));
    }

    function setFunction(x, y, dark) {
      modules[y][x] = dark;
      reserved[y][x] = true;
    }

    // mẫu định thời
    for (i = 8; i < n - 8; i++) {
      setFunction(6, i, i % 2 === 0);
      setFunction(i, 6, i % 2 === 0);
    }
    // mẫu định vị + vùng phân cách ở 3 góc
    [[3, 3], [n - 4, 3], [3, n - 4]].forEach(function (c) {
      for (var dy = -4; dy <= 4; dy++) {
        for (var dx = -4; dx <= 4; dx++) {
          var dist = Math.max(Math.abs(dx), Math.abs(dy));
          var x = c[0] + dx;
          var y = c[1] + dy;
          if (x >= 0 && x < n && y >= 0 && y < n) setFunction(x, y, dist !== 2 && dist !== 4);
        }
      }
    });
    // mẫu căn chỉnh (bỏ qua 3 góc đã có mẫu định vị)
    var pos = ALIGN[version - 1];
    var last = pos.length - 1;
    for (var a = 0; a < pos.length; a++) {
      for (var b = 0; b < pos.length; b++) {
        if ((a === 0 && b === 0) || (a === 0 && b === last) || (a === last && b === 0)) continue;
        for (var ay = -2; ay <= 2; ay++) {
          for (var ax = -2; ax <= 2; ax++) {
            setFunction(pos[a] + ax, pos[b] + ay, Math.max(Math.abs(ax), Math.abs(ay)) !== 1);
          }
        }
      }
    }

    function drawFormat(mask) {
      var data = (LEVEL_BITS[level] << 3) | mask;
      var rem = data;
      for (var k = 0; k < 10; k++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      var bits = ((data << 10) | rem) ^ 0x5412;
      function bit(k) {
        return ((bits >>> k) & 1) === 1;
      }
      for (k = 0; k <= 5; k++) setFunction(8, k, bit(k));
      setFunction(8, 7, bit(6));
      setFunction(8, 8, bit(7));
      setFunction(7, 8, bit(8));
      for (k = 9; k < 15; k++) setFunction(14 - k, 8, bit(k));
      for (k = 0; k < 8; k++) setFunction(n - 1 - k, 8, bit(k));
      for (k = 8; k < 15; k++) setFunction(8, n - 15 + k, bit(k));
      setFunction(8, n - 8, true); // ô luôn tối
    }

    function drawVersion() {
      if (version < 7) return;
      var rem = version;
      for (var k = 0; k < 12; k++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
      var bits = (version << 12) | rem;
      for (k = 0; k < 18; k++) {
        var bit = ((bits >>> k) & 1) === 1;
        var a = Math.floor(k / 3);
        var b = (k % 3) + n - 11;
        setFunction(a, b, bit);
        setFunction(b, a, bit);
      }
    }

    drawFormat(0); // vẽ tạm để giữ chỗ
    drawVersion();

    // dữ liệu: đi zigzag theo cặp cột, từ phải sang trái
    var bitLength = stream.length * 8;
    var bi = 0;
    for (var right = n - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < n; vert++) {
        for (var j = 0; j < 2; j++) {
          var x = right - j;
          var upward = ((right + 1) & 2) === 0;
          var y = upward ? n - 1 - vert : vert;
          if (!reserved[y][x]) {
            modules[y][x] = bi < bitLength && ((stream[bi >> 3] >>> (7 - (bi & 7))) & 1) === 1;
            bi++;
          }
        }
      }
    }

    var MASKS = [
      function (x, y) { return (x + y) % 2 === 0; },
      function (x, y) { return y % 2 === 0; },
      function (x, y) { return x % 3 === 0; },
      function (x, y) { return (x + y) % 3 === 0; },
      function (x, y) { return (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0; },
      function (x, y) { return ((x * y) % 2) + ((x * y) % 3) === 0; },
      function (x, y) { return (((x * y) % 2) + ((x * y) % 3)) % 2 === 0; },
      function (x, y) { return (((x + y) % 2) + ((x * y) % 3)) % 2 === 0; },
    ];

    function applyMask(mask) {
      for (var y = 0; y < n; y++) {
        for (var x = 0; x < n; x++) {
          if (!reserved[y][x] && mask(x, y)) modules[y][x] = !modules[y][x];
        }
      }
    }

    // điểm phạt theo 4 quy tắc của chuẩn, dùng để chọn mặt nạ tốt nhất
    function penalty() {
      var score = 0;
      var x;
      var y;
      var dark = 0;

      function line(col, index) {
        var out = new Array(n);
        for (var k = 0; k < n; k++) out[k] = col ? modules[k][index] : modules[index][k];
        return out;
      }
      function scoreLine(row) {
        var s = 0;
        var len = 1;
        var runs = [];
        for (var k = 0; k < n; k++) {
          if (k > 0 && row[k] === row[k - 1]) len++;
          else {
            if (k > 0 && len >= 5) s += len - 2; // quy tắc 1: >= 5 ô cùng màu
            len = 1;
          }
          var tail = runs[runs.length - 1];
          if (tail && tail[0] === row[k]) tail[1]++;
          else runs.push([row[k], 1]);
        }
        if (len >= 5) s += len - 2;
        // quy tắc 3: dạng 1011101 kề >= 4 ô sáng ở một phía
        for (k = 1; k + 4 < runs.length; k++) {
          var r = runs.slice(k, k + 5);
          var core = r[0][0] && r[0][1] === 1 && !r[1][0] && r[1][1] === 1 && r[2][0] && r[2][1] === 3 && !r[3][0] && r[3][1] === 1 && r[4][0] && r[4][1] === 1;
          if (!core) continue;
          if (k >= 1 && !runs[k - 1][0] && runs[k - 1][1] >= 4) s += 40;
          if (k + 5 < runs.length && !runs[k + 5][0] && runs[k + 5][1] >= 4) s += 40;
        }
        return s;
      }
      for (i = 0; i < n; i++) score += scoreLine(line(0, i)) + scoreLine(line(1, i));

      for (y = 0; y < n - 1; y++) {
        for (x = 0; x < n - 1; x++) {
          var allSame = modules[y][x] === modules[y][x + 1] && modules[y][x] === modules[y + 1][x] && modules[y][x] === modules[y + 1][x + 1];
          if (allSame) score += 3; // quy tắc 2: khối 2x2 cùng màu
        }
      }
      for (y = 0; y < n; y++) for (x = 0; x < n; x++) if (modules[y][x]) dark++;
      score += (Math.abs((dark * 100) / (n * n) - 50) / 5) * 10; // quy tắc 4: tỉ lệ ô tối

      return score;
    }

    var best = 0;
    var bestScore = Infinity;
    for (var m = 0; m < MASKS.length; m++) {
      applyMask(MASKS[m]);
      drawFormat(m);
      var s = penalty();
      if (s < bestScore) {
        bestScore = s;
        best = m;
      }
      applyMask(MASKS[m]); // hoàn tác để thử mặt nạ kế tiếp
    }
    applyMask(MASKS[best]);
    drawFormat(best);

    return modules;
  }

  App.qrcode = {
    /** Tạo ma trận module (mảng 2 chiều true = ô tối) */
    matrix: function (text, level) {
      return build(String(text), LEVEL_INDEX[level] != null ? level : 'H');
    },

    /** Vẽ mã QR lên <canvas> */
    draw: function (canvas, text, options) {
      var o = Object.assign({ level: 'H', scale: 4, dark: '#000000', light: '#ffffff' }, options);
      var m = build(String(text), LEVEL_INDEX[o.level] != null ? o.level : 'H');
      var size = m.length;
      var px = Math.max(1, Math.round(o.scale));
      canvas.width = canvas.height = size * px;
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = o.light;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = o.dark;
      for (var y = 0; y < size; y++) {
        for (var x = 0; x < size; x++) {
          if (m[y][x]) ctx.fillRect(x * px, y * px, px, px);
        }
      }
      return canvas;
    },
  };
})();

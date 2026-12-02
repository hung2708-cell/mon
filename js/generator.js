// =========================================================
// MÁY SINH ĐỀ TỰ ĐỘNG VÔ HẠN (LỚP 1 – LỚP 5)
// Bám sát SGK Toán Kết nối tri thức (KNTT) & Toán Tư Duy Nâng Cao
// Mỗi lượt tạo bộ đề hoàn toàn mới (không bao giờ hết bài!)
// =========================================================

window.PracticeGenerator = (function () {
  function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildNumericQuestion(q, correctVal, explain, unit = '') {
    const suffix = unit ? ' ' + unit : '';
    const set = new Set([correctVal]);
    const offsets = [-10, -5, -3, -2, -1, 1, 2, 3, 5, 10, 4, -4, 6, 8];
    let guard = 0;
    while (set.size < 4 && guard < 60) {
      guard++;
      const off = pick(offsets);
      const cand = correctVal + off;
      if (cand >= 0 && cand !== correctVal) set.add(cand);
    }
    while (set.size < 4) set.add(correctVal + set.size + 1);
    const nums = shuffle(Array.from(set));
    return {
      q,
      opts: nums.map(n => `${n}${suffix}`),
      ans: nums.indexOf(correctVal),
      explain
    };
  }

  function buildDecimalQuestion(q, correctVal, explain, unit = '') {
    const suffix = unit ? ' ' + unit : '';
    const fmt = n => String(Number(n.toFixed(2))).replace('.', ',');
    const correctStr = fmt(correctVal);
    const set = new Set([correctStr]);
    const deltas = [0.5, -0.5, 1, -1, 0.25, 1.5, 2, -0.25, 0.1, 10];
    let guard = 0;
    while (set.size < 4 && guard < 50) {
      guard++;
      const cand = correctVal + pick(deltas);
      if (cand > 0) set.add(fmt(cand));
    }
    const vals = shuffle(Array.from(set));
    return {
      q,
      opts: vals.map(v => `${v}${suffix}`),
      ans: vals.indexOf(correctStr),
      explain
    };
  }

  // ==================== LỚP 1 ====================
  function genG1SGK() {
    const type = rand(1, 5);
    if (type === 1) {
      // Cộng không nhớ phạm vi 100
      const a1 = rand(1, 5), a0 = rand(1, 4);
      const b1 = rand(1, 4), b0 = rand(1, 5);
      const a = a1 * 10 + a0, b = b1 * 10 + b0;
      return buildNumericQuestion(`Tính: ${a} + ${b} = ?`, a + b, `${a} + ${b} = ${a + b}.`);
    }
    if (type === 2) {
      // Trừ không nhớ phạm vi 100
      const b1 = rand(1, 4), b0 = rand(1, 4);
      const a1 = rand(b1 + 1, 9), a0 = rand(b0, 9);
      const a = a1 * 10 + a0, b = b1 * 10 + b0;
      return buildNumericQuestion(`Tính: ${a} − ${b} = ?`, a - b, `${a} − ${b} = ${a - b}.`);
    }
    if (type === 3) {
      // Số gồm chục và đơn vị
      const chuc = rand(2, 9), dv = rand(0, 9);
      const num = chuc * 10 + dv;
      return buildNumericQuestion(`Số gồm ${chuc} chục và ${dv} đơn vị là số nào?`, num, `${chuc} chục = ${chuc * 10}, thêm ${dv} đơn vị là ${num}.`);
    }
    if (type === 4) {
      // Toán có lời văn
      const name = pick(['An', 'Bình', 'Chi', 'Lan', 'Minh', 'Hoa']);
      const item = pick(['quả táo', 'viên bi', 'bông hoa', 'chiếc kẹo', 'bút chì']);
      const a = rand(11, 24), b = rand(3, 5);
      if (Math.random() < 0.5) {
        return buildNumericQuestion(`${name} có ${a} ${item}, mẹ cho thêm ${b} ${item}. Hỏi ${name} có tất cả bao nhiêu ${item}?`, a + b, `${a} + ${b} = ${a + b} (${item}).`, item);
      }
      return buildNumericQuestion(`${name} có ${a + b} ${item}, ${name} tặng bạn ${b} ${item}. Hỏi ${name} còn lại bao nhiêu ${item}?`, a, `${a + b} − ${b} = ${a} (${item}).`, item);
    }
    // Liền trước / liền sau
    const n = rand(12, 98);
    if (Math.random() < 0.5) {
      return buildNumericQuestion(`Số liền sau của số ${n} là số nào?`, n + 1, `Số liền sau của ${n} là ${n} + 1 = ${n + 1}.`);
    }
    return buildNumericQuestion(`Số liền trước của số ${n} là số nào?`, n - 1, `Số liền trước của ${n} là ${n} − 1 = ${n - 1}.`);
  }

  function genG1Adv() {
    if (window.SpecialMathGenerators && Math.random() < 0.65) {
      const key = pick(['g1-thanh-phan-thay-doi', 'g1-xep-hang-them-bot', 'g1-quy-luat-bieu-tuong']);
      if (window.SpecialMathGenerators[key]) return window.SpecialMathGenerators[key]();
    }
    const type = rand(1, 4);
    if (type === 1) {
      // Dãy số quy luật +2 hoặc +3
      const step = pick([2, 3, 5]);
      const start = rand(1, 10);
      const seq = [start, start + step, start + step * 2, start + step * 3];
      const ans = start + step * 4;
      return buildNumericQuestion(`Tìm số thích hợp điền vào dấu (?):  ${seq.join(', ')}, (?)`, ans, `Mỗi số tăng thêm ${step} đơn vị: ${seq[3]} + ${step} = ${ans}.`);
    }
    if (type === 2) {
      // Toán biểu tượng
      const a = rand(3, 9), b = rand(2, 8);
      return buildNumericQuestion(`Biết 🍎 + 🍎 = ${a * 2} và 🍎 + 🍌 = ${a + b}. Hỏi 🍌 bằng mấy?`, b, `🍎 = ${a} (vì ${a} + ${a} = ${a * 2}). Suy ra 🍌 = ${a + b} − ${a} = ${b}.`);
    }
    if (type === 3) {
      // Xếp hàng
      const front = rand(2, 7), back = rand(2, 8);
      const name = pick(['Lan', 'Minh', 'Hùng', 'Mai']);
      return buildNumericQuestion(`Xếp hàng mua vé: trước ${name} có ${front} bạn, sau ${name} có ${back} bạn. Hỏi hàng đó có tất cả mấy bạn?`, front + back + 1, `${front} bạn trước + 1 (${name}) + ${back} bạn sau = ${front + back + 1} bạn.`, 'bạn');
    }
    // Tìm số còn thiếu trong phép tính
    const a = rand(5, 15), b = rand(4, 12);
    return buildNumericQuestion(`Điền số thích hợp vào ô trống:  ${a} + ⬜ = ${a + b}`, b, `Vì ${a} + ${b} = ${a + b} nên ô trống là ${b}.`);
  }

  // ==================== LỚP 2 ====================
  function genG2SGK() {
    const type = rand(1, 5);
    if (type === 1) {
      // Cộng có nhớ phạm vi 100
      const a = rand(16, 68), b = rand(15, 29);
      return buildNumericQuestion(`Tính: ${a} + ${b} = ?`, a + b, `${a} + ${b} = ${a + b}.`);
    }
    if (type === 2) {
      // Trừ có nhớ phạm vi 100
      const a = rand(41, 95), b = rand(14, 38);
      return buildNumericQuestion(`Tính: ${a} − ${b} = ?`, a - b, `${a} − ${b} = ${a - b}.`);
    }
    if (type === 3) {
      // Bảng nhân chia 2 và 5
      const base = pick([2, 5]);
      const k = rand(3, 10);
      if (Math.random() < 0.5) {
        return buildNumericQuestion(`Tính: ${base} × ${k} = ?`, base * k, `${base} × ${k} = ${base * k}.`);
      }
      return buildNumericQuestion(`Tính: ${base * k} : ${base} = ?`, k, `${base * k} : ${base} = ${k}.`);
    }
    if (type === 4) {
      // Đường gấp khúc
      const d1 = rand(4, 12), d2 = rand(5, 14), d3 = rand(3, 10);
      return buildNumericQuestion(`Đường gấp khúc ABCD gồm 3 đoạn thẳng dài ${d1} cm, ${d2} cm và ${d3} cm. Độ dài đường gấp khúc là:`, d1 + d2 + d3, `${d1} + ${d2} + ${d3} = ${d1 + d2 + d3} (cm).`, 'cm');
    }
    // Cộng trừ số có 3 chữ số không nhớ
    const a = rand(2, 5) * 100 + rand(1, 4) * 10 + rand(1, 4);
    const b = rand(1, 4) * 100 + rand(1, 5) * 10 + rand(1, 5);
    return buildNumericQuestion(`Tính: ${a} + ${b} = ?`, a + b, `${a} + ${b} = ${a + b}.`);
  }

  function genG2Adv() {
    if (window.SpecialMathGenerators && Math.random() < 0.75) {
      const key = pick(['g2-so-hang-tong', 'g2-thay-doi-tong', 'g2-hieu-so-bi-tru', 'g2-cau-tao-so', 'g2-tinh-nhanh-tim-x', 'g2-tuoi-thoi-gian-trong-cay']);
      if (window.SpecialMathGenerators[key]) return window.SpecialMathGenerators[key]();
    }
    const type = rand(1, 4);
    if (type === 1) {
      // Hiệu số tuổi không đổi
      const diff = rand(3, 8);
      const em = rand(5, 9), anh = em + diff, years = rand(4, 12);
      return buildNumericQuestion(`Năm nay anh ${anh} tuổi, em ${em} tuổi. Hỏi ${years} năm nữa anh hơn em bao nhiêu tuổi?`, diff, `Hiệu số tuổi không bao giờ thay đổi: ${anh} − ${em} = ${diff} tuổi.`, 'tuổi');
    }
    if (type === 2) {
      // Xếp hàng tính trùng
      const fromStart = rand(4, 9), fromEnd = rand(4, 9);
      return buildNumericQuestion(`Trong hàng thể dục, bạn Bình đứng thứ ${fromStart} từ đầu hàng và thứ ${fromEnd} từ cuối hàng. Hàng đó có mấy bạn?`, fromStart + fromEnd - 1, `${fromStart} + ${fromEnd} − 1 = ${fromStart + fromEnd - 1} bạn (trừ 1 vì Bình bị tính 2 lần).`, 'bạn');
    }
    if (type === 3) {
      // Trồng cây 2 đầu đường
      const dist = pick([2, 5]);
      const segs = rand(4, 9);
      const len = dist * segs;
      return buildNumericQuestion(`Đoạn đường dài ${len} m trồng cây cách đều ${dist} m ở cả hai đầu đường. Hỏi có tất cả mấy cây?`, segs + 1, `Số khoảng cách = ${len} : ${dist} = ${segs}. Trồng cả 2 đầu nên có ${segs} + 1 = ${segs + 1} cây.`, 'cây');
    }
    // Tìm x
    const x = rand(8, 25), a = rand(10, 20), c = rand(5, 15);
    const rhs = x + a + c;
    return buildNumericQuestion(`Tìm x biết: x + ${a} = ${rhs} − ${c}`, x, `${rhs} − ${c} = ${rhs - c}. Suy ra x = ${rhs - c} − ${a} = ${x}.`);
  }

  // ==================== LỚP 3 ====================
  function genG3SGK() {
    const type = rand(1, 5);
    if (type === 1) {
      // Bảng cửu chương 6-9
      const a = rand(6, 9), b = rand(4, 9);
      if (Math.random() < 0.5) return buildNumericQuestion(`Tính nhẩm: ${a} × ${b} = ?`, a * b, `${a} × ${b} = ${a * b}.`);
      return buildNumericQuestion(`Tính nhẩm: ${a * b} : ${a} = ?`, b, `${a * b} : ${a} = ${b}.`);
    }
    if (type === 2) {
      // Thứ tự phép tính
      const a = rand(10, 40), b = rand(3, 9), c = rand(2, 8);
      return buildNumericQuestion(`Tính giá trị biểu thức: ${a} + ${b} × ${c} = ?`, a + b * c, `Nhân trước: ${b} × ${c} = ${b * c}, sau đó ${a} + ${b * c} = ${a + b * c}.`);
    }
    if (type === 3) {
      // Chu vi & diện tích HCN/HV
      const dai = rand(7, 15), rong = rand(3, 6);
      if (Math.random() < 0.5) {
        return buildNumericQuestion(`Hình chữ nhật có chiều dài ${dai} cm, chiều rộng ${rong} cm. Chu vi của nó là:`, (dai + rong) * 2, `Chu vi = (${dai} + ${rong}) × 2 = ${(dai + rong) * 2} cm.`, 'cm');
      }
      return buildNumericQuestion(`Hình chữ nhật có chiều dài ${dai} cm, chiều rộng ${rong} cm. Diện tích của nó là:`, dai * rong, `Diện tích = ${dai} × ${rong} = ${dai * rong} cm².`, 'cm²');
    }
    if (type === 4) {
      // Đổi đơn vị kg -> g hoặc m -> cm
      const kg = rand(2, 6), g = rand(1, 8) * 50;
      return buildNumericQuestion(`Đổi đơn vị: ${kg} kg ${g} g = ... g?`, kg * 1000 + g, `${kg} kg = ${kg * 1000} g → ${kg * 1000} + ${g} = ${kg * 1000 + g} g.`, 'g');
    }
    // Hình tròn d = 2r
    const r = rand(4, 14);
    return buildNumericQuestion(`Một hình tròn có bán kính r = ${r} cm. Đường kính của hình tròn đó là:`, r * 2, `Đường kính gấp 2 lần bán kính: ${r} × 2 = ${r * 2} cm.`, 'cm');
  }

  function genG3Adv() {
    if (window.SpecialMathGenerators && Math.random() < 0.7) {
      const key = pick(['g3-thay-doi-tong-hieu-tich', 'g3-tinh-nguoc-rut-ve-don-vi', 'g3-hinh-hoc-chu-vi-dien-tich']);
      if (window.SpecialMathGenerators[key]) return window.SpecialMathGenerators[key]();
    }
    const type = rand(1, 4);
    if (type === 1) {
      // Tính ngược từ cuối
      const x = rand(5, 14), m = rand(3, 6), add = rand(6, 18);
      const res = x * m + add;
      return buildNumericQuestion(`Tìm một số biết rằng lấy số đó nhân với ${m} rồi cộng thêm ${add} thì được ${res}.`, x, `Tính ngược: ${res} − ${add} = ${res - add}; ${res - add} : ${m} = ${x}.`);
    }
    if (type === 2) {
      // Rút về đơn vị
      const unitVal = rand(5, 9), n1 = rand(4, 7), n2 = rand(6, 9);
      return buildNumericQuestion(`Có ${unitVal * n1} quyển vở chia đều vào ${n1} chồng. Hỏi ${n2} chồng như thế có bao nhiêu quyển vở?`, unitVal * n2, `1 chồng có: ${unitVal * n1} : ${n1} = ${unitVal} quyển. ${n2} chồng có: ${unitVal} × ${n2} = ${unitVal * n2} quyển.`, 'quyển');
    }
    if (type === 3) {
      // Tính nhanh phân phối
      const a = rand(6, 9), b = rand(2, 7), c = 10 - b;
      return buildNumericQuestion(`Tính nhanh: ${a} × ${b} + ${a} × ${c} = ?`, a * 10, `${a} × (${b} + ${c}) = ${a} × 10 = ${a * 10}.`);
    }
    // Cưa gỗ
    const pieces = rand(4, 8), mins = rand(3, 6);
    return buildNumericQuestion(`Cưa một khúc gỗ thành ${pieces} đoạn bằng nhau, mỗi lần cưa mất ${mins} phút. Hỏi cưa xong mất bao lâu?`, (pieces - 1) * mins, `Để có ${pieces} đoạn chỉ cần ${pieces - 1} nhát cưa → (${pieces - 1}) × ${mins} = ${(pieces - 1) * mins} phút.`, 'phút');
  }

  // ==================== LỚP 4 ====================
  function genG4SGK() {
    const type = rand(1, 5);
    if (type === 1) {
      // Trung bình cộng
      const avg = rand(12, 30), d = rand(2, 8);
      const a = avg - d, b = avg, c = avg + d;
      return buildNumericQuestion(`Trung bình cộng của ba số ${a}, ${b} và ${c} là:`, avg, `(${a} + ${b} + ${c}) : 3 = ${avg}.`);
    }
    if (type === 2) {
      // Tổng – Hiệu
      const big = rand(22, 48), small = rand(10, big - 6);
      const sum = big + small, diff = big - small;
      if (Math.random() < 0.5) {
        return buildNumericQuestion(`Tổng hai số là ${sum}, hiệu hai số là ${diff}. Tìm số lớn.`, big, `Số lớn = (${sum} + ${diff}) : 2 = ${big}.`);
      }
      return buildNumericQuestion(`Tổng hai số là ${sum}, hiệu hai số là ${diff}. Tìm số bé.`, small, `Số bé = (${sum} − ${diff}) : 2 = ${small}.`);
    }
    if (type === 3) {
      // Tìm phân số của một số
      const mau = pick([3, 4, 5, 6, 8]);
      const tu = rand(1, mau - 1);
      const total = mau * rand(4, 12);
      const ans = (total / mau) * tu;
      return buildNumericQuestion(`Tìm ${tu}/${mau} của ${total}:`, ans, `${total} × ${tu} : ${mau} = ${ans}.`);
    }
    if (type === 4) {
      // Tính thuận tiện 25 x 4 hoặc 125 x 8
      const k = rand(11, 39);
      return buildNumericQuestion(`Tính nhanh: 25 × ${k} × 4 = ?`, k * 100, `(25 × 4) × ${k} = 100 × ${k} = ${k * 100}.`);
    }
    // Đổi tấn/tạ -> kg
    const tan = rand(1, 5), ta = rand(1, 9);
    return buildNumericQuestion(`Đổi đơn vị: ${tan} tấn ${ta} tạ = ... kg?`, tan * 1000 + ta * 100, `${tan} tấn = ${tan * 1000} kg; ${ta} tạ = ${ta * 100} kg → ${tan * 1000 + ta * 100} kg.`, 'kg');
  }

  function genG4Adv() {
    if (window.SpecialMathGenerators && Math.random() < 0.65) {
      const key = pick(['g4-tong-hieu-tong-ti-an', 'g4-day-so-gauss-tbc']);
      if (window.SpecialMathGenerators[key]) return window.SpecialMathGenerators[key]();
    }
    const type = rand(1, 4);
    if (type === 1) {
      // Tổng dãy số cách đều (Gauss)
      const n = pick([10, 12, 16, 20]);
      const sum = ((1 + n) * n) / 2;
      return buildNumericQuestion(`Tính nhanh tổng dãy số: 1 + 2 + 3 + ... + ${n} = ?`, sum, `Tổng = (1 + ${n}) × ${n} : 2 = ${sum}.`);
    }
    if (type === 2) {
      // Tổng - Tỉ
      const p1 = rand(2, 4), p2 = rand(p1 + 1, 6), unit = rand(4, 12);
      const sum = (p1 + p2) * unit;
      return buildNumericQuestion(`Tổng hai số là ${sum}, tỉ số của hai số là ${p1}/${p2}. Tìm số lớn.`, p2 * unit, `Tổng số phần = ${p1} + ${p2} = ${p1 + p2}. Số lớn = ${sum} : ${p1 + p2} × ${p2} = ${p2 * unit}.`);
    }
    if (type === 3) {
      // Hiệu - Tỉ
      const p1 = rand(2, 4), p2 = p1 + rand(2, 3), unit = rand(5, 11);
      const diff = (p2 - p1) * unit;
      return buildNumericQuestion(`Hiệu hai số là ${diff}, tỉ số của hai số là ${p1}/${p2}. Tìm số bé.`, p1 * unit, `Hiệu số phần = ${p2} − ${p1} = ${p2 - p1}. Số bé = ${diff} : ${p2 - p1} × ${p1} = ${p1 * unit}.`);
    }
    // Số số hạng dãy chẵn
    const last = rand(12, 30) * 2;
    const count = (last - 2) / 2 + 1;
    return buildNumericQuestion(`Dãy số chẵn 2, 4, 6, ..., ${last} có tất cả bao nhiêu số hạng?`, count, `Số số hạng = (${last} − 2) : 2 + 1 = ${count} số.`, 'số');
  }

  // ==================== LỚP 5 ====================
  function genG5SGK() {
    const type = rand(1, 5);
    if (type === 1) {
      // Tỉ số phần trăm của 1 số
      const pct = pick([10, 15, 20, 25, 30, 40, 50]);
      const total = rand(2, 9) * 40;
      const ans = (total * pct) / 100;
      return buildNumericQuestion(`Tìm ${pct}% của ${total}:`, ans, `${total} × ${pct} : 100 = ${ans}.`);
    }
    if (type === 2) {
      // Chuyển động đều s = v * t
      const v = rand(35, 65), t = rand(2, 5);
      return buildNumericQuestion(`Một ô tô đi với vận tốc ${v} km/giờ trong ${t} giờ. Quãng đường đi được là:`, v * t, `s = v × t = ${v} × ${t} = ${v * t} km.`, 'km');
    }
    if (type === 3) {
      // Diện tích tam giác hoặc hình thang
      const a = rand(6, 16) * 2, h = rand(4, 12);
      return buildNumericQuestion(`Hình tam giác có đáy dài ${a} cm, chiều cao ${h} cm. Diện tích hình tam giác là:`, (a * h) / 2, `S = (${a} × ${h}) : 2 = ${(a * h) / 2} cm².`, 'cm²');
    }
    if (type === 4) {
      // Thể tích hình hộp chữ nhật
      const a = rand(3, 8), b = rand(2, 6), c = rand(2, 5);
      return buildNumericQuestion(`Hình hộp chữ nhật dài ${a} dm, rộng ${b} dm, cao ${c} dm có thể tích là:`, a * b * c, `V = ${a} × ${b} × ${c} = ${a * b * c} dm³.`, 'dm³');
    }
    // Nhân chia số thập phân với 0.5 / 0.25
    const n = rand(4, 24) + 0.5;
    return buildDecimalQuestion(`Tính nhẩm: ${String(n).replace('.', ',')} : 0,5 = ?`, n * 2, `Chia cho 0,5 bằng nhân với 2: ${String(n).replace('.', ',')} × 2 = ${n * 2}.`);
  }

  function genG5Adv() {
    if (window.SpecialMathGenerators && Math.random() < 0.65) {
      const key = pick(['g5-chuyen-dong-gia-thiet-tam', 'g5-ti-so-phan-tram-hinh-hoc']);
      if (window.SpecialMathGenerators[key]) return window.SpecialMathGenerators[key]();
    }
    const type = rand(1, 4);
    if (type === 1) {
      // Chuyển động ngược chiều gặp nhau
      const v1 = rand(35, 50), v2 = rand(40, 60), t = rand(2, 4);
      const s = (v1 + v2) * t;
      return buildNumericQuestion(`Hai xe xuất phát cùng lúc từ A và B cách nhau ${s} km đi ngược chiều với vận tốc ${v1} km/h và ${v2} km/h. Sau mấy giờ hai xe gặp nhau?`, t, `Tổng vận tốc: ${v1} + ${v2} = ${v1 + v2} km/h. Thời gian = ${s} : ${v1 + v2} = ${t} giờ.`, 'giờ');
    }
    if (type === 2) {
      // Bài toán Gà - Chó (Giả thiết tạm)
      const cho = rand(6, 16), ga = rand(8, 20);
      const totalCon = cho + ga;
      const totalChan = cho * 4 + ga * 2;
      return buildNumericQuestion(`Vừa gà vừa chó có tất cả ${totalCon} con và ${totalChan} chân. Hỏi có bao nhiêu con chó?`, cho, `Giả sử cả ${totalCon} con đều là gà → ${totalCon * 2} chân. Hụt ${totalChan - totalCon * 2} chân → Số chó = ${totalChan - totalCon * 2} : 2 = ${cho} con.`, 'con');
    }
    if (type === 3) {
      // Tam giác chung chiều cao
      const sSmall = rand(12, 35);
      return buildNumericQuestion(`Tam giác ABC có M là trung điểm đáy BC. Biết diện tích tam giác ABM là ${sSmall} cm². Diện tích tam giác ABC là:`, sSmall * 2, `Vì đáy BC gấp đôi đáy BM và chung chiều cao từ đỉnh A nên S(ABC) = ${sSmall} × 2 = ${sSmall * 2} cm².`, 'cm²');
    }
    // Tăng cạnh hình vuông thêm k%
    const pct = pick([10, 20, 30, 50]);
    const inc = ((100 + pct) * (100 + pct)) / 100 - 100;
    return buildNumericQuestion(`Nếu tăng cạnh một hình vuông thêm ${pct}% thì diện tích hình vuông tăng thêm bao nhiêu phần trăm?`, inc, `Cạnh mới = ${100 + pct}%. Diện tích mới = ${100 + pct}% × ${100 + pct}% = ${100 + inc}% → Tăng thêm ${inc}%.`, '%');
  }

  function generateMathSet(grade, mode = 'sgk', count = 10) {
    const gens = {
      1: mode === 'adv' ? genG1Adv : genG1SGK,
      2: mode === 'adv' ? genG2Adv : genG2SGK,
      3: mode === 'adv' ? genG3Adv : genG3SGK,
      4: mode === 'adv' ? genG4Adv : genG4SGK,
      5: mode === 'adv' ? genG5Adv : genG5SGK
    };
    const fn = gens[grade] || genG1SGK;
    const questions = [];
    const seen = new Set();
    let guard = 0;
    while (questions.length < count && guard < count * 8) {
      guard++;
      const qObj = fn();
      if (!seen.has(qObj.q)) {
        seen.add(qObj.q);
        questions.push(qObj);
      }
    }
    return questions;
  }

  function generateOneQuestion(grade, topic = 'all') {
    const g = Number(grade) || 2;
    if (topic === 'math-sgk') return generateMathSet(g, 'sgk', 1)[0];
    if (topic === 'math-adv') return generateMathSet(g, 'adv', 1)[0];
    if (topic === 'tv' && window.MultiSubjectRandom) {
      return window.MultiSubjectRandom.generateVietnameseQuestions(g, 1)[0];
    }
    if (topic === 'english' && window.MultiSubjectRandom) {
      return window.MultiSubjectRandom.generateEnglishQuestions(g, 1)[0];
    }
    // Mixed all subjects
    const r = Math.random();
    if (r < 0.35) return generateMathSet(g, 'adv', 1)[0];
    if (r < 0.65) return generateMathSet(g, 'sgk', 1)[0];
    if (r < 0.82 && window.MultiSubjectRandom) return window.MultiSubjectRandom.generateVietnameseQuestions(g, 1)[0];
    if (window.MultiSubjectRandom) return window.MultiSubjectRandom.generateEnglishQuestions(g, 1)[0];
    return generateMathSet(g, 'sgk', 1)[0];
  }

  return { generateMathSet, generateOneQuestion, shuffle };
})();

// =========================================================
// CHUYÊN ĐỀ TOÁN NÂNG CAO & BỒI DƯỠNG HSG CHO CẢ 5 LỚP (LỚP 1 – LỚP 5)
// Mỗi chuyên đề gồm: Hướng dẫn chi tiết + Quy tắc + Bảng tra nhanh + Ví dụ mẫu + Máy sinh đề vô hạn!
// =========================================================

(function () {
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

  function makeGuidedQ({ q, ansVal, unit = '', hint, steps, distractors = [] }) {
    const suffix = unit ? ' ' + unit : '';
    const set = new Set([ansVal]);
    distractors.forEach(d => {
      if (Number.isInteger(d) && d >= 0 && d !== ansVal && set.size < 4) set.add(d);
    });
    const offsets = [-10, -5, -3, -2, -1, 1, 2, 3, 5, 10, 4, -4, 6, 8];
    let guard = 0;
    while (set.size < 4 && guard < 60) {
      guard++;
      const cand = ansVal + pick(offsets);
      if (cand >= 0 && cand !== ansVal) set.add(cand);
    }
    while (set.size < 4) set.add(ansVal + set.size + 1);
    const nums = shuffle(Array.from(set));
    return {
      q,
      opts: nums.map(n => `${n}${suffix}`),
      ans: nums.indexOf(ansVal),
      answerNumber: ansVal,
      unit,
      hint,
      steps,
      explain: steps.join(' → ')
    };
  }

  // ==================== GENERATORS LỚP 1 ====================
  function genG1QueueShare() {
    const type = rand(1, 3);
    const name = pick(['Lan', 'Minh', 'An', 'Chi', 'Bình', 'Mai']);
    if (type === 1) {
      const front = rand(2, 8);
      const back = rand(2, 8);
      const ans = front + back + 1;
      return makeGuidedQ({
        q: `${name} đứng xếp hàng mua kem. Trước ${name} có ${front} bạn, sau ${name} có ${back} bạn. Hỏi hàng đó có tất cả bao nhiêu bạn?`,
        ansVal: ans,
        unit: 'bạn',
        hint: `Đừng quên cộng thêm chính bạn ${name} (1 bạn) ở giữa nhé!`,
        steps: [
          `Số bạn đứng trước ${name} là: ${front} bạn.`,
          `Số bạn đứng sau ${name} là: ${back} bạn.`,
          `Tính cả ${name}, hàng có tất cả: ${front} + 1 + ${back} = ${ans} (bạn).`,
          `Đáp số: ${ans} bạn`
        ],
        distractors: [front + back, ans + 1, ans - 2]
      });
    }
    if (type === 2) {
      const give = rand(2, 6);
      const small = rand(3, 10);
      const big = small + give * 2;
      const item = pick(['viên bi', 'cái kẹo', 'quả táo', 'bông hoa']);
      return makeGuidedQ({
        q: `An có ${big} ${item}, Bình có ${small} ${item}. Hỏi An cần cho Bình mấy ${item} để hai bạn có số ${item} bằng nhau?`,
        ansVal: give,
        unit: item,
        hint: `Tính xem An nhiều hơn Bình bao nhiêu ${item}, rồi chia đều phần hơn đó làm 2 nửa!`,
        steps: [
          `An có nhiều hơn Bình là: ${big} − ${small} = ${give * 2} (${item}).`,
          `Để hai bạn bằng nhau, An cho Bình một nửa số hơn đó: ${give} ${item} (vì ${give} + ${give} = ${give * 2}).`,
          `Kiểm tra lại: An còn ${big} − ${give} = ${big - give}, Bình có ${small} + ${give} = ${small + give} (bằng nhau!).`,
          `Đáp số: ${give} ${item}`
        ],
        distractors: [give * 2, give + 1, give - 1]
      });
    }
    // Xếp hàng vị trí từ đầu và từ cuối
    const posStart = rand(3, 8);
    const posEnd = rand(3, 8);
    const ans = posStart + posEnd - 1;
    return makeGuidedQ({
      q: `Trong hàng thể dục, ${name} đứng thứ ${posStart} từ đầu hàng và đứng thứ ${posEnd} từ cuối hàng. Hỏi hàng đó có mấy bạn?`,
      ansVal: ans,
      unit: 'bạn',
      hint: `${name} được đếm 2 lần nên nhớ trừ đi 1 nhé!`,
      steps: [
        `Tổng hai vị trí là: ${posStart} + ${posEnd} = ${posStart + posEnd}.`,
        `Vì ${name} bị tính trùng 2 lần nên số bạn thực tế là: ${posStart + posEnd} − 1 = ${ans} (bạn).`,
        `Đáp số: ${ans} bạn`
      ],
      distractors: [posStart + posEnd, posStart + posEnd + 1, ans - 1]
    });
  }

  function genG1PatternSymbol() {
    const type = rand(1, 3);
    if (type === 1) {
      const step = pick([2, 3, 5]);
      const inc = Math.random() < 0.65;
      const start = inc ? rand(1, 12) : rand(20, 35);
      const seq = [0, 1, 2, 3].map(k => (inc ? start + k * step : start - k * step));
      const ans = inc ? start + 4 * step : start - 4 * step;
      return makeGuidedQ({
        q: `Tìm số thích hợp điền vào dấu (?):  ${seq.join(', ')}, (?)`,
        ansVal: ans,
        hint: `Xem hai số đứng cạnh nhau ${inc ? 'tăng thêm' : 'giảm đi'} mấy đơn vị.`,
        steps: [
          `Quy luật của dãy số: mỗi số đứng sau ${inc ? 'lớn hơn' : 'bé hơn'} số đứng ngay trước nó ${step} đơn vị.`,
          `Số cần điền là: ${seq[3]} ${inc ? '+' : '−'} ${step} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [ans + 1, ans - 1, ans + step]
      });
    }
    if (type === 2) {
      const a = rand(3, 9);
      const b = rand(2, 9);
      return makeGuidedQ({
        q: `Biết 🍎 + 🍎 = ${a * 2} và 🍎 + 🍌 = ${a + b}. Hỏi 🍌 bằng mấy?`,
        ansVal: b,
        hint: `Tìm giá trị của 1 quả 🍎 trước (hai quả giống nhau cộng lại bằng ${a * 2}).`,
        steps: [
          `Vì 🍎 + 🍎 = ${a * 2} mà ${a} + ${a} = ${a * 2} nên 🍎 = ${a}.`,
          `Thay 🍎 = ${a} vào phép tính thứ hai: ${a} + 🍌 = ${a + b}.`,
          `Suy ra 🍌 = ${a + b} − ${a} = ${b}.`,
          `Đáp số: ${b}`
        ],
        distractors: [a, b + 1, b + 2]
      });
    }
    const perUnit = rand(2, 4);
    const count = rand(2, 4);
    const ans = perUnit * count;
    return makeGuidedQ({
      q: `Trên cân thăng bằng, 1 quả dứa nặng bằng ${perUnit} quả táo. Hỏi ${count} quả dứa như thế nặng bằng mấy quả táo?`,
      ansVal: ans,
      unit: 'quả táo',
      hint: `Cộng ${count} lần số táo của 1 quả dứa nhé!`,
      steps: [
        `1 quả dứa nặng bằng ${perUnit} quả táo.`,
        `${count} quả dứa nặng bằng: ${Array(count).fill(perUnit).join(' + ')} = ${ans} (quả táo).`,
        `Đáp số: ${ans} quả táo`
      ],
      distractors: [perUnit + count, ans + perUnit, ans - 1]
    });
  }

  // ==================== GENERATORS LỚP 2 ====================
  function genG2QuickCalcX() {
    const type = rand(1, 3);
    if (type === 1) {
      // Ghép cặp tròn chục: (a1 + a2 = round) + b
      const u1 = rand(1, 9);
      const u2 = 10 - u1;
      const t1 = rand(1, 3);
      const t2 = rand(1, 3);
      const a1 = t1 * 10 + u1;
      const a2 = t2 * 10 + u2;
      const b = rand(11, 29);
      const round = a1 + a2;
      const ans = round + b;
      return makeGuidedQ({
        q: `Tính nhanh: ${a1} + ${b} + ${a2} = ?`,
        ansVal: ans,
        hint: `Ghép hai số có chữ số hàng đơn vị cộng lại bằng 10 (${a1} và ${a2}) để thành số tròn chục trước!`,
        steps: [
          `Nhóm hai số cộng lại tròn chục: (${a1} + ${a2}) + ${b}.`,
          `Ta có: ${a1} + ${a2} = ${round}.`,
          `Kết quả là: ${round} + ${b} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [ans + 10, ans - 10, ans + 1]
      });
    }
    if (type === 2) {
      // Tìm x: x + a = b + c hoặc x - a = b + c
      const x = rand(12, 35);
      const a = rand(11, 24);
      const c = rand(8, 19);
      if (Math.random() < 0.5) {
        const rhsTotal = x + a;
        const b = rhsTotal - c;
        return makeGuidedQ({
          q: `Tìm x biết:  x + ${a} = ${b} + ${c}`,
          ansVal: x,
          hint: `Tính vế bên phải (${b} + ${c}) trước, rồi tìm số hạng chưa biết x!`,
          steps: [
            `Tính vế phải: ${b} + ${c} = ${rhsTotal}.`,
            `Ta có: x + ${a} = ${rhsTotal}.`,
            `Suy ra: x = ${rhsTotal} − ${a} = ${x}.`,
            `Đáp số: ${x}`
          ],
          distractors: [rhsTotal + a, x + 1, x - 2]
        });
      }
      const b = rand(12, 28);
      const rhsTotal = b + c;
      const ansX = rhsTotal + a;
      return makeGuidedQ({
        q: `Tìm x biết:  x − ${a} = ${b} + ${c}`,
        ansVal: ansX,
        hint: `Tính vế phải trước, sau đó nhớ công thức Số bị trừ = Hiệu + Số trừ!`,
        steps: [
          `Tính vế phải: ${b} + ${c} = ${rhsTotal}.`,
          `Ta có: x − ${a} = ${rhsTotal}.`,
          `Suy ra: x = ${rhsTotal} + ${a} = ${ansX}.`,
          `Đáp số: ${ansX}`
        ],
        distractors: [rhsTotal - a, ansX - 10, ansX + 2]
      });
    }
    // Tính nhanh a + b - c với a và c cùng tận cùng
    const u = rand(2, 9);
    const a = rand(4, 8) * 10 + u;
    const c = rand(1, 3) * 10 + u;
    const b = rand(12, 29);
    const ans = a - c + b;
    return makeGuidedQ({
      q: `Tính nhanh: ${a} + ${b} − ${c} = ?`,
      ansVal: ans,
      hint: `Lấy ${a} − ${c} trước vì hai số có cùng chữ số hàng đơn vị là ${u}!`,
      steps: [
        `Đổi thứ tự thuận tiện: (${a} − ${c}) + ${b}.`,
        `Ta có: ${a} − ${c} = ${a - c}.`,
        `Kết quả là: ${a - c} + ${b} = ${ans}.`,
        `Đáp số: ${ans}`
      ],
      distractors: [ans + 10, ans - 10, ans + 2]
    });
  }

  function genG2AgeTimeTree() {
    const type = rand(1, 3);
    if (type === 1) {
      const diff = rand(3, 9);
      const em = rand(5, 9);
      const anh = em + diff;
      const years = rand(4, 15);
      return makeGuidedQ({
        q: `Năm nay chị ${anh} tuổi, em ${em} tuổi. Hỏi ${years} năm nữa chị hơn em bao nhiêu tuổi?`,
        ansVal: diff,
        unit: 'tuổi',
        hint: `Mỗi năm cả hai chị em cùng tăng 1 tuổi nên hiệu số tuổi KHÔNG BAO GIỜ thay đổi!`,
        steps: [
          `Hiện nay chị hơn em số tuổi là: ${anh} − ${em} = ${diff} (tuổi).`,
          `Vì hiệu số tuổi của hai người không đổi theo thời gian nên ${years} năm nữa chị vẫn hơn em ${diff} tuổi.`,
          `Đáp số: ${diff} tuổi`
        ],
        distractors: [diff + years, anh + years, diff + 1]
      });
    }
    if (type === 2) {
      const dist = pick([2, 5]);
      const segs = rand(4, 9);
      const len = dist * segs;
      return makeGuidedQ({
        q: `Trên một đoạn đường dài ${len} m, người ta trồng cây cách đều nhau ${dist} m và trồng ở CẢ HAI ĐẦU ĐƯỜNG. Hỏi trồng được tất cả mấy cây?`,
        ansVal: segs + 1,
        unit: 'cây',
        hint: `Tìm số khoảng cách trước (${len} : ${dist}), vì trồng cả hai đầu nên cộng thêm 1 cây!`,
        steps: [
          `Số khoảng cách giữa các cây là: ${len} : ${dist} = ${segs} (khoảng).`,
          `Vì trồng cây ở cả hai đầu đường nên số cây là: ${segs} + 1 = ${segs + 1} (cây).`,
          `Đáp số: ${segs + 1} cây`
        ],
        distractors: [segs, segs - 1, segs + 2]
      });
    }
    // Cưa khúc gỗ thành n đoạn
    const pieces = rand(4, 8);
    const mins = rand(2, 6);
    const cuts = pieces - 1;
    const ans = cuts * mins;
    return makeGuidedQ({
      q: `Bác thợ mộc cưa một khúc gỗ thành ${pieces} đoạn bằng nhau. Mỗi lần cưa mất ${mins} phút. Hỏi cưa xong khúc gỗ mất bao nhiêu phút?`,
      ansVal: ans,
      unit: 'phút',
      hint: `Để chia thành ${pieces} đoạn chỉ cần ${pieces} − 1 nhát cưa thôi nhé!`,
      steps: [
        `Để cưa khúc gỗ thành ${pieces} đoạn cần số lần cưa là: ${pieces} − 1 = ${cuts} (lần).`,
        `Thời gian cưa xong khúc gỗ là: ${cuts} × ${mins} = ${ans} (phút).`,
        `Đáp số: ${ans} phút`
      ],
      distractors: [pieces * mins, ans + mins, ans - mins]
    });
  }

  // ==================== GENERATORS LỚP 3 ====================
  function genG3ReverseUnit() {
    const type = rand(1, 3);
    if (type === 1) {
      const x = rand(6, 18);
      const m = rand(3, 7);
      const add = rand(7, 25);
      const res = x * m + add;
      return makeGuidedQ({
        q: `Tìm một số biết rằng lấy số đó nhân với ${m} rồi cộng thêm ${add} thì được kết quả là ${res}.`,
        ansVal: x,
        hint: `Tính ngược từ cuối lên: cộng thì đổi thành trừ, nhân thì đổi thành chia!`,
        steps: [
          `Trước khi cộng thêm ${add}, số đó là: ${res} − ${add} = ${res - add}.`,
          `Số cần tìm là: ${res - add} : ${m} = ${x}.`,
          `Đáp số: ${x}`
        ],
        distractors: [x + 1, x + 2, res - add]
      });
    }
    if (type === 2) {
      const perBox = rand(5, 9);
      const n1 = rand(4, 7);
      const n2 = rand(6, 9);
      const total1 = perBox * n1;
      const ans = perBox * n2;
      return makeGuidedQ({
        q: `Có ${total1} quyển vở xếp đều vào ${n1} chồng. Hỏi ${n2} chồng như thế có tất cả bao nhiêu quyển vở?`,
        ansVal: ans,
        unit: 'quyển',
        hint: `Bước 1 (Rút về đơn vị): Tìm số vở trong 1 chồng. Bước 2: Nhân với ${n2} chồng.`,
        steps: [
          `Số quyển vở trong 1 chồng là: ${total1} : ${n1} = ${perBox} (quyển).`,
          `Số quyển vở trong ${n2} chồng là: ${perBox} × ${n2} = ${ans} (quyển).`,
          `Đáp số: ${ans} quyển`
        ],
        distractors: [ans + perBox, ans - perBox, total1 + n2]
      });
    }
    const x = rand(5, 14);
    const m = rand(3, 6);
    const sub = rand(5, 18);
    const res = x * m - sub;
    return makeGuidedQ({
      q: `Một số nhân với ${m} rồi trừ đi ${sub} thì được ${res}. Tìm số đó.`,
      ansVal: x,
      hint: `Tính ngược: lấy ${res} cộng lại ${sub}, sau đó chia cho ${m}!`,
      steps: [
        `Trước khi trừ đi ${sub}, kết quả là: ${res} + ${sub} = ${res + sub}.`,
        `Số cần tìm là: ${res + sub} : ${m} = ${x}.`,
        `Đáp số: ${x}`
      ],
      distractors: [x + 1, x - 1, res + sub]
    });
  }

  function genG3GeometryAdv() {
    const type = rand(1, 3);
    if (type === 1) {
      const rong = rand(4, 9);
      const dai = rong + rand(3, 8);
      const chuVi = (dai + rong) * 2;
      const dienTich = dai * rong;
      return makeGuidedQ({
        q: `Một hình chữ nhật có chu vi là ${chuVi} cm và chiều rộng là ${rong} cm. Tính diện tích của hình chữ nhật đó.`,
        ansVal: dienTich,
        unit: 'cm²',
        hint: `Bước 1: Tìm nửa chu vi (Chu vi : 2). Bước 2: Chiều dài = Nửa chu vi − Chiều rộng. Bước 3: Diện tích = Dài × Rộng.`,
        steps: [
          `Nửa chu vi hình chữ nhật là: ${chuVi} : 2 = ${dai + rong} (cm).`,
          `Chiều dài hình chữ nhật là: ${dai + rong} − ${rong} = ${dai} (cm).`,
          `Diện tích hình chữ nhật là: ${dai} × ${rong} = ${dienTich} (cm²).`,
          `Đáp số: ${dienTich} cm²`
        ],
        distractors: [chuVi * rong, (chuVi - rong) * rong, dienTich + rong]
      });
    }
    if (type === 2) {
      const side = rand(4, 9);
      const k = pick([2, 3]);
      const dai = side * k;
      const cv = (dai + side) * 2;
      return makeGuidedQ({
        q: `Ghép ${k} hình vuông giống hệt nhau có cạnh ${side} cm sát nhau thành một hình chữ nhật. Tính chu vi của hình chữ nhật mới tạo thành.`,
        ansVal: cv,
        unit: 'cm',
        hint: `Chiều dài hình chữ nhật mới bằng ${k} lần cạnh hình vuông, còn chiều rộng vẫn bằng ${side} cm!`,
        steps: [
          `Chiều dài hình chữ nhật mới là: ${side} × ${k} = ${dai} (cm).`,
          `Chiều rộng hình chữ nhật mới vẫn là: ${side} cm.`,
          `Chu vi hình chữ nhật mới là: (${dai} + ${side}) × 2 = ${cv} (cm).`,
          `Đáp số: ${cv} cm`
        ],
        distractors: [side * 4 * k, dai * side, cv + side * 2]
      });
    }
    const side = rand(5, 11);
    const inc = rand(2, 5);
    const addedArea = side * inc;
    return makeGuidedQ({
      q: `Một hình vuông có cạnh dài ${side} cm. Nếu kéo dài một cặp cạnh đối diện thêm ${inc} cm để thành hình chữ nhật thì diện tích tăng thêm bao nhiêu cm²?`,
      ansVal: addedArea,
      unit: 'cm²',
      hint: `Phần diện tích tăng thêm chính là một hình chữ nhật nhỏ có chiều dài ${side} cm và chiều rộng ${inc} cm!`,
      steps: [
        `Phần mở rộng thêm có dạng hình chữ nhật chiều dài ${side} cm và chiều rộng ${inc} cm.`,
        `Diện tích tăng thêm là: ${side} × ${inc} = ${addedArea} (cm²).`,
        `Đáp số: ${addedArea} cm²`
      ],
      distractors: [inc * inc, side * side + addedArea, (side + inc) * 2]
    });
  }

  // ==================== GENERATORS LỚP 4 ====================
  function genG4SumDiffRatio() {
    const type = rand(1, 3);
    if (type === 1) {
      // Tổng - Hiệu ẩn qua Nửa chu vi HCN
      const rong = rand(8, 18);
      const diff = rand(4, 14);
      const dai = rong + diff;
      const cv = (dai + rong) * 2;
      return makeGuidedQ({
        q: `Một mảnh vườn hình chữ nhật có chu vi là ${cv} m, chiều dài hơn chiều rộng ${diff} m. Tính chiều dài của mảnh vườn đó.`,
        ansVal: dai,
        unit: 'm',
        hint: `Tìm Tổng ẩn trước: Nửa chu vi = Chu vi : 2. Sau đó áp dụng Số lớn = (Tổng + Hiệu) : 2!`,
        steps: [
          `Nửa chu vi (tổng chiều dài và chiều rộng) là: ${cv} : 2 = ${dai + rong} (m).`,
          `Chiều dài mảnh vườn là: (${dai + rong} + ${diff}) : 2 = ${dai} (m).`,
          `Đáp số: ${dai} m`
        ],
        distractors: [rong, (cv + diff) / 2, dai + 2]
      });
    }
    if (type === 2) {
      // Tổng - Tỉ
      const p1 = rand(2, 4);
      const p2 = rand(p1 + 1, 6);
      const unitVal = rand(5, 14);
      const sum = (p1 + p2) * unitVal;
      const big = p2 * unitVal;
      return makeGuidedQ({
        q: `Tổng hai số là ${sum}, tỉ số của hai số là ${p1}/${p2}. Tìm số lớn.`,
        ansVal: big,
        hint: `Tổng số phần bằng nhau = ${p1} + ${p2}. Tìm giá trị 1 phần rồi nhân với ${p2}!`,
        steps: [
          `Tổng số phần bằng nhau là: ${p1} + ${p2} = ${p1 + p2} (phần).`,
          `Giá trị của 1 phần là: ${sum} : ${p1 + p2} = ${unitVal}.`,
          `Số lớn là: ${unitVal} × ${p2} = ${big}.`,
          `Đáp số: ${big}`
        ],
        distractors: [p1 * unitVal, unitVal, big + unitVal]
      });
    }
    // Hiệu - Tỉ
    const p1 = rand(2, 4);
    const p2 = p1 + rand(2, 3);
    const unitVal = rand(5, 13);
    const diff = (p2 - p1) * unitVal;
    const small = p1 * unitVal;
    return makeGuidedQ({
      q: `Hiệu của hai số là ${diff}, tỉ số của hai số là ${p1}/${p2}. Tìm số bé.`,
      ansVal: small,
      hint: `Hiệu số phần bằng nhau = ${p2} − ${p1}. Lấy Hiệu chia hiệu số phần rồi nhân với ${p1}!`,
      steps: [
        `Hiệu số phần bằng nhau là: ${p2} − ${p1} = ${p2 - p1} (phần).`,
        `Giá trị của 1 phần là: ${diff} : ${p2 - p1} = ${unitVal}.`,
        `Số bé là: ${unitVal} × ${p1} = ${small}.`,
        `Đáp số: ${small}`
      ],
      distractors: [p2 * unitVal, unitVal, small + unitVal]
    });
  }

  function genG4GaussAvg() {
    const type = rand(1, 3);
    if (type === 1) {
      // Tổng dãy số cách đều 1..N hoặc 2..2N
      const n = pick([10, 12, 16, 20, 24, 30]);
      const sum = ((1 + n) * n) / 2;
      return makeGuidedQ({
        q: `Tính nhanh tổng dãy số cách đều:  1 + 2 + 3 + ... + ${n} = ?`,
        ansVal: sum,
        hint: `Công thức Gauss: Tổng = (Số đầu + Số cuối) × Số số hạng : 2.`,
        steps: [
          `Số số hạng của dãy là: (${n} − 1) : 1 + 1 = ${n} (số).`,
          `Tổng dãy số là: (1 + ${n}) × ${n} : 2 = ${sum}.`,
          `Đáp số: ${sum}`
        ],
        distractors: [sum + n, sum - n, (1 + n) * n]
      });
    }
    if (type === 2) {
      // Số số hạng của dãy cách đều
      const step = pick([2, 3, 4]);
      const start = rand(1, 5);
      const count = rand(12, 25);
      const end = start + (count - 1) * step;
      return makeGuidedQ({
        q: `Dãy số cách đều ${start}, ${start + step}, ${start + step * 2}, ..., ${end} có tất cả bao nhiêu số hạng?`,
        ansVal: count,
        unit: 'số hạng',
        hint: `Công thức: Số số hạng = (Số cuối − Số đầu) : Khoảng cách + 1.`,
        steps: [
          `Khoảng cách giữa hai số liên tiếp là: ${start + step} − ${start} = ${step}.`,
          `Số số hạng là: (${end} − ${start}) : ${step} + 1 = ${count} (số hạng).`,
          `Đáp số: ${count} số hạng`
        ],
        distractors: [count - 1, count + 1, count + 2]
      });
    }
    // Trung bình cộng tìm số thứ 3
    const avg = rand(18, 35);
    const total = avg * 3;
    const a = rand(10, avg - 2);
    const b = rand(avg + 1, avg + 10);
    const c = total - a - b;
    return makeGuidedQ({
      q: `Trung bình cộng của 3 số là ${avg}. Biết hai số đầu lần lượt là ${a} và ${b}. Tìm số thứ ba.`,
      ansVal: c,
      hint: `Tổng của 3 số = Trung bình cộng × 3. Lấy tổng đó trừ đi hai số đã biết!`,
      steps: [
        `Tổng của 3 số là: ${avg} × 3 = ${total}.`,
        `Tổng hai số đầu là: ${a} + ${b} = ${a + b}.`,
        `Số thứ ba là: ${total} − ${a + b} = ${c}.`,
        `Đáp số: ${c}`
      ],
      distractors: [c + 2, c - 2, avg]
    });
  }

  // ==================== GENERATORS LỚP 5 ====================
  function genG5MotionChicken() {
    const type = rand(1, 3);
    if (type === 1) {
      // Ngược chiều gặp nhau hoặc Cùng chiều đuổi kịp
      if (Math.random() < 0.5) {
        const v1 = rand(35, 52);
        const v2 = rand(40, 58);
        const t = rand(2, 5);
        const s = (v1 + v2) * t;
        return makeGuidedQ({
          q: `Hai ô tô xuất phát cùng lúc từ A và B cách nhau ${s} km, đi ngược chiều nhau với vận tốc ${v1} km/giờ và ${v2} km/giờ. Hỏi sau mấy giờ hai xe gặp nhau?`,
          ansVal: t,
          unit: 'giờ',
          hint: `Đi ngược chiều: Thời gian gặp nhau = Quãng đường : Tổng hai vận tốc.`,
          steps: [
            `Tổng vận tốc của hai xe là: ${v1} + ${v2} = ${v1 + v2} (km/giờ).`,
            `Thời gian để hai xe gặp nhau là: ${s} : ${v1 + v2} = ${t} (giờ).`,
            `Đáp số: ${t} giờ`
          ],
          distractors: [t + 1, t + 2, Math.max(1, t - 1)]
        });
      }
      const vSlow = rand(28, 42);
      const diffV = pick([10, 12, 15, 20]);
      const vFast = vSlow + diffV;
      const t = rand(2, 5);
      const s = diffV * t;
      return makeGuidedQ({
        q: `Xe máy đi từ B với vận tốc ${vSlow} km/giờ, cùng lúc đó ô tô đi từ A đuổi theo với vận tốc ${vFast} km/giờ (A cách B ${s} km). Hỏi sau mấy giờ ô tô đuổi kịp xe máy?`,
        ansVal: t,
        unit: 'giờ',
        hint: `Đi cùng chiều đuổi kịp: Thời gian = Khoảng cách ban đầu : Hiệu hai vận tốc.`,
        steps: [
          `Hiệu vận tốc của hai xe là: ${vFast} − ${vSlow} = ${diffV} (km/giờ).`,
          `Thời gian để ô tô đuổi kịp xe máy là: ${s} : ${diffV} = ${t} (giờ).`,
          `Đáp số: ${t} giờ`
        ],
        distractors: [t + 1, t + 2, Math.max(1, t - 1)]
      });
    }
    if (type === 2) {
      // Giả thiết tạm Gà - Chó
      const cho = rand(6, 18);
      const ga = rand(8, 22);
      const totalCon = cho + ga;
      const totalChan = cho * 4 + ga * 2;
      const askCho = Math.random() < 0.6;
      return makeGuidedQ({
        q: `Vừa gà vừa chó bó lại cho tròn, có tất cả ${totalCon} con và ${totalChan} chân. Hỏi có bao nhiêu con ${askCho ? 'chó' : 'gà'}?`,
        ansVal: askCho ? cho : ga,
        unit: 'con',
        hint: `Giả sử cả ${totalCon} con đều là gà (2 chân) → tính số chân bị hụt rồi chia cho (4 − 2) để ra số chó!`,
        steps: [
          `Giả sử cả ${totalCon} con đều là gà thì tổng số chân là: ${totalCon} × 2 = ${totalCon * 2} (chân).`,
          `Số chân bị hụt đi so với thực tế là: ${totalChan} − ${totalCon * 2} = ${totalChan - totalCon * 2} (chân).`,
          `Số con chó là: ${totalChan - totalCon * 2} : (4 − 2) = ${cho} (con).`,
          ...(askCho ? [] : [`Số con gà là: ${totalCon} − ${cho} = ${ga} (con).`]),
          `Đáp số: ${askCho ? cho : ga} con`
        ],
        distractors: [askCho ? ga : cho, (askCho ? cho : ga) + 2, Math.max(1, (askCho ? cho : ga) - 2)]
      });
    }
    // Dòng nước
    const vWater = rand(2, 6);
    const vBoat = rand(14, 26);
    const vDown = vBoat + vWater;
    const vUp = vBoat - vWater;
    return makeGuidedQ({
      q: `Một ca nô đi xuôi dòng có vận tốc ${vDown} km/giờ, đi ngược dòng có vận tốc ${vUp} km/giờ. Tính vận tốc của dòng nước.`,
      ansVal: vWater,
      unit: 'km/giờ',
      hint: `Công thức dòng nước: Vận tốc dòng nước = (Vận tốc xuôi dòng − Vận tốc ngược dòng) : 2.`,
      steps: [
        `Hiệu giữa vận tốc xuôi dòng và ngược dòng là: ${vDown} − ${vUp} = ${vDown - vUp} (km/giờ).`,
        `Vận tốc dòng nước là: ${vDown - vUp} : 2 = ${vWater} (km/giờ).`,
        `Đáp số: ${vWater} km/giờ`
      ],
      distractors: [vWater * 2, vBoat, vWater + 1]
    });
  }

  function genG5PercentGeo() {
    const type = rand(1, 3);
    if (type === 1) {
      const pct = pick([10, 20, 30, 50]);
      const inc = ((100 + pct) * (100 + pct)) / 100 - 100;
      return makeGuidedQ({
        q: `Nếu tăng cạnh của một hình vuông thêm ${pct}% thì diện tích hình vuông đó tăng thêm bao nhiêu phần trăm?`,
        ansVal: inc,
        unit: '%',
        hint: `Coi cạnh ban đầu là 100% → cạnh mới là ${100 + pct}%. Tính diện tích mới theo % rồi trừ 100%!`,
        steps: [
          `Coi cạnh ban đầu là 100% thì cạnh mới là: 100% + ${pct}% = ${100 + pct}%.`,
          `Diện tích mới so với diện tích cũ là: ${100 + pct}% × ${100 + pct}% = ${100 + inc}%.`,
          `Diện tích tăng thêm là: ${100 + inc}% − 100% = ${inc}%.`,
          `Đáp số: ${inc}%`
        ],
        distractors: [pct * 2, pct, inc + 10]
      });
    }
    if (type === 2) {
      const price = rand(2, 9) * 50;
      const disc = pick([10, 20, 30, 40]);
      const finalPrice = (price * (100 - disc)) / 100;
      return makeGuidedQ({
        q: `Một chiếc ba lô giá gốc ${price} nghìn đồng, nhân dịp khai giảng được giảm giá ${disc}%. Hỏi giá bán sau khi giảm là bao nhiêu nghìn đồng?`,
        ansVal: finalPrice,
        unit: 'nghìn đồng',
        hint: `Giảm ${disc}% nghĩa là giá mới còn lại (100% − ${disc}%) = ${100 - disc}% giá gốc.`,
        steps: [
          `Số tiền được giảm là: ${price} × ${disc} : 100 = ${(price * disc) / 100} (nghìn đồng).`,
          `Giá bán sau khi giảm là: ${price} − ${(price * disc) / 100} = ${finalPrice} (nghìn đồng).`,
          `Đáp số: ${finalPrice} nghìn đồng`
        ],
        distractors: [(price * disc) / 100, price - disc, finalPrice + 10]
      });
    }
    // Tam giác chung chiều cao
    const ratio = pick([2, 3, 4]);
    const sSmall = rand(10, 28);
    const sTotal = sSmall * ratio;
    return makeGuidedQ({
      q: `Cho tam giác ABC. Trên cạnh đáy BC lấy điểm M sao cho đáy BC gấp ${ratio} lần đoạn BM. Biết diện tích tam giác ABM là ${sSmall} cm². Tính diện tích tam giác ABC.`,
      ansVal: sTotal,
      unit: 'cm²',
      hint: `Hai tam giác ABC và ABM có chung chiều cao hạ từ đỉnh A, nên tỉ số diện tích bằng tỉ số hai đáy!`,
      steps: [
        `Hai tam giác ABC và ABM có chung đường cao hạ từ đỉnh A.`,
        `Vì đáy BC gấp ${ratio} lần đáy BM nên diện tích tam giác ABC gấp ${ratio} lần diện tích tam giác ABM.`,
        `Diện tích tam giác ABC là: ${sSmall} × ${ratio} = ${sTotal} (cm²).`,
        `Đáp số: ${sTotal} cm²`
      ],
      distractors: [sSmall + ratio, sSmall * (ratio + 1), sTotal - sSmall]
    });
  }

  // Register all 10 new infinite generators into SpecialMathGenerators
  window.SpecialMathGenerators = window.SpecialMathGenerators || {};
  Object.assign(window.SpecialMathGenerators, {
    'g1-xep-hang-them-bot': genG1QueueShare,
    'g1-quy-luat-bieu-tuong': genG1PatternSymbol,
    'g2-tinh-nhanh-tim-x': genG2QuickCalcX,
    'g2-tuoi-thoi-gian-trong-cay': genG2AgeTimeTree,
    'g3-tinh-nguoc-rut-ve-don-vi': genG3ReverseUnit,
    'g3-hinh-hoc-chu-vi-dien-tich': genG3GeometryAdv,
    'g4-tong-hieu-tong-ti-an': genG4SumDiffRatio,
    'g4-day-so-gauss-tbc': genG4GaussAvg,
    'g5-chuyen-dong-gia-thiet-tam': genG5MotionChicken,
    'g5-ti-so-phan-tram-hinh-hoc': genG5PercentGeo
  });

  // Helper to pre-build clean initial question bank for each lesson
  function sampleFresh(fn, n = 8) {
    const out = [];
    const seen = new Set();
    let guard = 0;
    while (out.length < n && guard < n * 12) {
      guard++;
      const q = fn();
      if (!seen.has(q.q)) {
        seen.add(q.q);
        out.push(q);
      }
    }
    return out;
  }

  // ==================== 10 CHUYÊN ĐỀ NÂNG CAO ĐỦ 5 LỚP ====================
  const NEW_LESSONS_BY_GRADE = {
    1: [
      {
        id: 'adv-g1-xep-hang-them-bot',
        grade: 1,
        subject: 'nangcao',
        subjectName: 'Toán Tư Duy',
        topicGroup: 'special-math',
        generatorKey: 'g1-xep-hang-them-bot',
        source: 'Chuyên đề HSG • Lớp 1',
        isAdvanced: true,
        title: 'Dạng 2: Xếp hàng Thông minh & Cho – Nhận bằng nhau',
        desc: 'Hướng dẫn chi tiết cách tính tổng số bạn khi xếp hàng (không quên đếm chính mình!) và bài toán chia đều để hai bạn bằng nhau.',
        stars: 24,
        theory: [
          'Nếu trước em có A bạn và sau em có B bạn thì cả hàng có: A + 1 + B bạn.',
          'Nếu em đứng thứ A từ đầu và thứ B từ cuối thì cả hàng có: A + B − 1 bạn (vì em bị đếm 2 lần).',
          'Muốn hai bạn có số kẹo bằng nhau: tìm phần bạn nhiều hơn, rồi chia đôi phần hơn đó để cho bạn kia.'
        ],
        tip: '💡 Hãy vẽ nhanh các chấm tròn ●●● ⭐ ●●●● ra nháp, bé sẽ nhìn thấy ngay đáp án đúng!',
        guide: {
          summary: 'Đây là hai dạng bài tư duy kinh điển nhất trong các kỳ thi Toán Lớp 1 (Violympic, TIMO, Trạng Nguyên).',
          rules: [
            { badge: 'Xếp hàng kiểu 1', title: 'Trước A bạn • Sau B bạn', body: 'Tổng số bạn = A + 1 + B (phải cộng thêm 1 là chính bạn đứng ở giữa!).' },
            { badge: 'Xếp hàng kiểu 2', title: 'Đứng thứ A từ đầu • Thứ B từ cuối', body: 'Tổng số bạn = A + B − 1 (trừ 1 vì bạn đó được đếm 2 lần).' },
            { badge: 'Cho – Nhận', title: 'Cho nhau để bằng nhau', body: 'Tính số nhiều hơn = Lớn − Bé. Bạn nhiều hơn cho đi ĐÚNG MỘT NỬA số nhiều hơn đó!' }
          ],
          examples: [
            {
              label: 'Ví dụ 1 (Xếp hàng)',
              problem: 'Lan xếp hàng mua kem. Trước Lan có 4 bạn, sau Lan có 5 bạn. Hỏi hàng đó có tất cả mấy bạn?',
              steps: ['Trước Lan có 4 bạn, sau Lan có 5 bạn.', 'Tính cả Lan ở giữa, số bạn là: 4 + 1 + 5 = 10 (bạn).'],
              answer: '10 bạn'
            },
            {
              label: 'Ví dụ 2 (Cho – Nhận)',
              problem: 'An có 10 viên bi, Bình có 4 viên bi. Hỏi An cần cho Bình mấy viên bi để hai bạn có số bi bằng nhau?',
              steps: ['An nhiều hơn Bình là: 10 − 4 = 6 (viên bi).', 'Một nửa của 6 là 3 (vì 3 + 3 = 6), nên An cho Bình 3 viên bi (lúc đó cả hai đều có 7 viên).'],
              answer: '3 viên bi'
            }
          ]
        },
        questions: sampleFresh(genG1QueueShare, 8)
      },
      {
        id: 'adv-g1-quy-luat-bieu-tuong',
        grade: 1,
        subject: 'nangcao',
        subjectName: 'Toán Tư Duy',
        topicGroup: 'special-math',
        generatorKey: 'g1-quy-luat-bieu-tuong',
        source: 'Chuyên đề HSG • Lớp 1',
        isAdvanced: true,
        title: 'Dạng 3: Dãy số Quy luật, Cân thăng bằng & Biểu tượng',
        desc: 'Tìm số còn thiếu theo quy luật tăng/giảm đều, giải toán bằng hình ảnh trái cây và suy luận cân thăng bằng.',
        stars: 24,
        theory: [
          'Tìm quy luật dãy số: So sánh hai số đứng liền nhau xem tăng thêm hay giảm đi bao nhiêu đơn vị.',
          'Toán biểu tượng: Bắt đầu từ dòng có 2 hình GIỐNG NHAU để tìm giá trị 1 hình trước.',
          'Cân thăng bằng: Thay 1 vật nặng bằng nhiều vật nhẹ rồi cộng gộp lại.'
        ],
        tip: '💡 Thấy 🍎 + 🍎 = 12 thì nhẩm ngay: hai số nào giống nhau cộng lại bằng 12? Đó là 6!',
        guide: {
          summary: 'Rèn trí thông minh quan sát quy luật và tư duy đại số sơ cấp cho học sinh Lớp 1.',
          rules: [
            { badge: 'Dãy số', title: 'Tìm khoảng cách đều', body: 'Kiểm tra hiệu hai số liên tiếp (VD: +2, +3, +5 hoặc −2) rồi áp dụng cho dấu (?).' },
            { badge: 'Biểu tượng', title: 'Giải dòng giống nhau trước', body: 'Tìm giá trị biểu tượng lặp đôi trước, sau đó thay số vào dòng còn lại.' }
          ],
          examples: [
            {
              label: 'Ví dụ mẫu',
              problem: 'Biết 🍎 + 🍎 = 10 và 🍎 + 🍌 = 9. Hỏi 🍌 bằng mấy?',
              steps: ['Vì 5 + 5 = 10 nên 🍎 = 5.', 'Thay vào: 5 + 🍌 = 9 → 🍌 = 9 − 5 = 4.'],
              answer: '4'
            }
          ]
        },
        questions: sampleFresh(genG1PatternSymbol, 8)
      }
    ],

    2: [
      {
        id: 'adv-g2-tinh-nhanh-tim-x',
        grade: 2,
        subject: 'nangcao',
        subjectName: 'Toán Tư Duy',
        topicGroup: 'special-math',
        generatorKey: 'g2-tinh-nhanh-tim-x',
        source: 'Chuyên đề HSG • Dạng 5',
        isAdvanced: true,
        title: 'Dạng 5: Tính nhanh Ghép cặp Tròn chục & Tìm x hai vế',
        desc: 'Thành thạo kỹ thuật ghép cặp số tận cùng bằng 10 để tính nhẩm siêu tốc và giải thành thạo các bài toán Tìm x nhiều bước.',
        stars: 28,
        theory: [
          'Các cặp chữ số tận cùng cộng lại bằng 10: (1–9), (2–8), (3–7), (4–6), (5–5).',
          'Khi có cả phép cộng và trừ, ta có thể ghép hai số có cùng hàng đơn vị để trừ ra số tròn chục.',
          'Tìm x hai vế (VD: x + 15 = 24 + 16): LUÔN tính gọn vế bên phải trước, rồi mới tìm x!'
        ],
        tip: '💡 Bí quyết vàng: Tính vế không chứa x trước → bài khó biến thành bài Tìm x cơ bản ngay lập tức!',
        guide: {
          summary: 'Kỹ thuật tính thuận tiện và Tìm x hai vế xuất hiện trong hầu hết các đề kiểm tra cuối kỳ và đề thi HSG Lớp 2.',
          rules: [
            { badge: 'Tính nhanh phép cộng', title: 'Ghép cặp tròn chục', body: 'Ví dụ: 14 + 27 + 16 = (14 + 16) + 27 = 30 + 27 = 57.' },
            { badge: 'Tính nhanh cộng – trừ', title: 'Trừ hai số cùng đơn vị', body: 'Ví dụ: 58 + 17 − 28 = (58 − 28) + 17 = 30 + 17 = 47.' },
            { badge: 'Tìm x hai vế', title: 'Bước 1: Rút gọn vế phải', body: 'Tính kết quả vế phải trước, sau đó dùng quy tắc tìm Số hạng / Số bị trừ / Số trừ.' }
          ],
          cheatSheet: {
            title: '⚡ 5 cặp số tận cùng tạo tròn chục',
            headers: ['Cặp tận cùng', 'Ví dụ ghép cặp', 'Kết quả tròn chục'],
            rows: [
              ['1 và 9', '21 + 19', '40'],
              ['2 và 8', '32 + 18', '50'],
              ['3 và 7', '13 + 27', '40'],
              ['4 và 6', '24 + 36', '60'],
              ['5 và 5', '15 + 25', '40']
            ]
          },
          examples: [
            {
              label: 'Ví dụ 1 (Ghép cặp tròn chục)',
              problem: 'Tính nhanh: 17 + 29 + 23 = ?',
              steps: ['Nhóm 17 với 23 vì 7 + 3 = 10: (17 + 23) + 29.', 'Ta có: 17 + 23 = 40.', 'Kết quả: 40 + 29 = 69.'],
              answer: '69'
            },
            {
              label: 'Ví dụ 2 (Tìm x hai vế)',
              problem: 'Tìm x biết: x − 14 = 18 + 12',
              steps: ['Tính vế phải trước: 18 + 12 = 30.', 'Ta có: x − 14 = 30.', 'Muốn tìm số bị trừ x: x = 30 + 14 = 44.'],
              answer: '44'
            }
          ]
        },
        questions: sampleFresh(genG2QuickCalcX, 8)
      },
      {
        id: 'adv-g2-tuoi-thoi-gian-trong-cay',
        grade: 2,
        subject: 'nangcao',
        subjectName: 'Toán Tư Duy',
        topicGroup: 'special-math',
        generatorKey: 'g2-tuoi-thoi-gian-trong-cay',
        source: 'Chuyên đề HSG • Dạng 6',
        isAdvanced: true,
        title: 'Dạng 6: Bài toán Tuổi, Trồng cây Hai đầu & Cưa gỗ',
        desc: 'Nắm trọn 3 công thức kinh điển: Hiệu số tuổi không đổi, Số cây = Số khoảng + 1, và Số nhát cưa = Số đoạn − 1.',
        stars: 28,
        theory: [
          'Hiệu số tuổi của hai người không bao giờ thay đổi theo thời gian.',
          'Trồng cây ở CẢ HAI ĐẦU ĐƯỜNG: Số cây = Số khoảng cách + 1.',
          'Cưa một khúc gỗ thành N đoạn: Số nhát cưa = N − 1.'
        ],
        tip: '💡 Giơ bàn tay lên xem: 5 ngón tay có 4 khoảng trống ở giữa → Số ngón (cây) luôn nhiều hơn số khoảng trống 1!',
        guide: {
          summary: 'Chỉ cần nhớ đúng công thức cộng 1 (trồng cây) và trừ 1 (cưa gỗ), bé sẽ không bao giờ bị đánh lừa trong bài thi!',
          rules: [
            { badge: 'Bài toán Tuổi', title: 'Hiệu số tuổi KHÔNG ĐỔI', body: 'Mỗi năm cả hai người cùng tăng 1 tuổi nên 5 năm hay 20 năm nữa hiệu số tuổi vẫn giữ nguyên.' },
            { badge: 'Trồng cây 2 đầu', title: 'Số cây = Số khoảng + 1', body: 'Số khoảng = Độ dài đường : Khoảng cách giữa 2 cây.' },
            { badge: 'Cưa khúc gỗ', title: 'Số lần cưa = Số đoạn − 1', body: 'Cưa làm 4 đoạn chỉ cần 3 nhát cưa! Thời gian = Số lần cưa × Thời gian 1 lần.' }
          ],
          examples: [
            {
              label: 'Ví dụ 1 (Trồng cây hai đầu đường)',
              problem: 'Đoạn đường dài 25 m trồng cây cách đều 5 m ở cả hai đầu đường. Hỏi có mấy cây?',
              steps: ['Số khoảng cách là: 25 : 5 = 5 (khoảng).', 'Vì trồng cả hai đầu nên số cây là: 5 + 1 = 6 (cây).'],
              answer: '6 cây'
            },
            {
              label: 'Ví dụ 2 (Cưa gỗ)',
              problem: 'Cưa một khúc gỗ thành 5 đoạn bằng nhau, mỗi lần cưa mất 4 phút. Hỏi cưa xong mất bao lâu?',
              steps: ['Để có 5 đoạn cần số nhát cưa là: 5 − 1 = 4 (nhát).', 'Tổng thời gian cưa là: 4 × 4 = 16 (phút).'],
              answer: '16 phút'
            }
          ]
        },
        questions: sampleFresh(genG2AgeTimeTree, 8)
      }
    ],

    3: [
      {
        id: 'adv-g3-tinh-nguoc-rut-ve-don-vi',
        grade: 3,
        subject: 'nangcao',
        subjectName: 'Toán Tư Duy',
        topicGroup: 'special-math',
        generatorKey: 'g3-tinh-nguoc-rut-ve-don-vi',
        source: 'Chuyên đề HSG • Lớp 3',
        isAdvanced: true,
        title: 'Dạng 2: Tính ngược từ cuối & Bài toán Rút về đơn vị',
        desc: 'Phương pháp sơ đồ ngược đảo dấu (+ ↔ −, × ↔ :) và giải nhanh dạng toán rút về đơn vị 2 bước.',
        stars: 30,
        theory: [
          'Tính ngược từ cuối: Đi ngược từ kết quả cuối về số ban đầu, đồng thời đảo phép tính (+ thành −, − thành +, × thành :, : thành ×).',
          'Rút về đơn vị: Bước 1 tìm giá trị của 1 phần (phép chia); Bước 2 tìm giá trị của nhiều phần (phép nhân).'
        ],
        tip: '💡 Vẽ mũi tên xuôi (× m → + a → Kết quả), rồi lật mũi tên ngược lại (− a → : m → Số cần tìm)!',
        guide: {
          summary: 'Hai phương pháp cốt lõi của Toán nâng cao Lớp 3 giúp giải quyết nhanh mọi bài toán có lời văn nhiều bước.',
          rules: [
            { badge: 'Sơ đồ ngược', title: 'Đảo chiều & Đảo phép tính', body: 'Nếu x × m + a = K → tính ngược: (K − a) : m = x.' },
            { badge: 'Rút về đơn vị', title: 'Bước 1: Chia • Bước 2: Nhân', body: 'Tìm số lượng trong 1 hộp/chồng/túi trước, rồi nhân lên với số nhóm đề bài hỏi.' }
          ],
          examples: [
            {
              label: 'Ví dụ 1 (Tính ngược từ cuối)',
              problem: 'Tìm một số biết rằng lấy số đó nhân với 4 rồi cộng thêm 12 thì được 48.',
              steps: ['Trước khi cộng 12, kết quả là: 48 − 12 = 36.', 'Số cần tìm là: 36 : 4 = 9.'],
              answer: '9'
            },
            {
              label: 'Ví dụ 2 (Rút về đơn vị)',
              problem: 'Có 42 quyển vở xếp đều vào 6 chồng. Hỏi 9 chồng như thế có bao nhiêu quyển vở?',
              steps: ['1 chồng có số quyển vở là: 42 : 6 = 7 (quyển).', '9 chồng có số quyển vở là: 7 × 9 = 63 (quyển).'],
              answer: '63 quyển'
            }
          ]
        },
        questions: sampleFresh(genG3ReverseUnit, 8)
      },
      {
        id: 'adv-g3-hinh-hoc-chu-vi-dien-tich',
        grade: 3,
        subject: 'nangcao',
        subjectName: 'Toán Tư Duy',
        topicGroup: 'special-math',
        generatorKey: 'g3-hinh-hoc-chu-vi-dien-tich',
        source: 'Chuyên đề HSG • Lớp 3',
        isAdvanced: true,
        title: 'Dạng 3: Hình học Nâng cao – Chu vi, Diện tích & Cắt ghép hình',
        desc: 'Tìm diện tích từ chu vi, ghép nhiều hình vuông thành hình chữ nhật và tính phần diện tích tăng thêm khi mở rộng cạnh.',
        stars: 30,
        theory: [
          'Hình chữ nhật: Chu vi = (Dài + Rộng) × 2; Nửa chu vi = Dài + Rộng = Chu vi : 2; Diện tích = Dài × Rộng.',
          'Hình vuông: Chu vi = Cạnh × 4; Diện tích = Cạnh × Cạnh.',
          'Khi ghép k hình vuông cạnh a thẳng hàng thành HCN: Chiều dài = k × a, Chiều rộng = a.'
        ],
        tip: '💡 Thấy đề bài cho Chu vi HCN → Bước 1 hầu như LUÔN LÀ tính Nửa chu vi = Chu vi : 2!',
        guide: {
          summary: 'Luyện tư duy hình học trực quan Lớp 3: liên kết linh hoạt giữa chu vi, diện tích và các phép cắt ghép hình.',
          rules: [
            { badge: 'Từ Chu vi → Diện tích', title: 'Nửa chu vi = Dài + Rộng', body: 'Chia đôi chu vi để tìm cạnh còn lại, sau đó nhân Dài × Rộng.' },
            { badge: 'Ghép hình vuông', title: 'Cạnh chung bị ẩn bên trong!', body: 'Chu vi hình mới KHÔNG bằng tổng chu vi các hình vuông nhỏ mà phải tính lại theo Dài mới & Rộng mới.' }
          ],
          examples: [
            {
              label: 'Ví dụ mẫu',
              problem: 'Ghép 3 hình vuông cạnh 5 cm sát nhau thành một hình chữ nhật. Tính chu vi hình chữ nhật mới.',
              steps: ['Chiều dài mới: 5 × 3 = 15 (cm).', 'Chiều rộng mới: 5 cm.', 'Chu vi hình chữ nhật mới: (15 + 5) × 2 = 40 (cm).'],
              answer: '40 cm'
            }
          ]
        },
        questions: sampleFresh(genG3GeometryAdv, 8)
      }
    ],

    4: [
      {
        id: 'adv-g4-tong-hieu-tong-ti-an',
        grade: 4,
        subject: 'nangcao',
        subjectName: 'Toán Tư Duy',
        topicGroup: 'special-math',
        generatorKey: 'g4-tong-hieu-tong-ti-an',
        source: 'Chuyên đề HSG • Lớp 4',
        isAdvanced: true,
        title: 'Dạng 1: Tổng – Hiệu ẩn, Tổng – Tỉ & Hiệu – Tỉ Nâng cao',
        desc: 'Chinh phục 3 dạng toán trụ cột của Lớp 4: phát hiện Tổng ẩn qua chu vi/TBC và vẽ sơ đồ đoạn thẳng giải Tổng–Tỉ, Hiệu–Tỉ.',
        stars: 34,
        theory: [
          'Tổng – Hiệu: Số lớn = (Tổng + Hiệu) : 2; Số bé = (Tổng − Hiệu) : 2.',
          'Tổng ẩn thường gặp: Nửa chu vi HCN = Tổng (Dài + Rộng); Trung bình cộng của 2 số × 2 = Tổng 2 số.',
          'Tổng – Tỉ: Tìm tổng số phần → giá trị 1 phần = Tổng : Tổng số phần.',
          'Hiệu – Tỉ: Tìm hiệu số phần → giá trị 1 phần = Hiệu : Hiệu số phần.'
        ],
        tip: '💡 Đọc kỹ đề xem cho CHU VI hay NỬA CHU VI — quên chia 2 chu vi là lỗi sai phổ biến nhất ở Lớp 4!',
        guide: {
          summary: 'Nắm trọn bộ 3 dạng toán kinh điển Lớp 4 để đạt điểm 10 kiểm tra định kỳ và thi học sinh giỏi.',
          rules: [
            { badge: 'Tổng – Hiệu', title: 'Lớn = (T + H) : 2 • Bé = (T − H) : 2', body: 'Nếu đề cho Chu vi HCN thì phải tính Nửa chu vi = Chu vi : 2 làm Tổng trước!' },
            { badge: 'Tổng – Tỉ', title: 'Tổng số phần = Tử + Mẫu', body: 'Giá trị 1 phần = Tổng : (Tử + Mẫu), sau đó nhân với số phần của số cần tìm.' },
            { badge: 'Hiệu – Tỉ', title: 'Hiệu số phần = Lớn − Bé', body: 'Giá trị 1 phần = Hiệu : Hiệu số phần, rồi nhân với số phần tương ứng.' }
          ],
          cheatSheet: {
            title: '📐 Tóm tắt 3 dạng toán điển hình Lớp 4',
            headers: ['Dạng toán', 'Bước 1 (Then chốt)', 'Công thức tìm kết quả'],
            rows: [
              ['Tổng – Hiệu', 'Tìm Tổng ẩn (nếu có)', 'Lớn = (T+H):2; Bé = (T−H):2'],
              ['Tổng – Tỉ (a/b)', 'Tổng số phần = a + b', '1 phần = Tổng : (a + b)'],
              ['Hiệu – Tỉ (a/b)', 'Hiệu số phần = b − a', '1 phần = Hiệu : (b − a)']
            ]
          },
          examples: [
            {
              label: 'Ví dụ 1 (Tổng ẩn từ chu vi)',
              problem: 'Mảnh vườn HCN có chu vi 60 m, chiều dài hơn chiều rộng 8 m. Tính chiều dài.',
              steps: ['Nửa chu vi (tổng dài và rộng) là: 60 : 2 = 30 (m).', 'Chiều dài là: (30 + 8) : 2 = 19 (m).'],
              answer: '19 m'
            },
            {
              label: 'Ví dụ 2 (Tổng – Tỉ)',
              problem: 'Tổng hai số là 72, tỉ số của hai số là 3/5. Tìm số lớn.',
              steps: ['Tổng số phần bằng nhau: 3 + 5 = 8 (phần).', 'Giá trị 1 phần: 72 : 8 = 9.', 'Số lớn là: 9 × 5 = 45.'],
              answer: '45'
            }
          ]
        },
        questions: sampleFresh(genG4SumDiffRatio, 8)
      },
      {
        id: 'adv-g4-day-so-gauss-tbc',
        grade: 4,
        subject: 'nangcao',
        subjectName: 'Toán Tư Duy',
        topicGroup: 'special-math',
        generatorKey: 'g4-day-so-gauss-tbc',
        source: 'Chuyên đề HSG • Lớp 4',
        isAdvanced: true,
        title: 'Dạng 2: Dãy số cách đều (Gauss) & Trung bình cộng Nâng cao',
        desc: 'Tính nhanh số số hạng, tổng dãy số cách đều theo công thức Gauss và bài toán tìm số ẩn từ trung bình cộng.',
        stars: 34,
        theory: [
          'Số số hạng của dãy cách đều = (Số cuối − Số đầu) : Khoảng cách + 1.',
          'Tổng dãy số cách đều = (Số đầu + Số cuối) × Số số hạng : 2.',
          'Tổng của N số = Trung bình cộng × N.'
        ],
        tip: '💡 Để kiểm tra công thức Số số hạng, hãy thử ngay với dãy nhỏ (VD: 2, 4, 6 → (6−2):2 + 1 = 3 số — chuẩn xác!).',
        guide: {
          summary: 'Chuyên đề "ghi điểm tuyệt đối" trong mọi đề thi Olympic Toán & HSG Lớp 4.',
          rules: [
            { badge: 'Đếm số hạng', title: '(Cuối − Đầu) : Khoảng cách + 1', body: 'Luôn kiểm tra khoảng cách giữa 2 số đứng cạnh nhau trước khi chia.' },
            { badge: 'Tổng Gauss', title: '(Đầu + Cuối) × Số số hạng : 2', body: 'Ghép số đầu với số cuối thành các cặp có tổng bằng nhau!' },
            { badge: 'Trung bình cộng', title: 'Tổng = TBC × Số các số hạng', body: 'Biết TBC của 3 số thì nhân 3 ra tổng 3 số, rồi trừ đi 2 số đã biết.' }
          ],
          examples: [
            {
              label: 'Ví dụ mẫu',
              problem: 'Tính tổng: 1 + 2 + 3 + ... + 20 = ?',
              steps: ['Số số hạng là: (20 − 1) : 1 + 1 = 20 (số).', 'Tổng là: (1 + 20) × 20 : 2 = 210.'],
              answer: '210'
            }
          ]
        },
        questions: sampleFresh(genG4GaussAvg, 8)
      }
    ],

    5: [
      {
        id: 'adv-g5-chuyen-dong-gia-thiet-tam',
        grade: 5,
        subject: 'nangcao',
        subjectName: 'Toán Tư Duy',
        topicGroup: 'special-math',
        generatorKey: 'g5-chuyen-dong-gia-thiet-tam',
        source: 'Ôn thi CLC • Lớp 5',
        isAdvanced: true,
        title: 'Dạng 1: Chuyển động đều (Gặp nhau, Đuổi kịp, Dòng nước) & Gà – Chó',
        desc: 'Hệ thống hóa toàn bộ công thức chuyển động nâng cao và phương pháp Giả thiết tạm (Gà – Chó) ôn thi vào Lớp 6 chất lượng cao.',
        stars: 38,
        theory: [
          'Đi ngược chiều gặp nhau: Thời gian = Quãng đường : (v₁ + v₂).',
          'Đi cùng chiều đuổi kịp: Thời gian = Khoảng cách ban đầu : (v₁ − v₂).',
          'Chuyển động trên dòng nước: v_nước = (v_xuôi − v_ngược) : 2; v_thuyền = (v_xuôi + v_ngược) : 2.',
          'Giả thiết tạm (Gà – Chó): Giả sử tất cả là gà (2 chân) → Số chó = (Tổng chân − Tổng con × 2) : 2.'
        ],
        tip: '💡 Thần chú Chuyển động: "Ngược chiều CỘNG vận tốc • Cùng chiều TRỪ vận tốc"!',
        guide: {
          summary: 'Chuyên đề trọng tâm số 1 của Toán 5 nâng cao và các kỳ thi tuyển sinh lớp 6 trường chất lượng cao.',
          rules: [
            { badge: 'Ngược chiều', title: 't = s : (v₁ + v₂)', body: 'Hai xe tiến lại gần nhau nên mỗi giờ khoảng cách giảm đi bằng TỔNG hai vận tốc.' },
            { badge: 'Cùng chiều', title: 't = s : (v₁ − v₂)', body: 'Xe nhanh đuổi xe chậm nên mỗi giờ rút ngắn khoảng cách bằng HIỆU hai vận tốc.' },
            { badge: 'Dòng nước', title: 'v_nước = (v_xuôi − v_ngược) : 2', body: 'Vận tốc xuôi hơn vận tốc ngược đúng 2 lần vận tốc dòng nước!' },
            { badge: 'Giả thiết tạm', title: 'Đưa về cùng 1 loại rồi tính phần chênh', body: 'Thay 1 con chó bằng 1 con gà làm hụt đi 2 chân → chia số chân hụt cho 2 ra ngay số chó!' }
          ],
          examples: [
            {
              label: 'Ví dụ 1 (Giả thiết tạm Gà – Chó)',
              problem: 'Vừa gà vừa chó có 36 con và 100 chân. Hỏi có bao nhiêu con chó?',
              steps: [
                'Giả sử cả 36 con đều là gà → có 36 × 2 = 72 (chân).',
                'Số chân hụt đi là: 100 − 72 = 28 (chân).',
                'Số con chó là: 28 : (4 − 2) = 14 (con).'
              ],
              answer: '14 con'
            },
            {
              label: 'Ví dụ 2 (Cùng chiều đuổi kịp)',
              problem: 'Xe máy đi với vận tốc 35 km/h, ô tô ở sau 45 km đuổi theo với vận tốc 50 km/h. Sau mấy giờ ô tô đuổi kịp?',
              steps: ['Hiệu vận tốc: 50 − 35 = 15 (km/giờ).', 'Thời gian đuổi kịp: 45 : 15 = 3 (giờ).'],
              answer: '3 giờ'
            }
          ]
        },
        questions: sampleFresh(genG5MotionChicken, 8)
      },
      {
        id: 'adv-g5-ti-so-phan-tram-hinh-hoc',
        grade: 5,
        subject: 'nangcao',
        subjectName: 'Toán Tư Duy',
        topicGroup: 'special-math',
        generatorKey: 'g5-ti-so-phan-tram-hinh-hoc',
        source: 'Ôn thi CLC • Lớp 5',
        isAdvanced: true,
        title: 'Dạng 2: Tỉ số Phần trăm & Hình học Diện tích Nâng cao',
        desc: 'Giải nhanh bài toán giảm giá/tăng giá %, tăng cạnh hình vuông theo % và tỉ lệ diện tích tam giác chung chiều cao.',
        stars: 38,
        theory: [
          'Giảm giá p%: Giá mới = Giá cũ × (100% − p%).',
          'Tăng cạnh hình vuông thêm p%: Cạnh mới = (100 + p)% → Diện tích mới = (100 + p)% × (100 + p)%.',
          'Hai tam giác có CHUNG CHIỀU CAO thì tỉ số diện tích bằng đúng tỉ số hai cạnh đáy.'
        ],
        tip: '💡 Tăng cạnh hình vuông 20% thì diện tích tăng 44% (vì 120% × 120% = 144%), KHÔNG phải tăng 40% nhé!',
        guide: {
          summary: 'Chinh phục 2 dạng bài phân loại học sinh giỏi hay xuất hiện nhất ở cuối học kỳ 2 Lớp 5.',
          rules: [
            { badge: 'Tăng cạnh %', title: 'Coi cạnh ban đầu = 100%', body: 'Diện tích mới (%) = Cạnh mới (%) × Cạnh mới (%) : 100, rồi trừ đi 100%.' },
            { badge: 'Giảm giá %', title: 'Giá mới = Giá gốc − Tiền giảm', body: 'Tiền giảm = Giá gốc × p : 100.' },
            { badge: 'Tam giác chung đường cao', title: 'S₁ / S₂ = Đáy₁ / Đáy₂', body: 'Đáy gấp mấy lần thì diện tích gấp bấy nhiêu lần!' }
          ],
          examples: [
            {
              label: 'Ví dụ mẫu',
              problem: 'Nếu tăng cạnh hình vuông thêm 20% thì diện tích hình vuông tăng thêm bao nhiêu phần trăm?',
              steps: ['Cạnh mới bằng: 100% + 20% = 120%.', 'Diện tích mới bằng: 120% × 120% = 144%.', 'Diện tích tăng thêm: 144% − 100% = 44%.'],
              answer: '44%'
            }
          ]
        },
        questions: sampleFresh(genG5PercentGeo, 8)
      }
    ]
  };

  Object.keys(NEW_LESSONS_BY_GRADE).forEach(g => {
    if (window.CURRICULUM_DATA && window.CURRICULUM_DATA[g]) {
      window.CURRICULUM_DATA[g].lessons.unshift(...NEW_LESSONS_BY_GRADE[g]);
    }
  });
})();

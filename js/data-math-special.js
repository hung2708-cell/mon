// =========================================================
// CHUYÊN ĐỀ TOÁN TƯ DUY & NÂNG CAO:
// 1. Tìm thành phần chưa biết kết hợp suy luận số đặc biệt (Tổng – Hiệu)
// 2. Sự thay đổi của Tổng khi tăng/giảm Số hạng
// 3. Sự thay đổi của Hiệu khi tăng/giảm Số bị trừ – Số trừ
// 4. Suy luận cấu tạo số có 2 chữ số (Tổng/Hiệu chữ số, Ghép số)
// 5. Khởi đầu Lớp 1 & Mở rộng Lớp 3 (Số có 3 chữ số, Thay đổi Tổng – Hiệu – Tích)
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

  // Helper: smallest 2-digit number whose digits sum to S (1 <= S <= 18)
  function minTwoDigitWithSum(s) {
    const tens = s <= 10 ? 1 : s - 9;
    const ones = s - tens;
    return { num: tens * 10 + ones, tens, ones };
  }

  // Helper: largest 2-digit number whose digits sum to S (1 <= S <= 18)
  function maxTwoDigitWithSum(s) {
    const tens = s <= 9 ? s : 9;
    const ones = s - tens;
    return { num: tens * 10 + ones, tens, ones };
  }

  // Helper: build numeric multiple-choice + fill-in-the-blank compatible question with step-by-step solution
  function makeGuidedQuestion({ q, ansVal, unit = '', hint, steps, distractors = [] }) {
    const suffix = unit ? ' ' + unit : '';
    const set = new Set([ansVal]);
    distractors.forEach(d => {
      if (Number.isInteger(d) && d >= 0 && d !== ansVal && set.size < 4) set.add(d);
    });
    const offsets = [-10, -2, -1, 1, 2, 3, -3, 5, -5, 10, 4, -4, 9, -9];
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

  // =========================================================
  // MÁY SINH CÂU HỎI ĐÚNG CHỦ ĐỀ (VÔ HẠN & CÓ BÀI GIẢI CHI TIẾT)
  // =========================================================

  // 1. Generator: Tìm số hạng chưa biết kết hợp số đặc biệt (Lớp 2)
  function genFindAddendSpecial() {
    const pattern = rand(1, 5);
    const which = Math.random() < 0.5 ? 'thứ hai' : 'thứ nhất';
    const other = which === 'thứ hai' ? 'thứ nhất' : 'thứ hai';

    if (pattern === 1) {
      // Tổng là số nhỏ nhất có 2 chữ số có tổng hai chữ số bằng S; số hạng kia là số bé nhất/lớn nhất 1 chữ số
      const s = rand(4, 15);
      const { num: total, tens, ones } = minTwoDigitWithSum(s);
      const useMinNonZero = Math.random() < 0.5 || total <= 12;
      const known = useMinNonZero ? 1 : 9;
      const knownDesc = useMinNonZero
        ? 'số bé nhất có một chữ số khác 0'
        : 'số lớn nhất có một chữ số';
      const ans = total - known;
      return makeGuidedQuestion({
        q: `Tìm số hạng ${which}, biết tổng là số nhỏ nhất có hai chữ số mà tổng hai chữ số của nó bằng ${s}, và số hạng ${other} là ${knownDesc}.`,
        ansVal: ans,
        hint: `Bước 1: Tìm số nhỏ nhất có 2 chữ số mà hai chữ số cộng lại bằng ${s}. Bước 2: Xác định ${knownDesc}. Bước 3: Lấy Tổng − Số hạng đã biết.`,
        steps: [
          `Số nhỏ nhất có hai chữ số có tổng hai chữ số bằng ${s} là: ${total} (vì ${tens} + ${ones} = ${s}).`,
          `${knownDesc.charAt(0).toUpperCase() + knownDesc.slice(1)} là: ${known}.`,
          `Số hạng ${which} là: ${total} − ${known} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [total + known, ans + 1, ans - 1, total]
      });
    }

    if (pattern === 2) {
      // Tổng là số lớn nhất có 2 chữ số có tổng hai chữ số bằng S; số hạng kia là số đặc biệt
      const s = rand(5, 14);
      const { num: total, tens, ones } = maxTwoDigitWithSum(s);
      const specials = [
        { desc: 'số lớn nhất có một chữ số', val: 9 },
        { desc: 'số bé nhất có hai chữ số', val: 10 },
        { desc: 'số bé nhất có hai chữ số giống nhau', val: 11 },
        { desc: 'số liền sau của 19', val: 20 }
      ].filter(x => x.val < total);
      const sp = pick(specials);
      const ans = total - sp.val;
      return makeGuidedQuestion({
        q: `Tìm số hạng ${which}, biết tổng là số lớn nhất có hai chữ số mà tổng hai chữ số của nó bằng ${s}, còn số hạng ${other} là ${sp.desc}.`,
        ansVal: ans,
        hint: `Để số có 2 chữ số lớn nhất, hãy chọn chữ số hàng chục lớn nhất có thể sao cho tổng hai chữ số bằng ${s}.`,
        steps: [
          `Số lớn nhất có hai chữ số có tổng hai chữ số bằng ${s} là: ${total} (vì ${tens} + ${ones} = ${s}).`,
          `${sp.desc.charAt(0).toUpperCase() + sp.desc.slice(1)} là: ${sp.val}.`,
          `Số hạng ${which} là: ${total} − ${sp.val} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [total + sp.val, ans + 10, ans - 1, total - sp.val + 2]
      });
    }

    if (pattern === 3) {
      // Tổng là số tròn chục / số lớn nhất 2 chữ số; số hạng kia là số liền trước/liền sau hoặc số đặc biệt
      const totals = [
        { desc: 'số tròn chục lớn nhất có hai chữ số', val: 90 },
        { desc: 'số lớn nhất có hai chữ số', val: 99 },
        { desc: 'số lớn nhất có hai chữ số khác nhau', val: 98 },
        { desc: 'số chẵn lớn nhất có hai chữ số', val: 98 },
        { desc: 'số lẻ lớn nhất có hai chữ số', val: 99 }
      ];
      const knowns = [
        { desc: 'số lớn nhất có một chữ số', val: 9 },
        { desc: 'số bé nhất có hai chữ số', val: 10 },
        { desc: 'số bé nhất có hai chữ số giống nhau', val: 11 },
        { desc: 'số tròn chục bé nhất có hai chữ số', val: 10 },
        { desc: 'số liền trước của 30', val: 29 },
        { desc: 'số liền sau của 25', val: 26 }
      ];
      const t = pick(totals);
      const k = pick(knowns);
      const ans = t.val - k.val;
      return makeGuidedQuestion({
        q: `Tìm số hạng ${which}, biết tổng là ${t.desc} và số hạng ${other} là ${k.desc}.`,
        ansVal: ans,
        hint: `Tìm giá trị của "${t.desc}" và "${k.desc}", sau đó lấy Tổng trừ đi Số hạng đã biết.`,
        steps: [
          `${t.desc.charAt(0).toUpperCase() + t.desc.slice(1)} là: ${t.val}.`,
          `${k.desc.charAt(0).toUpperCase() + k.desc.slice(1)} là: ${k.val}.`,
          `Số hạng ${which} là: ${t.val} − ${k.val} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [ans + 1, ans - 1, ans + 10, t.val - k.val - 10]
      });
    }

    if (pattern === 4) {
      // Tổng là số liền sau/liền trước của một số tròn chục, số hạng kia là số có tổng chữ số bằng s
      const base = pick([50, 60, 70, 80, 90]);
      const isAfter = Math.random() < 0.5;
      const total = isAfter ? base + 1 : base - 1;
      const totalDesc = isAfter ? `số liền sau của ${base}` : `số liền trước của ${base}`;
      const s = rand(4, 11);
      const { num: known, tens, ones } = minTwoDigitWithSum(s);
      const ans = total - known;
      return makeGuidedQuestion({
        q: `Trong một phép cộng, tổng là ${totalDesc}, số hạng ${other} là số nhỏ nhất có hai chữ số có tổng hai chữ số bằng ${s}. Tìm số hạng ${which}.`,
        ansVal: ans,
        hint: `Tìm ${totalDesc}, sau đó tìm số nhỏ nhất có hai chữ số có tổng chữ số bằng ${s}, rồi thực hiện phép trừ.`,
        steps: [
          `${totalDesc.charAt(0).toUpperCase() + totalDesc.slice(1)} là: ${total}.`,
          `Số nhỏ nhất có hai chữ số có tổng hai chữ số bằng ${s} là: ${known} (vì ${tens} + ${ones} = ${s}).`,
          `Số hạng ${which} là: ${total} − ${known} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [total + known, ans + 2, ans - 2, base - known]
      });
    }

    // Pattern 5: Tổng là số gồm a chục và b đơn vị; tìm số hạng chưa biết
    const chuc = rand(4, 9);
    const dv = rand(1, 8);
    const total = chuc * 10 + dv;
    const known = pick([9, 10, 11, 12, 15, 19]);
    const knownDesc =
      known === 9 ? 'số lớn nhất có một chữ số' :
      known === 10 ? 'số bé nhất có hai chữ số' :
      known === 11 ? 'số bé nhất có hai chữ số giống nhau' :
      `số liền sau của ${known - 1}`;
    const ans = total - known;
    return makeGuidedQuestion({
      q: `Tìm số hạng ${which}, biết tổng là số gồm ${chuc} chục và ${dv} đơn vị, còn số hạng ${other} là ${knownDesc}.`,
      ansVal: ans,
      hint: `Số gồm ${chuc} chục và ${dv} đơn vị là ${total}. Muốn tìm số hạng chưa biết ta lấy Tổng trừ số hạng đã biết.`,
      steps: [
        `Số gồm ${chuc} chục và ${dv} đơn vị là: ${total}.`,
        `${knownDesc.charAt(0).toUpperCase() + knownDesc.slice(1)} là: ${known}.`,
        `Số hạng ${which} là: ${total} − ${known} = ${ans}.`,
        `Đáp số: ${ans}`
      ],
      distractors: [total + known, ans + 1, ans - 1, ans + 10]
    });
  }

  // 2. Generator: Sự thay đổi của Tổng (Lớp 2)
  function genSumChange() {
    const pattern = rand(1, 5);

    if (pattern === 1) {
      // Giữ nguyên 1 số hạng, tăng số hạng kia
      const total = rand(25, 82);
      const delta = rand(4, 15);
      const keep = Math.random() < 0.5 ? 'thứ nhất' : 'thứ hai';
      const change = keep === 'thứ nhất' ? 'thứ hai' : 'thứ nhất';
      const ans = total + delta;
      return makeGuidedQuestion({
        q: `Trong một phép cộng có tổng bằng ${total}. Nếu giữ nguyên số hạng ${keep} và tăng số hạng ${change} thêm ${delta} đơn vị thì tổng mới bằng bao nhiêu?`,
        ansVal: ans,
        hint: `Khi tăng một số hạng lên bao nhiêu đơn vị (giữ nguyên số hạng kia) thì tổng cũng TĂNG lên bấy nhiêu đơn vị.`,
        steps: [
          `Trong một phép cộng, nếu tăng số hạng ${change} thêm ${delta} đơn vị và giữ nguyên số hạng ${keep} thì tổng tăng thêm ${delta} đơn vị.`,
          `Tổng mới là: ${total} + ${delta} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [total - delta, ans + 1, ans - 1, total + delta * 2]
      });
    }

    if (pattern === 2) {
      // Giữ nguyên 1 số hạng, giảm số hạng kia
      const total = rand(34, 96);
      const delta = rand(4, 18);
      const keep = Math.random() < 0.5 ? 'thứ hai' : 'thứ nhất';
      const change = keep === 'thứ hai' ? 'thứ nhất' : 'thứ hai';
      const ans = total - delta;
      return makeGuidedQuestion({
        q: `Trong một phép cộng có tổng bằng ${total}. Nếu giảm số hạng ${change} đi ${delta} đơn vị và giữ nguyên số hạng ${keep} thì tổng mới bằng bao nhiêu?`,
        ansVal: ans,
        hint: `Khi giảm một số hạng đi bao nhiêu đơn vị (giữ nguyên số hạng kia) thì tổng cũng GIẢM đi bấy nhiêu đơn vị.`,
        steps: [
          `Trong một phép cộng, nếu giảm số hạng ${change} đi ${delta} đơn vị và giữ nguyên số hạng ${keep} thì tổng giảm đi ${delta} đơn vị.`,
          `Tổng mới là: ${total} − ${delta} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [total + delta, ans + 1, ans - 1, ans + 10]
      });
    }

    if (pattern === 3) {
      // Tăng cả hai số hạng
      const total = rand(24, 68);
      const a = rand(4, 12);
      const b = rand(3, 12);
      const ans = total + a + b;
      return makeGuidedQuestion({
        q: `Trong một phép cộng có tổng bằng ${total}. Nếu tăng số hạng thứ nhất thêm ${a} đơn vị và tăng số hạng thứ hai thêm ${b} đơn vị thì tổng mới bằng bao nhiêu?`,
        ansVal: ans,
        hint: `Tăng số hạng thứ nhất thì tổng tăng ${a}, tăng tiếp số hạng thứ hai thì tổng tăng thêm ${b} nữa.`,
        steps: [
          `Khi tăng số hạng thứ nhất thêm ${a} đơn vị và tăng số hạng thứ hai thêm ${b} đơn vị thì tổng tăng thêm: ${a} + ${b} = ${a + b} (đơn vị).`,
          `Tổng mới là: ${total} + ${a + b} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [total + a, total + b, total + Math.abs(a - b), ans + 2]
      });
    }

    if (pattern === 4) {
      // Tăng 1 số hạng và giảm số hạng kia
      const total = rand(35, 80);
      const a = rand(6, 16);
      const b = rand(3, 14);
      const ans = total + a - b;
      const diffText =
        a > b ? `tổng tăng thêm ${a} − ${b} = ${a - b} đơn vị` :
        a < b ? `tổng giảm đi ${b} − ${a} = ${b - a} đơn vị` :
        `tổng KHÔNG ĐỔI (vì tăng ${a} rồi lại giảm ${b})`;
      return makeGuidedQuestion({
        q: `Trong một phép cộng có tổng bằng ${total}. Nếu tăng số hạng thứ nhất thêm ${a} đơn vị và giảm số hạng thứ hai đi ${b} đơn vị thì tổng mới bằng bao nhiêu?`,
        ansVal: ans,
        hint: `Số hạng thứ nhất tăng ${a} làm tổng cộng thêm ${a}, số hạng thứ hai giảm ${b} làm tổng bớt đi ${b}.`,
        steps: [
          `Tăng số hạng thứ nhất thêm ${a} và giảm số hạng thứ hai đi ${b} nên ${diffText}.`,
          `Tổng mới là: ${total} + ${a} − ${b} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [total + a + b, total - a + b, total, ans + 2]
      });
    }

    // Pattern 5: Giảm cả hai số hạng
    const total = rand(48, 95);
    const a = rand(5, 14);
    const b = rand(4, 12);
    const ans = total - a - b;
    return makeGuidedQuestion({
      q: `Trong một phép cộng có tổng bằng ${total}. Nếu giảm số hạng thứ nhất đi ${a} đơn vị và giảm số hạng thứ hai đi ${b} đơn vị thì tổng mới bằng bao nhiêu?`,
      ansVal: ans,
      hint: `Cả hai số hạng cùng giảm thì tổng giảm đi bằng tổng hai phần giảm đó.`,
      steps: [
        `Khi giảm số hạng thứ nhất đi ${a} đơn vị và giảm số hạng thứ hai đi ${b} đơn vị thì tổng giảm đi: ${a} + ${b} = ${a + b} (đơn vị).`,
        `Tổng mới là: ${total} − ${a + b} = ${ans}.`,
        `Đáp số: ${ans}`
      ],
      distractors: [total - a, total - b, total + a + b, ans + 2]
    });
  }

  // 3. Generator: Tìm Số bị trừ – Số trừ & Sự thay đổi của Hiệu (Lớp 2)
  function genDiffAndChange() {
    const pattern = rand(1, 5);

    if (pattern === 1) {
      // Giữ nguyên số bị trừ, TĂNG số trừ -> Hiệu GIẢM (rất hay thi!)
      const diff = rand(32, 85);
      const b = rand(4, 16);
      const ans = diff - b;
      return makeGuidedQuestion({
        q: `Trong một phép trừ có hiệu bằng ${diff}. Nếu giữ nguyên số bị trừ và tăng số trừ thêm ${b} đơn vị thì hiệu mới bằng bao nhiêu?`,
        ansVal: ans,
        hint: `Chú ý ngược chiều! Trừ đi NHIỀU hơn (tăng số trừ) thì phần còn lại (hiệu) sẽ ÍT đi (giảm).`,
        steps: [
          `Trong một phép trừ, nếu giữ nguyên số bị trừ và tăng số trừ thêm ${b} đơn vị thì hiệu GIẢM đi ${b} đơn vị.`,
          `Hiệu mới là: ${diff} − ${b} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [diff + b, diff, ans - 1, ans + 2]
      });
    }

    if (pattern === 2) {
      // Giữ nguyên số bị trừ, GIẢM số trừ -> Hiệu TĂNG
      const diff = rand(24, 76);
      const b = rand(4, 15);
      const ans = diff + b;
      return makeGuidedQuestion({
        q: `Trong một phép trừ có hiệu bằng ${diff}. Nếu giữ nguyên số bị trừ và giảm số trừ đi ${b} đơn vị thì hiệu mới bằng bao nhiêu?`,
        ansVal: ans,
        hint: `Chú ý ngược chiều! Trừ đi ÍT hơn (giảm số trừ) thì phần còn lại (hiệu) sẽ NHIỀU hơn (tăng).`,
        steps: [
          `Trong một phép trừ, nếu giữ nguyên số bị trừ và giảm số trừ đi ${b} đơn vị thì hiệu TĂNG thêm ${b} đơn vị.`,
          `Hiệu mới là: ${diff} + ${b} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [diff - b, diff, ans + 2, ans - 1]
      });
    }

    if (pattern === 3) {
      // Giữ nguyên số trừ, tăng/giảm số bị trừ -> Hiệu cùng chiều
      const diff = rand(30, 78);
      const a = rand(5, 16);
      const inc = Math.random() < 0.5;
      const ans = inc ? diff + a : diff - a;
      return makeGuidedQuestion({
        q: `Trong một phép trừ có hiệu bằng ${diff}. Nếu ${inc ? 'tăng' : 'giảm'} số bị trừ ${inc ? 'thêm' : 'đi'} ${a} đơn vị và giữ nguyên số trừ thì hiệu mới bằng bao nhiêu?`,
        ansVal: ans,
        hint: `Số bị trừ và Hiệu thay đổi CÙNG CHIỀU: số bị trừ tăng thì hiệu tăng, số bị trừ giảm thì hiệu giảm.`,
        steps: [
          `Khi giữ nguyên số trừ, nếu ${inc ? 'tăng' : 'giảm'} số bị trừ ${inc ? 'thêm' : 'đi'} ${a} đơn vị thì hiệu cũng ${inc ? 'tăng thêm' : 'giảm đi'} ${a} đơn vị.`,
          `Hiệu mới là: ${diff} ${inc ? '+' : '−'} ${a} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [inc ? diff - a : diff + a, diff, ans + 1, ans - 2]
      });
    }

    if (pattern === 4) {
      // Cùng tăng hoặc cùng giảm cả SBT và ST cùng một số -> Hiệu không đổi (hoặc khác nhau)
      const diff = rand(28, 84);
      const k = rand(5, 18);
      if (Math.random() < 0.55) {
        const inc = Math.random() < 0.5;
        return makeGuidedQuestion({
          q: `Trong một phép trừ có hiệu bằng ${diff}. Nếu cùng ${inc ? 'tăng' : 'giảm'} cả số bị trừ và số trừ ${inc ? 'thêm' : 'đi'} ${k} đơn vị thì hiệu mới bằng bao nhiêu?`,
          ansVal: diff,
          hint: `Nhớ quy tắc vàng: Cùng tăng (hoặc cùng giảm) cả số bị trừ và số trừ đi cùng một số thì hiệu KHÔNG THAY ĐỔI!`,
          steps: [
            `Khi cùng ${inc ? 'tăng' : 'giảm'} cả số bị trừ và số trừ ${k} đơn vị thì hiệu không thay đổi.`,
            `Vậy hiệu mới vẫn bằng: ${diff}.`,
            `Đáp số: ${diff}`
          ],
          distractors: [diff + k, diff - k, diff + k * 2]
        });
      }
      const b = rand(3, 10);
      const ans = diff + k + b;
      return makeGuidedQuestion({
        q: `Trong một phép trừ có hiệu bằng ${diff}. Nếu tăng số bị trừ thêm ${k} đơn vị và giảm số trừ đi ${b} đơn vị thì hiệu mới bằng bao nhiêu?`,
        ansVal: ans,
        hint: `Tăng số bị trừ làm hiệu TĂNG ${k}; giảm số trừ cũng làm hiệu TĂNG thêm ${b}.`,
        steps: [
          `Tăng số bị trừ thêm ${k} đơn vị → hiệu tăng thêm ${k} đơn vị.`,
          `Giảm số trừ đi ${b} đơn vị → hiệu tăng thêm ${b} đơn vị nữa.`,
          `Hiệu mới là: ${diff} + ${k} + ${b} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [diff + k - b, diff + Math.abs(k - b), diff - k - b, ans + 2]
      });
    }

    // Pattern 5: Tìm số bị trừ / số trừ kết hợp số đặc biệt
    const findMinuend = Math.random() < 0.5;
    if (findMinuend) {
      const s = rand(4, 12);
      const { num: sub, tens, ones } = minTwoDigitWithSum(s);
      const hieuSpecial = pick([
        { desc: 'số lớn nhất có một chữ số', val: 9 },
        { desc: 'số bé nhất có hai chữ số', val: 10 },
        { desc: 'số liền sau của 14', val: 15 },
        { desc: 'số bé nhất có hai chữ số giống nhau', val: 11 }
      ]);
      const ans = sub + hieuSpecial.val;
      return makeGuidedQuestion({
        q: `Tìm số bị trừ, biết số trừ là số nhỏ nhất có hai chữ số có tổng hai chữ số bằng ${s} và hiệu là ${hieuSpecial.desc}.`,
        ansVal: ans,
        hint: `Công thức: Số bị trừ = Hiệu + Số trừ. Hãy tìm giá trị của số trừ và hiệu trước nhé!`,
        steps: [
          `Số nhỏ nhất có hai chữ số có tổng hai chữ số bằng ${s} là: ${sub} (vì ${tens} + ${ones} = ${s}).`,
          `${hieuSpecial.desc.charAt(0).toUpperCase() + hieuSpecial.desc.slice(1)} là: ${hieuSpecial.val}.`,
          `Số bị trừ là: ${hieuSpecial.val} + ${sub} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [Math.abs(sub - hieuSpecial.val), ans + 1, ans - 1, ans + 10]
      });
    } else {
      const s = rand(6, 14);
      const { num: minuend, tens, ones } = maxTwoDigitWithSum(s);
      const hieuSpecial = pick([
        { desc: 'số lớn nhất có một chữ số', val: 9 },
        { desc: 'số bé nhất có hai chữ số', val: 10 },
        { desc: 'số bé nhất có hai chữ số giống nhau', val: 11 },
        { desc: 'số tròn chục bé nhất có hai chữ số', val: 10 }
      ]);
      const ans = minuend - hieuSpecial.val;
      return makeGuidedQuestion({
        q: `Tìm số trừ, biết số bị trừ là số lớn nhất có hai chữ số có tổng hai chữ số bằng ${s} và hiệu là ${hieuSpecial.desc}.`,
        ansVal: ans,
        hint: `Công thức: Số trừ = Số bị trừ − Hiệu.`,
        steps: [
          `Số lớn nhất có hai chữ số có tổng hai chữ số bằng ${s} là: ${minuend} (vì ${tens} + ${ones} = ${s}).`,
          `${hieuSpecial.desc.charAt(0).toUpperCase() + hieuSpecial.desc.slice(1)} là: ${hieuSpecial.val}.`,
          `Số trừ là: ${minuend} − ${hieuSpecial.val} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [minuend + hieuSpecial.val, ans + 1, ans - 1, ans - 10]
      });
    }
  }

  // 4. Generator: Cấu tạo số có hai chữ số (Lớp 2)
  function genDigitStructure() {
    const pattern = rand(1, 5);

    if (pattern === 1) {
      // Số nhỏ nhất có 2 chữ số có tổng hai chữ số bằng S
      const s = rand(3, 16);
      const { num, tens, ones } = minTwoDigitWithSum(s);
      return makeGuidedQuestion({
        q: `Tìm số nhỏ nhất có hai chữ số mà tổng hai chữ số của nó bằng ${s}.`,
        ansVal: num,
        hint: `Để số nhỏ nhất, chọn chữ số hàng chục NHỎ NHẤT có thể (từ 1 trở lên) sao cho hàng đơn vị không vượt quá 9.`,
        steps: [
          `Để được số nhỏ nhất, ta chọn chữ số hàng chục nhỏ nhất có thể là ${tens}.`,
          `Khi đó chữ số hàng đơn vị là: ${s} − ${tens} = ${ones}.`,
          `Vậy số cần tìm là: ${num} (kiểm tra: ${tens} + ${ones} = ${s}).`,
          `Đáp số: ${num}`
        ],
        distractors: [ones * 10 + tens, num + 9, num - 9, s * 10]
      });
    }

    if (pattern === 2) {
      // Số lớn nhất có 2 chữ số có tổng hai chữ số bằng S
      const s = rand(4, 17);
      const { num, tens, ones } = maxTwoDigitWithSum(s);
      return makeGuidedQuestion({
        q: `Tìm số lớn nhất có hai chữ số mà tổng hai chữ số của nó bằng ${s}.`,
        ansVal: num,
        hint: `Để số lớn nhất, chọn chữ số hàng chục LỚN NHẤT có thể (nhiều nhất là 9).`,
        steps: [
          `Để được số lớn nhất, ta chọn chữ số hàng chục lớn nhất có thể là ${tens}.`,
          `Khi đó chữ số hàng đơn vị là: ${s} − ${tens} = ${ones}.`,
          `Vậy số cần tìm là: ${num} (kiểm tra: ${tens} + ${ones} = ${s}).`,
          `Đáp số: ${num}`
        ],
        distractors: [ones > 0 ? ones * 10 + tens : num - 9, num - 9, num - 1, minTwoDigitWithSum(s).num]
      });
    }

    if (pattern === 3) {
      // Số lớn nhất / nhỏ nhất có 2 chữ số mà hiệu hai chữ số bằng d
      const d = rand(2, 7);
      const isMax = Math.random() < 0.5;
      if (isMax) {
        const tens = 9;
        const ones = 9 - d;
        const num = tens * 10 + ones;
        return makeGuidedQuestion({
          q: `Tìm số lớn nhất có hai chữ số mà hiệu hai chữ số của nó bằng ${d}.`,
          ansVal: num,
          hint: `Để số lớn nhất, chọn chữ số hàng chục là 9, rồi tìm chữ số hàng đơn vị sao cho hiệu bằng ${d}.`,
          steps: [
            `Để số có hai chữ số lớn nhất, ta chọn chữ số hàng chục là 9.`,
            `Vì hiệu hai chữ số bằng ${d} nên chữ số hàng đơn vị là: 9 − ${d} = ${ones}.`,
            `Vậy số cần tìm là: ${num}.`,
            `Đáp số: ${num}`
          ],
          distractors: [d * 10, (9 - d) * 10 + 9, num - 10, num - 1]
        });
      } else {
        const tens = 1;
        const ones = 1 + d;
        const num = tens * 10 + ones;
        return makeGuidedQuestion({
          q: `Tìm số nhỏ nhất có hai chữ số mà hiệu hai chữ số của nó bằng ${d}.`,
          ansVal: num,
          hint: `Để số nhỏ nhất, chọn chữ số hàng chục nhỏ nhất là 1, sau đó tìm chữ số hàng đơn vị lớn hơn 1 đúng ${d} đơn vị.`,
          steps: [
            `Để số có hai chữ số nhỏ nhất, ta chọn chữ số hàng chục là 1.`,
            `Vì hiệu hai chữ số bằng ${d} nên chữ số hàng đơn vị là: 1 + ${d} = ${ones} (vì ${ones} − 1 = ${d}).`,
            `Vậy số cần tìm là: ${num}.`,
            `Đáp số: ${num}`
          ],
          distractors: [d * 10, ones * 10 + 1, num + 10, num - 1]
        });
      }
    }

    if (pattern === 4) {
      // Hiệu giữa số lớn nhất và số nhỏ nhất có 2 chữ số có tổng chữ số bằng S
      const s = rand(4, 14);
      const maxN = maxTwoDigitWithSum(s);
      const minN = minTwoDigitWithSum(s);
      const ans = maxN.num - minN.num;
      return makeGuidedQuestion({
        q: `Tính hiệu giữa số lớn nhất có hai chữ số và số nhỏ nhất có hai chữ số mà tổng hai chữ số của mỗi số đều bằng ${s}.`,
        ansVal: ans,
        hint: `Tìm từng số trước: số lớn nhất có tổng chữ số bằng ${s} và số nhỏ nhất có tổng chữ số bằng ${s}, rồi trừ cho nhau.`,
        steps: [
          `Số lớn nhất có hai chữ số có tổng hai chữ số bằng ${s} là: ${maxN.num}.`,
          `Số nhỏ nhất có hai chữ số có tổng hai chữ số bằng ${s} là: ${minN.num}.`,
          `Hiệu của hai số đó là: ${maxN.num} − ${minN.num} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [maxN.num + minN.num, ans + 9, ans - 9, maxN.num]
      });
    }

    // Pattern 5: Số có 2 chữ số, đổi chỗ chữ số rồi tính hiệu / tổng
    const a = rand(4, 8);
    const b = rand(1, a - 2);
    const n1 = a * 10 + b;
    const n2 = b * 10 + a;
    const askDiff = Math.random() < 0.6;
    if (askDiff) {
      return makeGuidedQuestion({
        q: `Cho số ${n1}. Nếu đổi chỗ hai chữ số của số ${n1} ta được số mới. Hỏi số ban đầu lớn hơn số mới bao nhiêu đơn vị?`,
        ansVal: n1 - n2,
        hint: `Đổi chỗ hàng chục và hàng đơn vị của ${n1} được số mới là ${n2}, rồi lấy số lớn trừ số bé.`,
        steps: [
          `Đổi chỗ hai chữ số của ${n1} ta được số mới là: ${n2}.`,
          `Số ban đầu lớn hơn số mới là: ${n1} − ${n2} = ${n1 - n2} (đơn vị).`,
          `Đáp số: ${n1 - n2}`
        ],
        unit: 'đơn vị',
        distractors: [n1 + n2, n1 - n2 + 9, n1 - n2 - 9, (a - b) * 10]
      });
    }
    return makeGuidedQuestion({
      q: `Số có hai chữ số mà chữ số hàng chục là ${a}, chữ số hàng đơn vị bé hơn chữ số hàng chục ${a - b} đơn vị. Số đó là số nào?`,
      ansVal: n1,
      hint: `Tìm chữ số hàng đơn vị bằng cách lấy chữ số hàng chục trừ đi ${a - b}.`,
      steps: [
        `Chữ số hàng chục là: ${a}.`,
        `Chữ số hàng đơn vị là: ${a} − ${a - b} = ${b}.`,
        `Vậy số cần tìm là: ${n1}.`,
        `Đáp số: ${n1}`
      ],
      distractors: [n2, a * 10 + (a - b), n1 + 1, n1 - 1]
    });
  }

  // 5. Generator: Khởi đầu Lớp 1 (Tìm số hạng + Thay đổi tổng đơn giản)
  function genG1Special() {
    const pattern = rand(1, 3);
    if (pattern === 1) {
      const total = rand(12, 19);
      const delta = rand(1, 5);
      const inc = Math.random() < 0.5;
      const ans = inc ? total + delta : total - delta;
      return makeGuidedQuestion({
        q: `Trong một phép cộng có tổng bằng ${total}. Nếu giữ nguyên số hạng thứ nhất và ${inc ? 'tăng' : 'giảm'} số hạng thứ hai ${inc ? 'thêm' : 'đi'} ${delta} đơn vị thì tổng mới bằng bao nhiêu?`,
        ansVal: ans,
        hint: `Số hạng ${inc ? 'tăng' : 'giảm'} bao nhiêu thì tổng cũng ${inc ? 'tăng' : 'giảm'} bấy nhiêu!`,
        steps: [
          `Khi ${inc ? 'tăng' : 'giảm'} số hạng thứ hai ${inc ? 'thêm' : 'đi'} ${delta} đơn vị thì tổng ${inc ? 'tăng thêm' : 'giảm đi'} ${delta} đơn vị.`,
          `Tổng mới là: ${total} ${inc ? '+' : '−'} ${delta} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [inc ? total - delta : total + delta, ans + 1, ans - 1]
      });
    }
    if (pattern === 2) {
      const totals = [
        { desc: 'số bé nhất có hai chữ số', val: 10 },
        { desc: 'số bé nhất có hai chữ số giống nhau', val: 11 },
        { desc: 'số tròn chục liền sau số 10', val: 20 }
      ];
      const t = pick(totals);
      const known = pick([
        { desc: 'số bé nhất có một chữ số khác 0', val: 1 },
        { desc: 'số lớn nhất có một chữ số', val: 9 }
      ]);
      const ans = t.val - known.val;
      return makeGuidedQuestion({
        q: `Tìm số hạng thứ hai, biết tổng là ${t.desc} và số hạng thứ nhất là ${known.desc}.`,
        ansVal: ans,
        hint: `Tìm giá trị của từng số đặc biệt rồi lấy Tổng trừ đi Số hạng thứ nhất.`,
        steps: [
          `${t.desc.charAt(0).toUpperCase() + t.desc.slice(1)} là: ${t.val}.`,
          `${known.desc.charAt(0).toUpperCase() + known.desc.slice(1)} là: ${known.val}.`,
          `Số hạng thứ hai là: ${t.val} − ${known.val} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [t.val + known.val, ans + 1, ans + 2]
      });
    }
    const chuc = rand(2, 6);
    const total = chuc * 10;
    const delta = rand(2, 8);
    return makeGuidedQuestion({
      q: `Một phép cộng có tổng là số tròn chục gồm ${chuc} chục (${total}). Nếu tăng số hạng thứ nhất thêm ${delta} đơn vị và giữ nguyên số hạng thứ hai thì tổng mới là bao nhiêu?`,
      ansVal: total + delta,
      hint: `Tổng cũ là ${total}, tăng một số hạng thêm ${delta} thì tổng mới bằng ${total} + ${delta}.`,
      steps: [
        `Tổng ban đầu là: ${total}.`,
        `Tăng số hạng thứ nhất thêm ${delta} đơn vị thì tổng tăng thêm ${delta} đơn vị.`,
        `Tổng mới là: ${total} + ${delta} = ${total + delta}.`,
        `Đáp số: ${total + delta}`
      ],
      distractors: [total - delta, total + delta + 10, total]
    });
  }

  // 6. Generator: Mở rộng Lớp 3 (Số có 3 chữ số, Thay đổi Tổng – Hiệu – Tích, Tìm tổng ban đầu)
  function genG3Special() {
    const pattern = rand(1, 4);

    if (pattern === 1) {
      // Tìm tổng ban đầu khi biết tổng mới sau khi thay đổi cả 2 số hạng
      const orig = rand(120, 350);
      const a = rand(15, 45);
      const b = rand(8, 30);
      const newSum = orig + a - b;
      return makeGuidedQuestion({
        q: `Trong một phép cộng, nếu tăng số hạng thứ nhất thêm ${a} đơn vị và giảm số hạng thứ hai đi ${b} đơn vị thì được tổng mới bằng ${newSum}. Hỏi tổng ban đầu bằng bao nhiêu?`,
        ansVal: orig,
        hint: `Tính ngược lại! Tăng ${a} rồi giảm ${b} tạo ra ${newSum}, vậy muốn tìm tổng cũ ta trừ ${a} và cộng ${b}.`,
        steps: [
          `Ta có: Tổng cũ + ${a} − ${b} = ${newSum}.`,
          `Suy ra Tổng cũ là: ${newSum} + ${b} − ${a} = ${orig}.`,
          `Đáp số: ${orig}`
        ],
        distractors: [newSum + a - b, newSum + a + b, orig + 10, orig - 10]
      });
    }

    if (pattern === 2) {
      // Số nhỏ nhất có 3 chữ số có tổng các chữ số bằng s (s từ 4 đến 16)
      const s = rand(4, 16);
      // Min 3-digit: hundreds = 1 (since s <= 16 <= 1+9+9=19), tens = max(0, s - 1 - 9), ones = s - 1 - tens
      const h = 1;
      const t = Math.max(0, s - h - 9);
      const o = s - h - t;
      const total = h * 100 + t * 10 + o;
      const known = pick([
        { desc: 'số lớn nhất có hai chữ số', val: 99 },
        { desc: 'số tròn chục lớn nhất có hai chữ số', val: 90 },
        { desc: 'số lớn nhất có hai chữ số khác nhau', val: 98 }
      ]);
      const ans = total - known.val;
      return makeGuidedQuestion({
        q: `Tìm số hạng thứ hai, biết tổng là số nhỏ nhất có ba chữ số mà tổng các chữ số bằng ${s}, còn số hạng thứ nhất là ${known.desc}.`,
        ansVal: ans,
        hint: `Để số có 3 chữ số nhỏ nhất, chọn hàng trăm là 1, hàng chục nhỏ nhất có thể (0 nếu được) sao cho hàng đơn vị ≤ 9.`,
        steps: [
          `Số nhỏ nhất có ba chữ số có tổng các chữ số bằng ${s} là: ${total} (vì ${h} + ${t} + ${o} = ${s}).`,
          `${known.desc.charAt(0).toUpperCase() + known.desc.slice(1)} là: ${known.val}.`,
          `Số hạng thứ hai là: ${total} − ${known.val} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [total + known.val, ans + 10, ans - 1, ans + 1]
      });
    }

    if (pattern === 3) {
      // Sự thay đổi của Hiệu nâng cao (thay đổi cả SBT và ST)
      const diff = rand(85, 240);
      const a = rand(12, 36);
      const b = rand(10, 32);
      const ans = diff - a + b;
      return makeGuidedQuestion({
        q: `Trong một phép trừ có hiệu bằng ${diff}. Nếu giảm số bị trừ đi ${a} đơn vị và giảm số trừ đi ${b} đơn vị thì hiệu mới bằng bao nhiêu?`,
        ansVal: ans,
        hint: `Giảm số bị trừ làm hiệu GIẢM ${a}, còn giảm số trừ lại làm hiệu TĂNG ${b}!`,
        steps: [
          `Giảm số bị trừ đi ${a} đơn vị → hiệu giảm đi ${a} đơn vị.`,
          `Giảm số trừ đi ${b} đơn vị → hiệu tăng thêm ${b} đơn vị.`,
          `Hiệu mới là: ${diff} − ${a} + ${b} = ${ans}.`,
          `Đáp số: ${ans}`
        ],
        distractors: [diff - a - b, diff + a - b, diff + a + b, diff]
      });
    }

    // Pattern 4: Sự thay đổi của Tích khi tăng thừa số
    const f1 = rand(4, 9);
    const f2 = rand(6, 15);
    const k = rand(2, 5);
    const oldProd = f1 * f2;
    const inc = f1 * k;
    const newProd = oldProd + inc;
    return makeGuidedQuestion({
      q: `Trong một phép nhân có tích bằng ${oldProd} và thừa số thứ nhất là ${f1}. Nếu giữ nguyên thừa số thứ nhất và tăng thừa số thứ hai thêm ${k} đơn vị thì tích mới bằng bao nhiêu?`,
      ansVal: newProd,
      hint: `Khi tăng thừa số thứ hai thêm ${k} đơn vị thì tích tăng thêm đúng ${k} lần thừa số thứ nhất (${f1} × ${k}).`,
      steps: [
        `Khi tăng thừa số thứ hai thêm ${k} đơn vị (giữ nguyên thừa số thứ nhất bằng ${f1}), tích tăng thêm: ${f1} × ${k} = ${inc}.`,
        `Tích mới là: ${oldProd} + ${inc} = ${newProd}.`,
        `Đáp số: ${newProd}`
      ],
      distractors: [oldProd + k, oldProd + f2 * k, newProd + f1, oldProd * k]
    });
  }

  // Export generators for QuestionExpander & PracticeGenerator
  window.SpecialMathGenerators = {
    'g2-so-hang-tong': genFindAddendSpecial,
    'g2-thay-doi-tong': genSumChange,
    'g2-hieu-so-bi-tru': genDiffAndChange,
    'g2-cau-tao-so': genDigitStructure,
    'g1-thanh-phan-thay-doi': genG1Special,
    'g3-thay-doi-tong-hieu-tich': genG3Special,
    generateTopicSet(key, count = 10) {
      const fn = this[key];
      if (!fn) return [];
      const out = [];
      const seen = new Set();
      let guard = 0;
      while (out.length < count && guard < count * 10) {
        guard++;
        const item = fn();
        if (!seen.has(item.q)) {
          seen.add(item.q);
          out.push(item);
        }
      }
      return out;
    },
    generateMixedGrade2Special(count = 10) {
      const fns = [genFindAddendSpecial, genSumChange, genDiffAndChange, genDigitStructure];
      const out = [];
      const seen = new Set();
      let guard = 0;
      while (out.length < count && guard < count * 10) {
        guard++;
        const item = fns[guard % fns.length]();
        if (!seen.has(item.q)) {
          seen.add(item.q);
          out.push(item);
        }
      }
      return out;
    }
  };

  // =========================================================
  // CÁC CHUYÊN ĐỀ HƯỚNG DẪN CHI TIẾT + BÀI TẬP MẪU & LUYỆN TẬP
  // =========================================================

  const g2SpecialLessons = [
    {
      id: 'adv-g2-so-hang-tong',
      grade: 2,
      subject: 'nangcao',
      subjectName: 'Toán Tư Duy',
      topicGroup: 'special-math',
      generatorKey: 'g2-so-hang-tong',
      source: 'Chuyên đề HSG • Dạng 1',
      isAdvanced: true,
      title: 'Dạng 1: Tìm Số hạng kết hợp Suy luận Số đặc biệt',
      desc: 'Hướng dẫn chi tiết cách giải bài toán tìm số hạng khi tổng hoặc số hạng kia ẩn dưới dạng số lớn nhất, bé nhất, tổng hai chữ số bằng k.',
      stars: 26,
      theory: [
        'Công thức phép cộng: Số hạng thứ nhất + Số hạng thứ hai = Tổng.',
        'Muốn tìm một số hạng chưa biết, ta lấy Tổng trừ đi số hạng đã biết.',
        'Với bài toán ẩn số (VD: "số nhỏ nhất có hai chữ số mà tổng hai chữ số bằng 7"), luôn giải mã từng số trước rồi mới thực hiện phép trừ.'
      ],
      tip: '💡 Mẹo tìm nhanh số nhỏ nhất có 2 chữ số có tổng chữ số bằng S: Chọn hàng chục = 1 (nếu S ≤ 10), còn nếu S > 10 thì chọn hàng đơn vị = 9 rồi lấy S − 9 ra hàng chục!',
      guide: {
        summary: 'Bài toán thường cho biết Tổng và một Số hạng dưới dạng "mô tả đặc điểm của số". Ta chỉ cần làm đúng 3 bước là chắc chắn đạt điểm tối đa!',
        rules: [
          { badge: 'Công thức gốc', title: 'Số hạng + Số hạng = Tổng', body: 'Muốn tìm số hạng chưa biết, ta lấy Tổng − Số hạng kia.' },
          { badge: 'Chiến thuật 3 bước', title: 'Giải mã → Viết phép tính → Kiểm tra', body: 'Bước 1: Tìm Tổng • Bước 2: Tìm Số hạng đã biết • Bước 3: Lấy Tổng trừ đi Số hạng đã biết.' },
          { badge: 'Số nhỏ nhất 2 chữ số (tổng = S)', title: 'Ưu tiên hàng chục nhỏ nhất', body: 'Nếu S ≤ 10: hàng chục là 1 (VD: S = 7 → 16). Nếu S > 10: hàng đơn vị là 9 (VD: S = 12 → 39).' },
          { badge: 'Số lớn nhất 2 chữ số (tổng = S)', title: 'Ưu tiên hàng chục lớn nhất', body: 'Nếu S ≤ 9: hàng đơn vị là 0 (VD: S = 7 → 70). Nếu S > 9: hàng chục là 9 (VD: S = 12 → 93).' }
        ],
        cheatSheet: {
          title: '📋 Bảng tra nhanh các số đặc biệt hay thi nhất',
          headers: ['Mô tả trong đề bài', 'Số cần tìm', 'Ghi chú nhanh'],
          rows: [
            ['Số bé nhất có 1 chữ số', '0', 'Có thể bằng 0'],
            ['Số bé nhất có 1 chữ số khác 0', '1', 'Đọc kỹ chữ "khác 0"!'],
            ['Số lớn nhất có 1 chữ số', '9', 'Hay kết hợp với số tròn chục'],
            ['Số bé nhất có 2 chữ số', '10', 'Cũng là số tròn chục bé nhất'],
            ['Số bé nhất có 2 chữ số giống nhau', '11', '1 và 1 giống nhau'],
            ['Số lớn nhất có 2 chữ số / khác nhau', '99 / 98', '98 có 2 chữ số khác nhau'],
            ['Số tròn chục lớn nhất có 2 chữ số', '90', 'Tận cùng là chữ số 0']
          ]
        },
        examples: [
          {
            label: 'Ví dụ 1 (Giống bài hay thi HSG)',
            problem: 'Tìm số hạng thứ hai, biết tổng là số nhỏ nhất có hai chữ số mà tổng hai chữ số của nó bằng 7, và số hạng thứ nhất là số bé nhất có một chữ số khác 0.',
            steps: [
              'Số nhỏ nhất có hai chữ số có tổng hai chữ số bằng 7 là: 16 (vì 1 + 6 = 7).',
              'Số bé nhất có một chữ số khác 0 là: 1.',
              'Số hạng thứ hai là: 16 − 1 = 15.'
            ],
            answer: '15'
          },
          {
            label: 'Ví dụ 2 (Kết hợp số tròn chục)',
            problem: 'Tìm số hạng thứ nhất, biết tổng là số tròn chục lớn nhất có hai chữ số và số hạng thứ hai là số lớn nhất có một chữ số.',
            steps: [
              'Số tròn chục lớn nhất có hai chữ số là: 90.',
              'Số lớn nhất có một chữ số là: 9.',
              'Số hạng thứ nhất là: 90 − 9 = 81.'
            ],
            answer: '81'
          },
          {
            label: 'Ví dụ 3 (Tổng chữ số lớn hơn 10)',
            problem: 'Tìm số hạng thứ hai, biết tổng là số lớn nhất có hai chữ số có tổng hai chữ số bằng 12, còn số hạng thứ nhất là số liền sau của 29.',
            steps: [
              'Số lớn nhất có hai chữ số có tổng hai chữ số bằng 12 là: 93 (chọn hàng chục là 9, hàng đơn vị là 12 − 9 = 3).',
              'Số liền sau của 29 là: 29 + 1 = 30.',
              'Số hạng thứ hai là: 93 − 30 = 63.'
            ],
            answer: '63'
          }
        ]
      },
      questions: [
        makeGuidedQuestion({
          q: 'Tìm số hạng thứ hai, biết tổng là số nhỏ nhất có hai chữ số mà tổng hai chữ số của nó bằng 7, và số hạng thứ nhất là số bé nhất có một chữ số khác 0.',
          ansVal: 15,
          hint: 'Số nhỏ nhất có 2 chữ số có tổng chữ số bằng 7 là 16 (1 + 6 = 7). Số bé nhất có 1 chữ số khác 0 là 1.',
          steps: [
            'Số nhỏ nhất có hai chữ số có tổng hai chữ số bằng 7 là: 16 (vì 1 + 6 = 7).',
            'Số bé nhất có một chữ số khác 0 là: 1.',
            'Số hạng thứ hai là: 16 − 1 = 15.',
            'Đáp số: 15'
          ],
          distractors: [16, 17, 14]
        }),
        makeGuidedQuestion({
          q: 'Tìm số hạng thứ nhất, biết tổng là số tròn chục lớn nhất có hai chữ số và số hạng thứ hai là số lớn nhất có một chữ số.',
          ansVal: 81,
          hint: 'Số tròn chục lớn nhất có 2 chữ số là 90; số lớn nhất có 1 chữ số là 9.',
          steps: [
            'Số tròn chục lớn nhất có hai chữ số là: 90.',
            'Số lớn nhất có một chữ số là: 9.',
            'Số hạng thứ nhất là: 90 − 9 = 81.',
            'Đáp số: 81'
          ],
          distractors: [99, 80, 89]
        }),
        makeGuidedQuestion({
          q: 'Tìm số hạng thứ hai, biết tổng là số nhỏ nhất có hai chữ số mà tổng hai chữ số của nó bằng 9, và số hạng thứ nhất là số lớn nhất có một chữ số.',
          ansVal: 9,
          hint: 'Số nhỏ nhất có 2 chữ số có tổng hai chữ số bằng 9 là 18 (1 + 8 = 9).',
          steps: [
            'Số nhỏ nhất có hai chữ số có tổng hai chữ số bằng 9 là: 18 (vì 1 + 8 = 9).',
            'Số lớn nhất có một chữ số là: 9.',
            'Số hạng thứ hai là: 18 − 9 = 9.',
            'Đáp số: 9'
          ],
          distractors: [27, 8, 10]
        }),
        makeGuidedQuestion({
          q: 'Tìm số hạng thứ nhất, biết tổng là số lớn nhất có hai chữ số khác nhau và số hạng thứ hai là số bé nhất có hai chữ số giống nhau.',
          ansVal: 87,
          hint: 'Số lớn nhất có 2 chữ số khác nhau là 98; số bé nhất có 2 chữ số giống nhau là 11.',
          steps: [
            'Số lớn nhất có hai chữ số khác nhau là: 98.',
            'Số bé nhất có hai chữ số giống nhau là: 11.',
            'Số hạng thứ nhất là: 98 − 11 = 87.',
            'Đáp số: 87'
          ],
          distractors: [88, 89, 77]
        }),
        makeGuidedQuestion({
          q: 'Tìm số hạng thứ hai, biết tổng là số nhỏ nhất có hai chữ số có tổng hai chữ số bằng 12 và số hạng thứ nhất là số bé nhất có hai chữ số.',
          ansVal: 29,
          hint: 'Với tổng chữ số = 12 (> 10), chọn hàng đơn vị = 9 → hàng chục = 12 − 9 = 3 → số 39.',
          steps: [
            'Số nhỏ nhất có hai chữ số có tổng hai chữ số bằng 12 là: 39 (vì 3 + 9 = 12).',
            'Số bé nhất có hai chữ số là: 10.',
            'Số hạng thứ hai là: 39 − 10 = 29.',
            'Đáp số: 29'
          ],
          distractors: [49, 30, 19]
        }),
        makeGuidedQuestion({
          q: 'Tìm số hạng thứ nhất, biết tổng là số lớn nhất có hai chữ số có tổng hai chữ số bằng 8 và số hạng thứ hai là số liền trước của 20.',
          ansVal: 61,
          hint: 'Số lớn nhất có 2 chữ số có tổng chữ số bằng 8 là 80; số liền trước của 20 là 19.',
          steps: [
            'Số lớn nhất có hai chữ số có tổng hai chữ số bằng 8 là: 80 (vì 8 + 0 = 8).',
            'Số liền trước của 20 là: 19.',
            'Số hạng thứ nhất là: 80 − 19 = 61.',
            'Đáp số: 61'
          ],
          distractors: [60, 59, 62]
        }),
        makeGuidedQuestion({
          q: 'Tìm số hạng thứ hai, biết tổng là số nhỏ nhất có hai chữ số có tổng hai chữ số bằng 14 và số hạng thứ nhất là số lớn nhất có một chữ số.',
          ansVal: 50,
          hint: 'Số nhỏ nhất có 2 chữ số có tổng chữ số bằng 14: hàng đơn vị là 9, hàng chục là 14 − 9 = 5 → số 59.',
          steps: [
            'Số nhỏ nhất có hai chữ số có tổng hai chữ số bằng 14 là: 59 (vì 5 + 9 = 14).',
            'Số lớn nhất có một chữ số là: 9.',
            'Số hạng thứ hai là: 59 − 9 = 50.',
            'Đáp số: 50'
          ],
          distractors: [68, 49, 51]
        }),
        makeGuidedQuestion({
          q: 'Tìm số hạng thứ nhất, biết tổng là số lớn nhất có hai chữ số và số hạng thứ hai là số nhỏ nhất có hai chữ số có tổng hai chữ số bằng 6.',
          ansVal: 84,
          hint: 'Số lớn nhất có 2 chữ số là 99; số nhỏ nhất có 2 chữ số có tổng chữ số bằng 6 là 15.',
          steps: [
            'Số lớn nhất có hai chữ số là: 99.',
            'Số nhỏ nhất có hai chữ số có tổng hai chữ số bằng 6 là: 15 (vì 1 + 5 = 6).',
            'Số hạng thứ nhất là: 99 − 15 = 84.',
            'Đáp số: 84'
          ],
          distractors: [85, 83, 74]
        }),
        makeGuidedQuestion({
          q: 'Tìm số hạng thứ hai, biết tổng là số liền sau của 54 và số hạng thứ nhất là số lớn nhất có hai chữ số có tổng hai chữ số bằng 4.',
          ansVal: 15,
          hint: 'Số liền sau của 54 là 55; số lớn nhất có 2 chữ số có tổng chữ số bằng 4 là 40.',
          steps: [
            'Số liền sau của 54 là: 55.',
            'Số lớn nhất có hai chữ số có tổng hai chữ số bằng 4 là: 40 (vì 4 + 0 = 4).',
            'Số hạng thứ hai là: 55 − 40 = 15.',
            'Đáp số: 15'
          ],
          distractors: [14, 25, 16]
        }),
        makeGuidedQuestion({
          q: 'Tìm số hạng thứ nhất, biết tổng là số lớn nhất có hai chữ số có tổng hai chữ số bằng 11 và số hạng thứ hai là số liền sau của 19.',
          ansVal: 72,
          hint: 'Số lớn nhất có 2 chữ số có tổng chữ số bằng 11 là 92; số liền sau của 19 là 20.',
          steps: [
            'Số lớn nhất có hai chữ số có tổng hai chữ số bằng 11 là: 92 (vì 9 + 2 = 11).',
            'Số liền sau của 19 là: 20.',
            'Số hạng thứ nhất là: 92 − 20 = 72.',
            'Đáp số: 72'
          ],
          distractors: [73, 71, 62]
        })
      ]
    },

    {
      id: 'adv-g2-thay-doi-tong',
      grade: 2,
      subject: 'nangcao',
      subjectName: 'Toán Tư Duy',
      topicGroup: 'special-math',
      generatorKey: 'g2-thay-doi-tong',
      source: 'Chuyên đề HSG • Dạng 2',
      isAdvanced: true,
      title: 'Dạng 2: Sự thay đổi của Tổng khi tăng / giảm Số hạng',
      desc: 'Nắm trọn quy tắc vàng khi tăng hoặc giảm một số hạng, cả hai số hạng, hoặc vừa tăng vừa giảm để tính nhanh tổng mới.',
      stars: 26,
      theory: [
        'Trong một phép cộng, nếu TĂNG một số hạng lên bao nhiêu đơn vị (giữ nguyên số hạng kia) thì TỔNG cũng TĂNG lên bấy nhiêu đơn vị.',
        'Trong một phép cộng, nếu GIẢM một số hạng đi bao nhiêu đơn vị (giữ nguyên số hạng kia) thì TỔNG cũng GIẢM đi bấy nhiêu đơn vị.',
        'Nếu tăng một số hạng thêm a và giảm số hạng kia đi đúng a thì Tổng KHÔNG ĐỔI!'
      ],
      tip: '💡 Quy tắc siêu dễ nhớ: Trong phép cộng, Số hạng và Tổng luôn đi CÙNG CHIỀU (tăng → cộng thêm, giảm → trừ bớt)!',
      guide: {
        summary: 'Không cần biết từng số hạng ban đầu bằng bao nhiêu! Chỉ cần xem các số hạng tăng hay giảm bao nhiêu đơn vị là tìm được ngay Tổng mới.',
        rules: [
          { badge: 'Trường hợp 1', title: 'Tăng 1 số hạng (+a)', body: 'Giữ nguyên số hạng kia → Tổng mới = Tổng cũ + a.' },
          { badge: 'Trường hợp 2', title: 'Giảm 1 số hạng (−a)', body: 'Giữ nguyên số hạng kia → Tổng mới = Tổng cũ − a.' },
          { badge: 'Trường hợp 3', title: 'Cùng tăng (+a, +b) hoặc Cùng giảm (−a, −b)', body: 'Cùng tăng: Tổng mới = Tổng cũ + a + b. Cùng giảm: Tổng mới = Tổng cũ − a − b.' },
          { badge: 'Trường hợp 4', title: 'Một tăng (+a), một giảm (−b)', body: 'Tổng mới = Tổng cũ + a − b. Đặc biệt nếu a = b thì Tổng KHÔNG ĐỔI!' }
        ],
        cheatSheet: {
          title: '📊 Bảng tóm tắt nhanh: Sự thay đổi của Tổng',
          headers: ['Thay đổi ở Số hạng', 'Ảnh hưởng đến Tổng', 'Công thức tính nhanh'],
          rows: [
            ['Tăng 1 số hạng thêm a', 'Tổng tăng thêm a', 'Tổng cũ + a'],
            ['Giảm 1 số hạng đi a', 'Tổng giảm đi a', 'Tổng cũ − a'],
            ['Tăng SH1 thêm a, tăng SH2 thêm b', 'Tổng tăng thêm (a + b)', 'Tổng cũ + a + b'],
            ['Giảm SH1 đi a, giảm SH2 đi b', 'Tổng giảm đi (a + b)', 'Tổng cũ − a − b'],
            ['Tăng SH1 thêm a, giảm SH2 đi b', 'Cộng a rồi trừ b', 'Tổng cũ + a − b'],
            ['Tăng SH1 thêm a, giảm SH2 đi a', 'Tổng KHÔNG ĐỔI', 'Vẫn bằng Tổng cũ']
          ]
        },
        examples: [
          {
            label: 'Ví dụ 1 (Tăng một số hạng)',
            problem: 'Trong một phép cộng có tổng bằng 45. Nếu giữ nguyên số hạng thứ nhất và tăng số hạng thứ hai lên 7 đơn vị thì tổng mới bằng bao nhiêu?',
            steps: [
              'Trong một phép cộng, nếu tăng số hạng thứ hai lên 7 đơn vị thì tổng tăng 7 đơn vị.',
              'Tổng mới là: 45 + 7 = 52.'
            ],
            answer: '52'
          },
          {
            label: 'Ví dụ 2 (Giảm một số hạng)',
            problem: 'Trong một phép cộng có tổng bằng 72. Nếu giảm số hạng thứ nhất đi 6 đơn vị và giữ nguyên số hạng thứ hai thì tổng mới bằng bao nhiêu?',
            steps: [
              'Trong một phép cộng, nếu giảm số hạng thứ nhất đi 6 đơn vị thì tổng giảm 6 đơn vị.',
              'Tổng mới là: 72 − 6 = 66.'
            ],
            answer: '66'
          },
          {
            label: 'Ví dụ 3 (Nâng cao – Đổi cả 2 số hạng)',
            problem: 'Trong một phép cộng có tổng bằng 58. Nếu tăng số hạng thứ nhất thêm 12 đơn vị và giảm số hạng thứ hai đi 5 đơn vị thì tổng mới bằng bao nhiêu?',
            steps: [
              'Tăng số hạng thứ nhất thêm 12 đơn vị thì tổng tăng thêm 12 đơn vị.',
              'Giảm số hạng thứ hai đi 5 đơn vị thì tổng giảm đi 5 đơn vị.',
              'Tổng mới là: 58 + 12 − 5 = 65.'
            ],
            answer: '65'
          }
        ]
      },
      questions: [
        makeGuidedQuestion({
          q: 'Trong một phép cộng có tổng bằng 45. Nếu giữ nguyên số hạng thứ nhất và tăng số hạng thứ hai lên 7 đơn vị thì tổng mới bằng bao nhiêu?',
          ansVal: 52,
          hint: 'Tăng một số hạng lên 7 đơn vị (giữ nguyên số hạng kia) thì tổng cũng tăng thêm 7 đơn vị.',
          steps: [
            'Trong một phép cộng, nếu tăng số hạng thứ hai lên 7 đơn vị thì tổng tăng 7 đơn vị.',
            'Tổng mới là: 45 + 7 = 52.',
            'Đáp số: 52'
          ],
          distractors: [38, 53, 51]
        }),
        makeGuidedQuestion({
          q: 'Trong một phép cộng có tổng bằng 72. Nếu giảm số hạng thứ nhất đi 6 đơn vị và giữ nguyên số hạng thứ hai thì tổng mới bằng bao nhiêu?',
          ansVal: 66,
          hint: 'Giảm số hạng thứ nhất đi 6 đơn vị (giữ nguyên số hạng kia) thì tổng giảm đi 6 đơn vị.',
          steps: [
            'Trong một phép cộng, nếu giảm số hạng thứ nhất đi 6 đơn vị thì tổng giảm 6 đơn vị.',
            'Tổng mới là: 72 − 6 = 66.',
            'Đáp số: 66'
          ],
          distractors: [78, 65, 67]
        }),
        makeGuidedQuestion({
          q: 'Trong một phép cộng có tổng bằng 36. Nếu tăng số hạng thứ nhất thêm 8 đơn vị và tăng số hạng thứ hai thêm 5 đơn vị thì tổng mới bằng bao nhiêu?',
          ansVal: 49,
          hint: 'Cả hai số hạng đều tăng nên tổng tăng thêm: 8 + 5 = 13 đơn vị.',
          steps: [
            'Cả hai số hạng tăng thêm tổng cộng: 8 + 5 = 13 (đơn vị).',
            'Tổng mới là: 36 + 13 = 49.',
            'Đáp số: 49'
          ],
          distractors: [44, 41, 39]
        }),
        makeGuidedQuestion({
          q: 'Trong một phép cộng có tổng bằng 64. Nếu giảm số hạng thứ nhất đi 9 đơn vị và giảm số hạng thứ hai đi 4 đơn vị thì tổng mới bằng bao nhiêu?',
          ansVal: 51,
          hint: 'Cả hai số hạng cùng giảm nên tổng giảm đi: 9 + 4 = 13 đơn vị.',
          steps: [
            'Tổng số đơn vị bị giảm là: 9 + 4 = 13 (đơn vị).',
            'Tổng mới là: 64 − 13 = 51.',
            'Đáp số: 51'
          ],
          distractors: [55, 59, 77]
        }),
        makeGuidedQuestion({
          q: 'Trong một phép cộng có tổng bằng 58. Nếu tăng số hạng thứ nhất thêm 12 đơn vị và giảm số hạng thứ hai đi 5 đơn vị thì tổng mới bằng bao nhiêu?',
          ansVal: 65,
          hint: 'Tăng 12 rồi giảm 5 nghĩa là tổng tăng thêm: 12 − 5 = 7 đơn vị.',
          steps: [
            'Tăng số hạng thứ nhất 12 và giảm số hạng thứ hai 5 nên tổng tăng thêm: 12 − 5 = 7 (đơn vị).',
            'Tổng mới là: 58 + 7 = 65.',
            'Đáp số: 65'
          ],
          distractors: [75, 51, 63]
        }),
        makeGuidedQuestion({
          q: 'Trong một phép cộng có tổng bằng 83. Nếu tăng số hạng thứ nhất thêm 9 đơn vị và giảm số hạng thứ hai đi 9 đơn vị thì tổng mới bằng bao nhiêu?',
          ansVal: 83,
          hint: 'Tăng số này 9 và giảm số kia 9 thì phần tăng và phần giảm bù trừ hết cho nhau!',
          steps: [
            'Số hạng thứ nhất tăng 9 đơn vị, số hạng thứ hai giảm đúng 9 đơn vị nên tổng KHÔNG ĐỔI.',
            'Vậy tổng mới vẫn là: 83.',
            'Đáp số: 83'
          ],
          distractors: [92, 74, 101]
        }),
        makeGuidedQuestion({
          q: 'Trong một phép cộng có tổng bằng 50. Nếu giảm số hạng thứ nhất đi 14 đơn vị và tăng số hạng thứ hai thêm 6 đơn vị thì tổng mới bằng bao nhiêu?',
          ansVal: 42,
          hint: 'Giảm 14 rồi tăng 6 thì tổng bị giảm: 14 − 6 = 8 đơn vị.',
          steps: [
            'Giảm 14 và tăng 6 nên tổng mới giảm đi: 14 − 6 = 8 (đơn vị).',
            'Tổng mới là: 50 − 8 = 42.',
            'Đáp số: 42'
          ],
          distractors: [58, 30, 44]
        }),
        makeGuidedQuestion({
          q: 'Trong một phép cộng, nếu tăng số hạng thứ nhất thêm 10 đơn vị thì phải GIẢM số hạng thứ hai đi bao nhiêu đơn vị để tổng không thay đổi?',
          ansVal: 10,
          unit: 'đơn vị',
          hint: 'Để tổng không đổi, số hạng này tăng bao nhiêu thì số hạng kia phải giảm đi bấy nhiêu.',
          steps: [
            'Để tổng không thay đổi, khi tăng số hạng thứ nhất thêm 10 đơn vị thì phải giảm số hạng thứ hai đi đúng 10 đơn vị.',
            'Đáp số: 10 đơn vị'
          ],
          distractors: [5, 20, 0]
        }),
        makeGuidedQuestion({
          q: 'Trong một phép cộng có tổng bằng 29. Nếu mỗi số hạng đều tăng thêm 7 đơn vị thì tổng mới bằng bao nhiêu?',
          ansVal: 43,
          hint: 'Chú ý chữ "mỗi số hạng"! Có 2 số hạng, mỗi số tăng 7 nên tổng tăng thêm 7 + 7 = 14.',
          steps: [
            'Mỗi số hạng tăng thêm 7 đơn vị nên cả 2 số hạng tăng thêm: 7 + 7 = 14 (đơn vị).',
            'Tổng mới là: 29 + 14 = 43.',
            'Đáp số: 43'
          ],
          distractors: [36, 42, 44]
        }),
        makeGuidedQuestion({
          q: 'Một phép cộng có tổng bằng 67. Nếu giữ nguyên số hạng thứ hai và giảm số hạng thứ nhất đi 19 đơn vị thì tổng mới bằng bao nhiêu?',
          ansVal: 48,
          hint: 'Lấy tổng cũ trừ đi 19 đơn vị: 67 − 19.',
          steps: [
            'Giảm số hạng thứ nhất đi 19 đơn vị và giữ nguyên số hạng thứ hai thì tổng giảm đi 19 đơn vị.',
            'Tổng mới là: 67 − 19 = 48.',
            'Đáp số: 48'
          ],
          distractors: [86, 58, 49]
        })
      ]
    },

    {
      id: 'adv-g2-hieu-so-bi-tru',
      grade: 2,
      subject: 'nangcao',
      subjectName: 'Toán Tư Duy',
      topicGroup: 'special-math',
      generatorKey: 'g2-hieu-so-bi-tru',
      source: 'Chuyên đề HSG • Dạng 3',
      isAdvanced: true,
      title: 'Dạng 3: Tìm Số bị trừ – Số trừ & Sự thay đổi của Hiệu',
      desc: 'Chinh phục dạng toán rất hay nhầm của học sinh Lớp 2: quy tắc CÙNG CHIỀU với Số bị trừ, NGƯỢC CHIỀU với Số trừ và bài toán ẩn số đặc biệt.',
      stars: 28,
      theory: [
        'Công thức phép trừ: Số bị trừ − Số trừ = Hiệu ⇒ Số bị trừ = Hiệu + Số trừ; Số trừ = Số bị trừ − Hiệu.',
        'Số bị trừ và Hiệu đi CÙNG CHIỀU: Tăng/giảm Số bị trừ bao nhiêu thì Hiệu tăng/giảm bấy nhiêu.',
        'Số trừ và Hiệu đi NGƯỢC CHIỀU: Tăng Số trừ thì Hiệu GIẢM; Giảm Số trừ thì Hiệu TĂNG!',
        'Cùng tăng (hoặc cùng giảm) cả Số bị trừ và Số trừ một số như nhau thì Hiệu KHÔNG ĐỔI.'
      ],
      tip: '💡 Thần chú không bao giờ nhầm: "Bị trừ CÙNG chiều – Số trừ NGƯỢC chiều – Cùng tăng/giảm thì Hiệu ĐỨNG YÊN!"',
      guide: {
        summary: 'Hãy tưởng tượng: Số bị trừ là số kẹo em có, Số trừ là số kẹo em cho bạn, Hiệu là số kẹo còn lại. Cho bạn NHIỀU hơn (tăng số trừ) → mình còn ÍT hơn (hiệu giảm)!',
        rules: [
          { badge: 'Công thức tìm thành phần', title: 'SBT = Hiệu + ST • ST = SBT − Hiệu', body: 'Nhớ phân biệt rõ: Số bị trừ luôn là số LỚN NHẤT trong phép trừ (dùng phép cộng để tìm).' },
          { badge: 'CÙNG CHIỀU', title: 'Đổi Số bị trừ (giữ nguyên Số trừ)', body: 'SBT tăng a → Hiệu TĂNG a. SBT giảm a → Hiệu GIẢM a.' },
          { badge: 'NGƯỢC CHIỀU ⚠️', title: 'Đổi Số trừ (giữ nguyên Số bị trừ)', body: 'ST tăng b → Hiệu GIẢM b. ST giảm b → Hiệu TĂNG b.' },
          { badge: 'HIỆU KHÔNG ĐỔI', title: 'Cùng tăng hoặc cùng giảm k đơn vị', body: 'Cả SBT và ST cùng tăng k (hoặc cùng giảm k) → Hiệu mới VẪN BẰNG Hiệu cũ!' }
        ],
        cheatSheet: {
          title: '⚖️ Bảng so sánh: Sự thay đổi của Hiệu',
          headers: ['Thay đổi trong phép trừ', 'Hiệu thay đổi thế nào?', 'Phép tính Hiệu mới'],
          rows: [
            ['Tăng Số bị trừ thêm a', 'Hiệu TĂNG thêm a', 'Hiệu cũ + a'],
            ['Giảm Số bị trừ đi a', 'Hiệu GIẢM đi a', 'Hiệu cũ − a'],
            ['Tăng Số trừ thêm b', 'Hiệu GIẢM đi b (Ngược!)', 'Hiệu cũ − b'],
            ['Giảm Số trừ đi b', 'Hiệu TĂNG thêm b (Ngược!)', 'Hiệu cũ + b'],
            ['Cùng tăng (hoặc cùng giảm) cả 2 số đi k', 'Hiệu KHÔNG ĐỔI', 'Vẫn bằng Hiệu cũ'],
            ['Tăng SBT thêm a, giảm ST đi b', 'Hiệu TĂNG thêm (a + b)', 'Hiệu cũ + a + b']
          ]
        },
        examples: [
          {
            label: 'Ví dụ 1 (Bẫy hay gặp: Tăng Số trừ)',
            problem: 'Trong một phép trừ có hiệu bằng 54. Nếu giữ nguyên số bị trừ và tăng số trừ thêm 8 đơn vị thì hiệu mới bằng bao nhiêu?',
            steps: [
              'Trong phép trừ, nếu giữ nguyên số bị trừ và tăng số trừ thêm 8 đơn vị thì hiệu GIẢM đi 8 đơn vị.',
              'Hiệu mới là: 54 − 8 = 46.'
            ],
            answer: '46'
          },
          {
            label: 'Ví dụ 2 (Cùng tăng cả hai số)',
            problem: 'Trong một phép trừ có hiệu bằng 39. Nếu cùng tăng cả số bị trừ và số trừ thêm 15 đơn vị thì hiệu mới bằng bao nhiêu?',
            steps: [
              'Khi cùng tăng cả số bị trừ và số trừ đi cùng 15 đơn vị thì hiệu không thay đổi.',
              'Vậy hiệu mới vẫn bằng 39.'
            ],
            answer: '39'
          },
          {
            label: 'Ví dụ 3 (Tìm số bị trừ kết hợp số đặc biệt)',
            problem: 'Tìm số bị trừ, biết số trừ là số nhỏ nhất có hai chữ số có tổng hai chữ số bằng 8 và hiệu là số lớn nhất có một chữ số.',
            steps: [
              'Số nhỏ nhất có hai chữ số có tổng hai chữ số bằng 8 là: 17 (vì 1 + 7 = 8).',
              'Số lớn nhất có một chữ số là: 9.',
              'Số bị trừ là: 9 + 17 = 26.'
            ],
            answer: '26'
          }
        ]
      },
      questions: [
        makeGuidedQuestion({
          q: 'Trong một phép trừ có hiệu bằng 54. Nếu giữ nguyên số bị trừ và tăng số trừ thêm 8 đơn vị thì hiệu mới bằng bao nhiêu?',
          ansVal: 46,
          hint: 'Chú ý ngược chiều! Tăng số trừ thêm 8 đơn vị thì hiệu GIẢM đi 8 đơn vị.',
          steps: [
            'Giữ nguyên số bị trừ và tăng số trừ thêm 8 đơn vị thì hiệu giảm đi 8 đơn vị.',
            'Hiệu mới là: 54 − 8 = 46.',
            'Đáp số: 46'
          ],
          distractors: [62, 54, 48]
        }),
        makeGuidedQuestion({
          q: 'Trong một phép trừ có hiệu bằng 42. Nếu giữ nguyên số bị trừ và giảm số trừ đi 9 đơn vị thì hiệu mới bằng bao nhiêu?',
          ansVal: 51,
          hint: 'Giảm số trừ đi 9 đơn vị (bớt trừ đi 9) thì hiệu TĂNG thêm 9 đơn vị!',
          steps: [
            'Giữ nguyên số bị trừ và giảm số trừ đi 9 đơn vị thì hiệu tăng thêm 9 đơn vị.',
            'Hiệu mới là: 42 + 9 = 51.',
            'Đáp số: 51'
          ],
          distractors: [33, 42, 50]
        }),
        makeGuidedQuestion({
          q: 'Trong một phép trừ có hiệu bằng 63. Nếu tăng số bị trừ thêm 7 đơn vị và giữ nguyên số trừ thì hiệu mới bằng bao nhiêu?',
          ansVal: 70,
          hint: 'Số bị trừ và hiệu thay đổi cùng chiều: số bị trừ tăng 7 thì hiệu tăng 7.',
          steps: [
            'Tăng số bị trừ thêm 7 đơn vị và giữ nguyên số trừ thì hiệu tăng thêm 7 đơn vị.',
            'Hiệu mới là: 63 + 7 = 70.',
            'Đáp số: 70'
          ],
          distractors: [56, 69, 71]
        }),
        makeGuidedQuestion({
          q: 'Trong một phép trừ có hiệu bằng 47. Nếu cùng tăng cả số bị trừ và số trừ thêm 12 đơn vị thì hiệu mới bằng bao nhiêu?',
          ansVal: 47,
          hint: 'Cùng tăng cả số bị trừ và số trừ đi cùng một số thì hiệu KHÔNG ĐỔI!',
          steps: [
            'Khi cùng tăng cả số bị trừ và số trừ thêm 12 đơn vị thì hiệu không thay đổi.',
            'Vậy hiệu mới vẫn là: 47.',
            'Đáp số: 47'
          ],
          distractors: [59, 35, 71]
        }),
        makeGuidedQuestion({
          q: 'Trong một phép trừ có hiệu bằng 35. Nếu tăng số bị trừ thêm 10 đơn vị và giảm số trừ đi 5 đơn vị thì hiệu mới bằng bao nhiêu?',
          ansVal: 50,
          hint: 'Tăng số bị trừ làm hiệu tăng 10; giảm số trừ cũng làm hiệu tăng thêm 5 nữa!',
          steps: [
            'Tăng số bị trừ thêm 10 đơn vị → hiệu tăng 10 đơn vị.',
            'Giảm số trừ đi 5 đơn vị → hiệu tăng thêm 5 đơn vị nữa.',
            'Hiệu mới là: 35 + 10 + 5 = 50.',
            'Đáp số: 50'
          ],
          distractors: [40, 30, 45]
        }),
        makeGuidedQuestion({
          q: 'Tìm số bị trừ, biết số trừ là số nhỏ nhất có hai chữ số có tổng hai chữ số bằng 8 và hiệu là số lớn nhất có một chữ số.',
          ansVal: 26,
          hint: 'Số trừ là 17, hiệu là 9. Muốn tìm số bị trừ ta lấy Hiệu + Số trừ.',
          steps: [
            'Số nhỏ nhất có hai chữ số có tổng hai chữ số bằng 8 là: 17 (vì 1 + 7 = 8).',
            'Số lớn nhất có một chữ số là: 9.',
            'Số bị trừ là: 9 + 17 = 26.',
            'Đáp số: 26'
          ],
          distractors: [8, 25, 27]
        }),
        makeGuidedQuestion({
          q: 'Tìm số trừ, biết số bị trừ là số lớn nhất có hai chữ số có tổng hai chữ số bằng 10 và hiệu là số bé nhất có hai chữ số giống nhau.',
          ansVal: 80,
          hint: 'Số bị trừ là 91 (9 + 1 = 10), hiệu là 11. Số trừ = Số bị trừ − Hiệu.',
          steps: [
            'Số lớn nhất có hai chữ số có tổng hai chữ số bằng 10 là: 91 (vì 9 + 1 = 10).',
            'Số bé nhất có hai chữ số giống nhau là: 11.',
            'Số trừ là: 91 − 11 = 80.',
            'Đáp số: 80'
          ],
          distractors: [79, 81, 102]
        }),
        makeGuidedQuestion({
          q: 'Trong một phép trừ có hiệu bằng 68. Nếu giảm số bị trừ đi 9 đơn vị và tăng số trừ thêm 6 đơn vị thì hiệu mới bằng bao nhiêu?',
          ansVal: 53,
          hint: 'Giảm số bị trừ làm hiệu giảm 9; tăng số trừ cũng làm hiệu giảm thêm 6 nữa!',
          steps: [
            'Giảm số bị trừ đi 9 đơn vị → hiệu giảm đi 9 đơn vị.',
            'Tăng số trừ thêm 6 đơn vị → hiệu giảm đi 6 đơn vị nữa.',
            'Hiệu mới là: 68 − 9 − 6 = 53.',
            'Đáp số: 53'
          ],
          distractors: [65, 71, 83]
        }),
        makeGuidedQuestion({
          q: 'Trong một phép trừ có hiệu bằng 74. Nếu cùng giảm cả số bị trừ và số trừ đi 16 đơn vị thì hiệu mới bằng bao nhiêu?',
          ansVal: 74,
          hint: 'Cùng giảm cả số bị trừ và số trừ đi 16 đơn vị thì hiệu KHÔNG THAY ĐỔI!',
          steps: [
            'Cùng giảm cả số bị trừ và số trừ đi 16 đơn vị thì hiệu không thay đổi.',
            'Vậy hiệu mới vẫn là: 74.',
            'Đáp số: 74'
          ],
          distractors: [58, 42, 90]
        }),
        makeGuidedQuestion({
          q: 'Tìm số bị trừ, biết hiệu là số tròn chục bé nhất có hai chữ số và số trừ là số lớn nhất có hai chữ số có tổng hai chữ số bằng 5.',
          ansVal: 60,
          hint: 'Hiệu là 10, số trừ là 50 (5 + 0 = 5). Số bị trừ = 10 + 50.',
          steps: [
            'Số tròn chục bé nhất có hai chữ số là: 10.',
            'Số lớn nhất có hai chữ số có tổng hai chữ số bằng 5 là: 50 (vì 5 + 0 = 5).',
            'Số bị trừ là: 10 + 50 = 60.',
            'Đáp số: 60'
          ],
          distractors: [40, 55, 65]
        })
      ]
    },

    {
      id: 'adv-g2-cau-tao-so',
      grade: 2,
      subject: 'nangcao',
      subjectName: 'Toán Tư Duy',
      topicGroup: 'special-math',
      generatorKey: 'g2-cau-tao-so',
      source: 'Chuyên đề HSG • Dạng 4',
      isAdvanced: true,
      title: 'Dạng 4: Cấu tạo Số có hai chữ số (Tổng & Hiệu chữ số)',
      desc: 'Rèn kỹ năng tìm nhanh số lớn nhất, số nhỏ nhất có 2 chữ số theo tổng/hiệu chữ số, đổi chỗ chữ số và ghép số thông minh.',
      stars: 26,
      theory: [
        'Số có hai chữ số có dạng ab (với chữ số hàng chục a từ 1 đến 9, chữ số hàng đơn vị b từ 0 đến 9).',
        'Để số nhỏ nhất: chọn hàng chục NHỎ NHẤT có thể (nhưng khác 0).',
        'Để số lớn nhất: chọn hàng chục LỚN NHẤT có thể (tối đa là 9).'
      ],
      tip: '💡 Luôn kiểm tra lại 2 điều kiện sau khi tìm ra số: (1) Đủ hai chữ số chưa? (2) Tổng/hiệu hai chữ số có đúng đề bài không?',
      guide: {
        summary: 'Nắm vững kỹ năng tìm số theo tổng/hiệu hai chữ số giúp em giải vèo vèo cả Dạng 1, Dạng 3 và các bài thi Violympic, Trạng Nguyên Toán!',
        rules: [
          { badge: 'Quy tắc 1', title: 'Tìm số nhỏ nhất có tổng chữ số = S', body: 'Thử hàng chục = 1 trước. Nếu b = S − 1 ≤ 9 thì xong! Nếu lớn hơn 9 thì đặt b = 9 rồi lấy a = S − 9.' },
          { badge: 'Quy tắc 2', title: 'Tìm số lớn nhất có tổng chữ số = S', body: 'Nếu S ≤ 9: đặt a = S, b = 0. Nếu S > 9: đặt a = 9, b = S − 9.' },
          { badge: 'Quy tắc 3', title: 'Biết hiệu hai chữ số = d', body: 'Số lớn nhất: chọn a = 9 → b = 9 − d. Số nhỏ nhất: chọn a = 1 → b = 1 + d (với d ≤ 8).' },
          { badge: 'Quy tắc 4', title: 'Đổi chỗ hai chữ số', body: 'Số ab đổi chỗ thành ba. Hiệu của chúng luôn chia hết cho 9 (VD: 72 − 27 = 45).' }
        ],
        cheatSheet: {
          title: '🔢 Ví dụ mẫu: Tìm số có 2 chữ số theo Tổng hai chữ số (S)',
          headers: ['Tổng 2 chữ số (S)', 'Số NHỎ NHẤT', 'Số LỚN NHẤT'],
          rows: [
            ['S = 5', '14 (1 + 4 = 5)', '50 (5 + 0 = 5)'],
            ['S = 7', '16 (1 + 6 = 7)', '70 (7 + 0 = 7)'],
            ['S = 10', '19 (1 + 9 = 10)', '91 (9 + 1 = 10)'],
            ['S = 12', '39 (3 + 9 = 12)', '93 (9 + 3 = 12)'],
            ['S = 15', '69 (6 + 9 = 15)', '96 (9 + 6 = 15)']
          ]
        },
        examples: [
          {
            label: 'Ví dụ 1 (Tổng hai chữ số = 13)',
            problem: 'Tìm số nhỏ nhất và số lớn nhất có hai chữ số mà tổng hai chữ số của nó bằng 13.',
            steps: [
              'Tìm số nhỏ nhất: vì 13 > 10 nên ta chọn chữ số hàng đơn vị lớn nhất là 9 → hàng chục là 13 − 9 = 4 ⇒ Số nhỏ nhất là 49.',
              'Tìm số lớn nhất: ta chọn chữ số hàng chục lớn nhất là 9 → hàng đơn vị là 13 − 9 = 4 ⇒ Số lớn nhất là 94.'
            ],
            answer: 'Nhỏ nhất: 49 • Lớn nhất: 94'
          },
          {
            label: 'Ví dụ 2 (Hiệu hai chữ số bằng 5)',
            problem: 'Tìm số nhỏ nhất có hai chữ số mà hiệu hai chữ số của nó bằng 5.',
            steps: [
              'Để được số nhỏ nhất, chọn chữ số hàng chục nhỏ nhất là 1.',
              'Để hiệu hai chữ số bằng 5, chữ số hàng đơn vị là: 1 + 5 = 6 (vì 6 − 1 = 5).',
              'Vậy số cần tìm là 16.'
            ],
            answer: '16'
          }
        ]
      },
      questions: [
        makeGuidedQuestion({
          q: 'Tìm số nhỏ nhất có hai chữ số mà tổng hai chữ số của nó bằng 13.',
          ansVal: 49,
          hint: 'Vì 13 > 10 nên chọn chữ số hàng đơn vị bằng 9, hàng chục = 13 − 9.',
          steps: [
            'Để số nhỏ nhất, ta chọn chữ số hàng đơn vị lớn nhất là 9.',
            'Chữ số hàng chục là: 13 − 9 = 4.',
            'Vậy số cần tìm là: 49.',
            'Đáp số: 49'
          ],
          distractors: [94, 58, 39]
        }),
        makeGuidedQuestion({
          q: 'Tìm số lớn nhất có hai chữ số mà tổng hai chữ số của nó bằng 14.',
          ansVal: 95,
          hint: 'Để số lớn nhất, chọn chữ số hàng chục là 9, hàng đơn vị = 14 − 9.',
          steps: [
            'Để số lớn nhất, chọn chữ số hàng chục là 9.',
            'Chữ số hàng đơn vị là: 14 − 9 = 5.',
            'Vậy số cần tìm là: 95.',
            'Đáp số: 95'
          ],
          distractors: [59, 86, 94]
        }),
        makeGuidedQuestion({
          q: 'Tìm số nhỏ nhất có hai chữ số mà hiệu hai chữ số của nó bằng 6.',
          ansVal: 17,
          hint: 'Chọn chữ số hàng chục là 1, rồi tìm chữ số hàng đơn vị sao cho hiệu với 1 bằng 6.',
          steps: [
            'Chọn chữ số hàng chục nhỏ nhất là 1.',
            'Chữ số hàng đơn vị là: 1 + 6 = 7 (vì 7 − 1 = 6).',
            'Vậy số cần tìm là: 17.',
            'Đáp số: 17'
          ],
          distractors: [60, 71, 28]
        }),
        makeGuidedQuestion({
          q: 'Tìm số lớn nhất có hai chữ số mà hiệu hai chữ số của nó bằng 4.',
          ansVal: 95,
          hint: 'Chọn chữ số hàng chục lớn nhất là 9, hàng đơn vị là 9 − 4.',
          steps: [
            'Chọn chữ số hàng chục lớn nhất là 9.',
            'Chữ số hàng đơn vị là: 9 − 4 = 5 (vì 9 − 5 = 4).',
            'Vậy số cần tìm là: 95.',
            'Đáp số: 95'
          ],
          distractors: [59, 84, 94]
        }),
        makeGuidedQuestion({
          q: 'Tính hiệu giữa số lớn nhất và số nhỏ nhất có hai chữ số mà tổng hai chữ số của mỗi số đều bằng 7.',
          ansVal: 54,
          hint: 'Số lớn nhất có tổng chữ số bằng 7 là 70; số nhỏ nhất là 16.',
          steps: [
            'Số lớn nhất có hai chữ số có tổng hai chữ số bằng 7 là: 70.',
            'Số nhỏ nhất có hai chữ số có tổng hai chữ số bằng 7 là: 16.',
            'Hiệu của hai số là: 70 − 16 = 54.',
            'Đáp số: 54'
          ],
          distractors: [86, 64, 45]
        }),
        makeGuidedQuestion({
          q: 'Có tất cả bao nhiêu số có hai chữ số mà tổng hai chữ số của nó bằng 5?',
          ansVal: 5,
          unit: 'số',
          hint: 'Liệt kê lần lượt theo hàng chục từ 1 đến 5: 14, 23, ...',
          steps: [
            'Các số có hai chữ số có tổng hai chữ số bằng 5 là: 14, 23, 32, 41, 50.',
            'Đếm được tất cả 5 số.',
            'Đáp số: 5 số'
          ],
          distractors: [4, 6, 3]
        }),
        makeGuidedQuestion({
          q: 'Cho số 72. Nếu đổi chỗ hai chữ số của số 72 ta được số mới. Hỏi số ban đầu lớn hơn số mới bao nhiêu đơn vị?',
          ansVal: 45,
          unit: 'đơn vị',
          hint: 'Đổi chỗ 72 ta được 27. Tính 72 − 27.',
          steps: [
            'Đổi chỗ hai chữ số của 72 ta được số mới là: 27.',
            'Số ban đầu lớn hơn số mới là: 72 − 27 = 45 (đơn vị).',
            'Đáp số: 45 đơn vị'
          ],
          distractors: [55, 35, 99]
        }),
        makeGuidedQuestion({
          q: 'Số chẵn lớn nhất có hai chữ số mà tổng hai chữ số của nó bằng 11 là số nào?',
          ansVal: 92,
          hint: 'Số chẵn có hàng đơn vị là 0, 2, 4, 6, 8. Thử hàng chục = 9 → hàng đơn vị = 2 (số chẵn!).',
          steps: [
            'Thử chữ số hàng chục lớn nhất là 9 → chữ số hàng đơn vị là: 11 − 9 = 2.',
            'Vì 2 là chữ số chẵn nên 92 là số chẵn lớn nhất thỏa mãn đề bài.',
            'Đáp số: 92'
          ],
          distractors: [83, 74, 29]
        }),
        makeGuidedQuestion({
          q: 'Tìm số lẻ nhỏ nhất có hai chữ số mà tổng hai chữ số của nó bằng 8.',
          ansVal: 17,
          hint: 'Thử hàng chục nhỏ nhất là 1 → hàng đơn vị là 7 (số lẻ!).',
          steps: [
            'Chọn chữ số hàng chục nhỏ nhất là 1 → chữ số hàng đơn vị là 8 − 1 = 7.',
            'Vì 7 là chữ số lẻ nên 17 là số lẻ nhỏ nhất thỏa mãn đề bài.',
            'Đáp số: 17'
          ],
          distractors: [26, 35, 71]
        }),
        makeGuidedQuestion({
          q: 'Số có hai chữ số mà chữ số hàng chục là 6, chữ số hàng đơn vị bé hơn chữ số hàng chục 4 đơn vị là số nào?',
          ansVal: 62,
          hint: 'Hàng chục là 6, hàng đơn vị là 6 − 4 = 2.',
          steps: [
            'Chữ số hàng chục là: 6.',
            'Chữ số hàng đơn vị là: 6 − 4 = 2.',
            'Vậy số cần tìm là: 62.',
            'Đáp số: 62'
          ],
          distractors: [26, 64, 46]
        })
      ]
    }
  ];

  const g1SpecialLesson = {
    id: 'adv-g1-thanh-phan-thay-doi',
    grade: 1,
    subject: 'nangcao',
    subjectName: 'Toán Tư Duy',
    topicGroup: 'special-math',
    generatorKey: 'g1-thanh-phan-thay-doi',
    source: 'Chuyên đề HSG • Lớp 1',
    isAdvanced: true,
    title: 'Tìm Số hạng & Sự thay đổi của Tổng (Khởi đầu Lớp 1)',
    desc: 'Làm quen dạng toán tư duy: tìm số đặc biệt có 1–2 chữ số, tìm số hạng còn thiếu và tăng/giảm một số hạng.',
    stars: 24,
    theory: [
      'Số bé nhất có 1 chữ số là 0; số bé nhất có 1 chữ số khác 0 là 1; số lớn nhất có 1 chữ số là 9.',
      'Số bé nhất có 2 chữ số là 10; số bé nhất có 2 chữ số giống nhau là 11.',
      'Trong phép cộng: nếu tăng một số hạng thêm mấy đơn vị thì tổng cũng tăng thêm bấy nhiêu đơn vị!'
    ],
    tip: '💡 Bé hãy nhớ: Tăng số hạng → Tổng tăng (+); Giảm số hạng → Tổng giảm (−)!',
    guide: {
      summary: 'Chuyên đề bước đệm cực hay giúp học sinh Lớp 1 rèn tư duy suy luận số và tính nhanh không cần biết từng số hạng.',
      rules: [
        { badge: 'Số đặc biệt Lớp 1', title: '1 • 9 • 10 • 11 • 20', body: 'Bé nhất 1 chữ số khác 0 là 1; Lớn nhất 1 chữ số là 9; Bé nhất 2 chữ số là 10.' },
        { badge: 'Tăng / Giảm tổng', title: 'Cùng tăng • Cùng giảm', body: 'Tăng một số hạng thêm a thì Tổng mới = Tổng cũ + a. Giảm đi a thì Tổng mới = Tổng cũ − a.' }
      ],
      examples: [
        {
          label: 'Ví dụ 1',
          problem: 'Trong một phép cộng có tổng bằng 15. Nếu giữ nguyên số hạng thứ nhất và tăng số hạng thứ hai thêm 4 đơn vị thì tổng mới bằng bao nhiêu?',
          steps: [
            'Tăng số hạng thứ hai thêm 4 đơn vị thì tổng tăng thêm 4 đơn vị.',
            'Tổng mới là: 15 + 4 = 19.'
          ],
          answer: '19'
        },
        {
          label: 'Ví dụ 2',
          problem: 'Tìm số hạng thứ hai, biết tổng là số bé nhất có hai chữ số và số hạng thứ nhất là số lớn nhất có một chữ số.',
          steps: [
            'Số bé nhất có hai chữ số là: 10.',
            'Số lớn nhất có một chữ số là: 9.',
            'Số hạng thứ hai là: 10 − 9 = 1.'
          ],
          answer: '1'
        }
      ]
    },
    questions: [
      makeGuidedQuestion({
        q: 'Trong một phép cộng có tổng bằng 14. Nếu giữ nguyên số hạng thứ nhất và tăng số hạng thứ hai thêm 5 đơn vị thì tổng mới bằng bao nhiêu?',
        ansVal: 19,
        hint: 'Tăng một số hạng thêm 5 thì tổng cũng tăng thêm 5.',
        steps: [
          'Tăng số hạng thứ hai thêm 5 đơn vị thì tổng tăng thêm 5 đơn vị.',
          'Tổng mới là: 14 + 5 = 19.',
          'Đáp số: 19'
        ],
        distractors: [9, 18, 20]
      }),
      makeGuidedQuestion({
        q: 'Trong một phép cộng có tổng bằng 18. Nếu giảm số hạng thứ nhất đi 6 đơn vị và giữ nguyên số hạng thứ hai thì tổng mới bằng bao nhiêu?',
        ansVal: 12,
        hint: 'Giảm số hạng đi 6 thì tổng giảm đi 6: 18 − 6.',
        steps: [
          'Giảm số hạng thứ nhất đi 6 đơn vị thì tổng giảm đi 6 đơn vị.',
          'Tổng mới là: 18 − 6 = 12.',
          'Đáp số: 12'
        ],
        distractors: [13, 14, 11]
      }),
      makeGuidedQuestion({
        q: 'Tìm số hạng thứ hai, biết tổng là số bé nhất có hai chữ số và số hạng thứ nhất là số lớn nhất có một chữ số.',
        ansVal: 1,
        hint: 'Tổng là 10, số hạng thứ nhất là 9.',
        steps: [
          'Số bé nhất có hai chữ số là: 10.',
          'Số lớn nhất có một chữ số là: 9.',
          'Số hạng thứ hai là: 10 − 9 = 1.',
          'Đáp số: 1'
        ],
        distractors: [2, 19, 0]
      }),
      makeGuidedQuestion({
        q: 'Tìm số hạng thứ nhất, biết tổng là số bé nhất có hai chữ số giống nhau và số hạng thứ hai là số bé nhất có một chữ số khác 0.',
        ansVal: 10,
        hint: 'Số bé nhất có hai chữ số giống nhau là 11; số bé nhất có 1 chữ số khác 0 là 1.',
        steps: [
          'Số bé nhất có hai chữ số giống nhau là: 11.',
          'Số bé nhất có một chữ số khác 0 là: 1.',
          'Số hạng thứ nhất là: 11 − 1 = 10.',
          'Đáp số: 10'
        ],
        distractors: [12, 9, 11]
      }),
      makeGuidedQuestion({
        q: 'Trong một phép cộng có tổng bằng 30. Nếu tăng số hạng thứ nhất thêm 5 đơn vị và giữ nguyên số hạng thứ hai thì tổng mới bằng bao nhiêu?',
        ansVal: 35,
        hint: 'Lấy 30 + 5.',
        steps: [
          'Tăng số hạng thứ nhất thêm 5 đơn vị thì tổng tăng thêm 5 đơn vị.',
          'Tổng mới là: 30 + 5 = 35.',
          'Đáp số: 35'
        ],
        distractors: [25, 40, 34]
      })
    ]
  };

  const g3SpecialLesson = {
    id: 'adv-g3-thay-doi-tong-hieu-tich',
    grade: 3,
    subject: 'nangcao',
    subjectName: 'Toán Tư Duy',
    topicGroup: 'special-math',
    generatorKey: 'g3-thay-doi-tong-hieu-tich',
    source: 'Chuyên đề HSG • Lớp 3',
    isAdvanced: true,
    title: 'Sự thay đổi Tổng – Hiệu – Tích & Số có 3 chữ số',
    desc: 'Mở rộng chuyên đề lên Lớp 3: tìm tổng/hiệu ban đầu (tính ngược), số có 3 chữ số theo tổng chữ số và sự thay đổi của Tích.',
    stars: 30,
    theory: [
      'Bài toán ngược: Biết tổng mới sau khi tăng/giảm số hạng → làm ngược phép tính để tìm tổng ban đầu.',
      'Trong phép trừ: Giảm số bị trừ làm hiệu giảm, nhưng giảm số trừ lại làm hiệu TĂNG.',
      'Trong phép nhân: Giữ nguyên thừa số thứ nhất là A, tăng thừa số thứ hai thêm k đơn vị thì Tích tăng thêm đúng A × k.'
    ],
    tip: '💡 Khi tăng một thừa số thêm k đơn vị, đừng cộng thêm k vào tích mà phải cộng thêm (k × thừa số còn lại)!',
    guide: {
      summary: 'Chuyên đề nâng tầm tư duy Lớp 3: kết hợp thay đổi đồng thời hai thành phần, suy luận số có 3 chữ số và quy luật thay đổi của Tích.',
      rules: [
        { badge: 'Tính ngược Tổng cũ', title: 'Tổng cũ + a − b = Tổng mới', body: 'Suy ra: Tổng cũ = Tổng mới + b − a.' },
        { badge: 'Đổi cả 2 thành phần Hiệu', title: 'SBT cùng chiều • ST ngược chiều', body: 'Giảm SBT đi a và giảm ST đi b → Hiệu mới = Hiệu cũ − a + b.' },
        { badge: 'Thay đổi của Tích', title: 'A × (B + k) = A × B + A × k', body: 'Tăng thừa số thứ hai thêm k đơn vị thì Tích tăng thêm (Thừa số thứ nhất × k).' },
        { badge: 'Số nhỏ nhất 3 chữ số', title: 'Hàng trăm = 1 trước tiên', body: 'VD: Số nhỏ nhất có 3 chữ số có tổng chữ số bằng 11 là 119 (vì 1 + 1 + 9 = 11).' }
      ],
      examples: [
        {
          label: 'Ví dụ 1 (Tính ngược tổng ban đầu)',
          problem: 'Trong một phép cộng, nếu tăng số hạng thứ nhất thêm 25 đơn vị và giảm số hạng thứ hai đi 10 đơn vị thì được tổng mới bằng 150. Tìm tổng ban đầu.',
          steps: [
            'Khi tăng 25 và giảm 10 thì tổng đã tăng thêm: 25 − 10 = 15 (đơn vị).',
            'Vậy tổng ban đầu là: 150 − 15 = 135.'
          ],
          answer: '135'
        },
        {
          label: 'Ví dụ 2 (Sự thay đổi của Tích)',
          problem: 'Một phép nhân có tích bằng 48 và thừa số thứ nhất bằng 6. Nếu giữ nguyên thừa số thứ nhất và tăng thừa số thứ hai thêm 4 đơn vị thì tích mới bằng bao nhiêu?',
          steps: [
            'Tăng thừa số thứ hai thêm 4 đơn vị (giữ nguyên thừa số thứ nhất bằng 6) thì tích tăng thêm: 6 × 4 = 24.',
            'Tích mới là: 48 + 24 = 72.'
          ],
          answer: '72'
        }
      ]
    },
    questions: [
      makeGuidedQuestion({
        q: 'Trong một phép cộng, nếu tăng số hạng thứ nhất thêm 25 đơn vị và giảm số hạng thứ hai đi 10 đơn vị thì được tổng mới bằng 150. Hỏi tổng ban đầu bằng bao nhiêu?',
        ansVal: 135,
        hint: 'Tổng đã tăng thêm 25 − 10 = 15 để thành 150. Vậy lấy 150 − 15.',
        steps: [
          'Tăng số hạng thứ nhất 25 và giảm số hạng thứ hai 10 làm tổng tăng thêm: 25 − 10 = 15 (đơn vị).',
          'Tổng ban đầu là: 150 − 15 = 135.',
          'Đáp số: 135'
        ],
        distractors: [165, 115, 145]
      }),
      makeGuidedQuestion({
        q: 'Một phép nhân có tích bằng 48 và thừa số thứ nhất là 6. Nếu giữ nguyên thừa số thứ nhất và tăng thừa số thứ hai thêm 4 đơn vị thì tích mới bằng bao nhiêu?',
        ansVal: 72,
        hint: 'Tích tăng thêm 6 × 4 = 24.',
        steps: [
          'Tăng thừa số thứ hai thêm 4 đơn vị (giữ nguyên thừa số thứ nhất là 6) thì tích tăng thêm: 6 × 4 = 24.',
          'Tích mới là: 48 + 24 = 72.',
          'Đáp số: 72'
        ],
        distractors: [52, 80, 68]
      }),
      makeGuidedQuestion({
        q: 'Tìm số hạng thứ hai, biết tổng là số nhỏ nhất có ba chữ số mà tổng các chữ số bằng 11, còn số hạng thứ nhất là số lớn nhất có hai chữ số.',
        ansVal: 20,
        hint: 'Số nhỏ nhất có 3 chữ số có tổng chữ số bằng 11 là 119 (1 + 1 + 9 = 11); số lớn nhất có 2 chữ số là 99.',
        steps: [
          'Số nhỏ nhất có ba chữ số có tổng các chữ số bằng 11 là: 119 (vì 1 + 1 + 9 = 11).',
          'Số lớn nhất có hai chữ số là: 99.',
          'Số hạng thứ hai là: 119 − 99 = 20.',
          'Đáp số: 20'
        ],
        distractors: [10, 29, 21]
      }),
      makeGuidedQuestion({
        q: 'Trong một phép trừ có hiệu bằng 125. Nếu giảm số bị trừ đi 20 đơn vị và giảm số trừ đi 15 đơn vị thì hiệu mới bằng bao nhiêu?',
        ansVal: 120,
        hint: 'Giảm số bị trừ 20 → hiệu giảm 20; giảm số trừ 15 → hiệu tăng 15.',
        steps: [
          'Giảm số bị trừ đi 20 đơn vị → hiệu giảm đi 20 đơn vị.',
          'Giảm số trừ đi 15 đơn vị → hiệu tăng thêm 15 đơn vị.',
          'Hiệu mới là: 125 − 20 + 15 = 120.',
          'Đáp số: 120'
        ],
        distractors: [90, 130, 160]
      }),
      makeGuidedQuestion({
        q: 'Trong một phép nhân có tích bằng 63 và thừa số thứ nhất bằng 7. Nếu tăng thừa số thứ hai thêm 3 đơn vị (giữ nguyên thừa số thứ nhất) thì tích mới bằng bao nhiêu?',
        ansVal: 84,
        hint: 'Tích tăng thêm 7 × 3 = 21.',
        steps: [
          'Tích tăng thêm: 7 × 3 = 21.',
          'Tích mới là: 63 + 21 = 84.',
          'Đáp số: 84'
        ],
        distractors: [66, 90, 77]
      })
    ]
  };

  // Prepend to Grade 2 advanced lessons so they are immediately visible at the top of Bài Nâng Cao!
  if (window.CURRICULUM_DATA && window.CURRICULUM_DATA[2]) {
    window.CURRICULUM_DATA[2].lessons.unshift(...g2SpecialLessons);
  }
  if (window.CURRICULUM_DATA && window.CURRICULUM_DATA[1]) {
    window.CURRICULUM_DATA[1].lessons.push(g1SpecialLesson);
  }
  if (window.CURRICULUM_DATA && window.CURRICULUM_DATA[3]) {
    window.CURRICULUM_DATA[3].lessons.push(g3SpecialLesson);
  }
})();

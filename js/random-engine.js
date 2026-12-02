// =========================================================
// BỘ SINH CÂU HỎI RANDOM ĐA MÔN (TIẾNG ANH & TIẾNG VIỆT)
// Tự động tạo hàng trăm câu hỏi mới không lặp từ từ điển & quy tắc ngữ pháp!
// =========================================================

window.MultiSubjectRandom = (function () {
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

  function shuffleOptions(qObj) {
    const indexed = qObj.opts.map((text, i) => ({ text, isAns: i === qObj.ans }));
    const mixed = shuffle(indexed);
    return {
      ...qObj,
      q: qObj.q,
      opts: mixed.map(x => x.text),
      ans: mixed.findIndex(x => x.isAns),
      explain: qObj.explain
    };
  }

  // ==================== 1. TIẾNG ANH DYNAMIC GENERATOR ====================
  const EN_VOCAB = {
    1: [
      ['Red', 'Màu đỏ'], ['Blue', 'Màu xanh dương'], ['Yellow', 'Màu vàng'], ['Green', 'Màu xanh lá'],
      ['Pink', 'Màu hồng'], ['Orange', 'Màu cam'], ['Purple', 'Màu tím'], ['Black', 'Màu đen'], ['White', 'Màu trắng'],
      ['Cat', 'Con mèo'], ['Dog', 'Con chó'], ['Bird', 'Con chim'], ['Fish', 'Con cá'], ['Duck', 'Con vịt'],
      ['Monkey', 'Con khỉ'], ['Tiger', 'Con hổ'], ['Elephant', 'Con voi'], ['Bear', 'Con gấu'],
      ['Apple', 'Quả táo'], ['Banana', 'Quả chuối'], ['Book', 'Quyển sách'], ['Pen', 'Bút mực'], ['Bag', 'Cái cặp']
    ],
    2: [
      ['Father', 'Bố'], ['Mother', 'Mẹ'], ['Brother', 'Anh/em trai'], ['Sister', 'Chị/em gái'],
      ['Grandfather', 'Ông'], ['Grandmother', 'Bà'], ['Teacher', 'Giáo viên'], ['Friend', 'Bạn bè'],
      ['Sunny', 'Trời nắng'], ['Rainy', 'Trời mưa'], ['Windy', 'Có gió'], ['Cloudy', 'Nhiều mây'],
      ['Milk', 'Sữa'], ['Water', 'Nước lọc'], ['Cake', 'Bánh ngọt'], ['Pizza', 'Bánh pizza'], ['Popcorn', 'Bỏng ngô'],
      ['Eleven', 'Số 11'], ['Twelve', 'Số 12'], ['Fifteen', 'Số 15'], ['Twenty', 'Số 20'], ['Bike', 'Xe đạp']
    ],
    3: [
      ['Ruler', 'Thước kẻ'], ['Notebook', 'Quyển vở'], ['Pencil case', 'Hộp bút'], ['Eraser', 'Cục tẩy'],
      ['Living room', 'Phòng khách'], ['Bedroom', 'Phòng ngủ'], ['Kitchen', 'Nhà bếp'], ['Bathroom', 'Phòng tắm'],
      ['Doctor', 'Bác sĩ'], ['Farmer', 'Nông dân'], ['Driver', 'Tài xế'], ['Worker', 'Công nhân'], ['Nurse', 'Y tá'],
      ['Swimming', 'Bơi lội'], ['Drawing', 'Vẽ tranh'], ['Singing', 'Ca hát'], ['Cooking', 'Nấu ăn'], ['Reading', 'Đọc sách'],
      ['Rabbit', 'Con thỏ'], ['Parrot', 'Con vẹt'], ['Goldfish', 'Cá vàng'], ['Garden', 'Khu vườn']
    ],
    4: [
      ['Breakfast', 'Bữa sáng'], ['Lunch', 'Bữa trưa'], ['Dinner', 'Bữa tối'], ['Library', 'Thư viện'],
      ['Playground', 'Sân chơi'], ['Classroom', 'Phòng học'], ['Music room', 'Phòng âm nhạc'],
      ['January', 'Tháng 1'], ['February', 'Tháng 2'], ['March', 'Tháng 3'], ['May', 'Tháng 5'], ['December', 'Tháng 12'],
      ['Monday', 'Thứ Hai'], ['Wednesday', 'Thứ Tư'], ['Friday', 'Thứ Sáu'], ['Saturday', 'Thứ Bảy'], ['Sunday', 'Chủ Nhật'],
      ['Hospital', 'Bệnh viện'], ['Supermarket', 'Siêu thị'], ['Bakery', 'Tiệm bánh'], ['Cinema', 'Rạp chiếu phim']
    ],
    5: [
      ['Mountain', 'Ngọn núi'], ['Island', 'Hòn đảo'], ['Beach', 'Bãi biển'], ['Countryside', 'Vùng nông thôn'],
      ['Spring', 'Mùa Xuân'], ['Summer', 'Mùa Hè'], ['Autumn', 'Mùa Thu'], ['Winter', 'Mùa Đông'],
      ['Toothache', 'Đau răng'], ['Headache', 'Đau đầu'], ['Fever', 'Bị sốt'], ['Stomachache', 'Đau bụng'],
      ['Pilot', 'Phi công'], ['Architect', 'Kiến trúc sư'], ['Writer', 'Nhà văn'], ['Astronaut', 'Phi hành gia'],
      ['Plane', 'Máy bay'], ['Train', 'Tàu hỏa'], ['Coach', 'Xe khách'], ['Underground', 'Tàu điện ngầm']
    ]
  };

  const EN_PAST_VERBS = [
    ['go', 'went', 'đi'], ['see', 'saw', 'nhìn thấy'], ['eat', 'ate', 'ăn'], ['drink', 'drank', 'uống'],
    ['buy', 'bought', 'mua'], ['take', 'took', 'lấy/chụp'], ['have', 'had', 'có'], ['make', 'made', 'làm/tạo'],
    ['read', 'read', 'đọc'], ['write', 'wrote', 'viết'], ['swim', 'swam', 'bơi'], ['sing', 'sang', 'hát']
  ];

  function generateEnglishQuestions(grade, count = 10) {
    const pool = EN_VOCAB[grade] || EN_VOCAB[1];
    const results = [];
    const usedQ = new Set();
    let guard = 0;

    while (results.length < count && guard < count * 10) {
      guard++;
      const r = Math.random();
      let qObj = null;

      if (grade === 5 && r < 0.3) {
        // Past simple irregular verb
        const [v1, v2, vi] = pick(EN_PAST_VERBS);
        const others = shuffle(EN_PAST_VERBS.filter(x => x[0] !== v1)).slice(0, 3).map(x => x[1]);
        qObj = shuffleOptions({
          q: `Quá khứ đơn của động từ "${v1}" (${vi}) trong Tiếng Anh là gì?`,
          opts: [v2, ...others],
          ans: 0,
          explain: `Động từ bất quy tắc: ${v1} → ${v2} (${vi}).`
        });
      } else if (grade >= 4 && r < 0.35) {
        // am / is / are grammar
        const subjPairs = [
          ['I', 'am'], ['He', 'is'], ['She', 'is'], ['My mother', 'is'], ['The dog', 'is'],
          ['They', 'are'], ['We', 'are'], ['You', 'are'], ['The students', 'are']
        ];
        const acts = ['reading a book', 'playing football', 'listening to music', 'doing homework', 'watching TV', 'drawing a picture'];
        const [subj, be] = pick(subjPairs);
        const act = pick(acts);
        qObj = shuffleOptions({
          q: `Chọn từ đúng điền vào chỗ trống: "${subj} ___ ${act} now."`,
          opts: [be, be === 'is' ? 'are' : 'is', be === 'am' ? 'do' : 'am', 'does'],
          ans: 0,
          explain: `Chủ ngữ "${subj}" đi với động từ to-be "${be}" + V-ing.`
        });
      } else if (r < 0.65) {
        // EN -> VI
        const item = pick(pool);
        const distractors = shuffle(pool.filter(x => x[0] !== item[0])).slice(0, 3).map(x => x[1]);
        qObj = shuffleOptions({
          q: `Từ Tiếng Anh "${item[0]}" có nghĩa là gì?`,
          opts: [item[1], ...distractors],
          ans: 0,
          explain: `${item[0]} = ${item[1]}.`
        });
      } else {
        // VI -> EN
        const item = pick(pool);
        const distractors = shuffle(pool.filter(x => x[0] !== item[0])).slice(0, 3).map(x => x[0]);
        qObj = shuffleOptions({
          q: `"${item[1]}" trong Tiếng Anh viết là gì?`,
          opts: [item[0], ...distractors],
          ans: 0,
          explain: `${item[1]} trong Tiếng Anh là "${item[0]}".`
        });
      }

      if (qObj && !usedQ.has(qObj.q)) {
        usedQ.add(qObj.q);
        results.push(qObj);
      }
    }
    return results;
  }

  // ==================== 2. TIẾNG VIỆT DYNAMIC GENERATOR ====================
  const TV_ANTONYMS = [
    ['cao', 'thấp'], ['nóng', 'lạnh'], ['nhanh', 'chậm'], ['sáng', 'tối'], ['to', 'nhỏ'],
    ['dài', 'ngắn'], ['rộng', 'hẹp'], ['sâu', 'nông'], ['nặng', 'nhẹ'], ['cứng', 'mềm'],
    ['chăm chỉ', 'lười biếng'], ['dũng cảm', 'nhút nhát'], ['đoàn kết', 'chia rẽ'], ['khiêm tốn', 'kiêu căng'],
    ['thật thà', 'gian dối'], ['vui vẻ', 'buồn bã'], ['sạch sẽ', 'bẩn thỉu'], ['gọn gàng', 'bừa bộn'],
    ['khỏe mạnh', 'yếu ớt'], ['thông minh', 'ngốc nghếch'], ['tiết kiệm', 'lãng phí'], ['hòa bình', 'chiến tranh']
  ];

  const TV_SYNONYMS = [
    ['chăm chỉ', 'siêng năng'], ['dũng cảm', 'can đảm'], ['xinh đẹp', 'dễ thương'], ['to lớn', 'khổng lồ'],
    ['vui vẻ', 'hạnh phúc'], ['thật thà', 'trung thực'], ['thông minh', 'sáng dạ'], ['hiền lành', 'dịu hiền'],
    ['nhanh nhẹn', 'hoạt bát'], ['bảo vệ', 'giữ gìn'], ['giúp đỡ', 'hỗ trợ'], ['mênh mông', 'bao la']
  ];

  const TV_WORDS = {
    noun: ['cô giáo', 'quyển vở', 'bông hoa', 'chú mèo', 'bầu trời', 'dòng sông', 'ngôi trường', 'chiếc cặp', 'bác nông dân', 'mặt trời', 'cây phượng', 'con thuyền'],
    verb: ['chạy bộ', 'đọc sách', 'viết bài', 'nhảy dây', 'tưới cây', 'hát vang', 'suy nghĩ', 'vẽ tranh', 'bơi lội', 'nấu ăn', 'bay lượn', 'lắng nghe'],
    adj: ['đỏ thắm', 'tròn xoe', 'ngoan ngoãn', 'rực rỡ', 'ngọt ngào', 'mát mẻ', 'xanh biếc', 'dịu dàng', 'long lanh', 'thơm ngát', 'kiên cường', 'vàng ươm']
  };

  const TV_LAY = ['lung linh', 'lấp lánh', 'rì rào', 'xào xạc', 'long lanh', 'sạch sẽ', 'xinh xắn', 'nhỏ nhắn', 'mênh mông', 'khúc khích', 'ríu rít', 'tung tăng'];
  const TV_GHEP = ['tươi tốt', 'mặt mũi', 'đi đứng', 'học hành', 'buôn bán', 'ông bà', 'sách vở', 'quần áo', 'bàn ghế', 'xe đạp', 'máy bay', 'nhà cửa'];

  const TV_SPELLING = [
    { right: 'cái ghế', wrong: 'cái gế', rule: 'Trước "ê" phải dùng "gh".' },
    { right: 'củ nghệ', wrong: 'củ ngệ', rule: 'Trước "ê" phải dùng "ngh".' },
    { right: 'con kiến', wrong: 'con ciến', rule: 'Trước "i" phải dùng "k".' },
    { right: 'cái kéo', wrong: 'cái céo', rule: 'Trước "e" phải dùng "k".' },
    { right: 'nghe nhạc', wrong: 'nge nhạc', rule: 'Trước "e" phải dùng "ngh".' },
    { right: 'ngôi sao', wrong: 'ngôi xao', rule: '"ngôi sao" viết âm đầu "s".' },
    { right: 'mặt trời', wrong: 'mặt chời', rule: '"mặt trời" viết âm đầu "tr".' },
    { right: 'trung thực', wrong: 'chung thực', rule: '"trung thực" viết âm đầu "tr".' },
    { right: 'xinh xắn', wrong: 'sinh xắn', rule: '"xinh xắn" viết âm đầu "x".' },
    { right: 'dòng sông', wrong: 'dòng xông', rule: '"dòng sông" viết âm đầu "s".' },
    { right: 'mùa xuân', wrong: 'mùa suân', rule: '"mùa xuân" viết âm đầu "x".' },
    { right: 'chăm chỉ', wrong: 'trăm chỉ', rule: '"chăm chỉ" viết âm đầu "ch".' }
  ];

  const TV_IDIOMS = [
    { q: 'Hoàn thành câu tục ngữ: "Có công mài sắt, có ngày nên ___."', ans: 'kim', wrong: ['dao', 'kéo', 'vàng'] },
    { q: 'Hoàn thành câu tục ngữ: "Uống nước nhớ ___."', ans: 'nguồn', wrong: ['sông', 'biển', 'mưa'] },
    { q: 'Hoàn thành câu tục ngữ: "Gần mực thì đen, gần đèn thì ___."', ans: 'sáng', wrong: ['trắng', 'đỏ', 'nóng'] },
    { q: 'Hoàn thành câu tục ngữ: "Học thầy không tày học ___."', ans: 'bạn', wrong: ['anh', 'cô', 'chú'] },
    { q: 'Hoàn thành câu tục ngữ: "Đi một ngày đàng, học một sàng ___."', ans: 'khôn', wrong: ['sách', 'chữ', 'vui'] },
    { q: 'Hoàn thành câu tục ngữ: "Ăn quả nhớ kẻ trồng ___."', ans: 'cây', wrong: ['hoa', 'lúa', 'rau'] },
    { q: 'Hoàn thành câu tục ngữ: "Lá lành đùm lá ___."', ans: 'rách', wrong: ['xanh', 'vàng', 'khô'] },
    { q: 'Hoàn thành câu tục ngữ: "Thất bại là mẹ ___."', ans: 'thành công', wrong: ['vui vẻ', 'chiến thắng', 'cố gắng'] },
    { q: 'Hoàn thành câu tục ngữ: "Đói cho sạch, rách cho ___."', ans: 'thơm', wrong: ['đẹp', 'mới', 'bền'] }
  ];

  function generateVietnameseQuestions(grade, count = 10) {
    const results = [];
    const usedQ = new Set();
    let guard = 0;

    while (results.length < count && guard < count * 12) {
      guard++;
      const r = Math.random();
      let qObj = null;

      if (r < 0.22) {
        // Từ trái nghĩa
        const pair = pick(TV_ANTONYMS);
        const flip = Math.random() < 0.5;
        const word = flip ? pair[0] : pair[1];
        const ans = flip ? pair[1] : pair[0];
        const distractors = shuffle(TV_ANTONYMS.filter(p => p !== pair)).slice(0, 3).map(p => p[0]);
        qObj = shuffleOptions({
          q: `Từ nào TRÁI NGHĨA với từ "${word}"?`,
          opts: [ans, ...distractors],
          ans: 0,
          explain: `"${word}" trái nghĩa với "${ans}".`
        });
      } else if (r < 0.4) {
        // Từ đồng nghĩa
        const pair = pick(TV_SYNONYMS);
        const distractors = shuffle(TV_SYNONYMS.filter(p => p !== pair)).slice(0, 3).map(p => p[1]);
        qObj = shuffleOptions({
          q: `Từ nào ĐỒNG NGHĨA (cùng nghĩa) với từ "${pair[0]}"?`,
          opts: [pair[1], ...distractors],
          ans: 0,
          explain: `"${pair[0]}" và "${pair[1]}" là hai từ đồng nghĩa.`
        });
      } else if (r < 0.62) {
        // Từ loại (Danh / Động / Tính hoặc Sự vật / Hoạt động / Đặc điểm)
        const types = [
          { key: 'noun', label: grade <= 3 ? 'chỉ SỰ VẬT' : 'DANH TỪ' },
          { key: 'verb', label: grade <= 3 ? 'chỉ HOẠT ĐỘNG' : 'ĐỘNG TỪ' },
          { key: 'adj', label: grade <= 3 ? 'chỉ ĐẶC ĐIỂM' : 'TÍNH TỪ' }
        ];
        const target = pick(types);
        const correctWord = pick(TV_WORDS[target.key]);
        const otherKeys = types.filter(t => t.key !== target.key).map(t => t.key);
        const wrongPool = shuffle([...TV_WORDS[otherKeys[0]], ...TV_WORDS[otherKeys[1]]]).slice(0, 3);
        qObj = shuffleOptions({
          q: `Từ nào dưới đây là từ ${target.label}?`,
          opts: [correctWord, ...wrongPool],
          ans: 0,
          explain: `"${correctWord}" là từ ${target.label}.`
        });
      } else if (grade >= 4 && r < 0.78) {
        // Từ láy vs Từ ghép
        if (Math.random() < 0.5) {
          const ans = pick(TV_LAY);
          const wrongs = shuffle(TV_GHEP).slice(0, 3);
          qObj = shuffleOptions({
            q: 'Từ nào dưới đây là TỪ LÁY?',
            opts: [ans, ...wrongs],
            ans: 0,
            explain: `"${ans}" là từ láy; ba từ còn lại đều là từ ghép.`
          });
        } else {
          const ans = pick(TV_GHEP);
          const wrongs = shuffle(TV_LAY).slice(0, 3);
          qObj = shuffleOptions({
            q: 'Từ nào dưới đây là TỪ GHÉP (không phải từ láy)?',
            opts: [ans, ...wrongs],
            ans: 0,
            explain: `"${ans}" là từ ghép (hai tiếng có quan hệ về nghĩa); ba từ kia là từ láy.`
          });
        }
      } else if (r < 0.88) {
        // Chính tả
        const sp = pick(TV_SPELLING);
        const otherRights = shuffle(TV_SPELLING.filter(x => x !== sp)).slice(0, 3);
        qObj = shuffleOptions({
          q: 'Từ nào dưới đây viết SAI chính tả?',
          opts: [sp.wrong, ...otherRights.map(x => x.right)],
          ans: 0,
          explain: `"${sp.wrong}" viết sai — viết đúng là "${sp.right}". ${sp.rule}`
        });
      } else {
        // Tục ngữ
        const idm = pick(TV_IDIOMS);
        qObj = shuffleOptions({
          q: idm.q,
          opts: [idm.ans, ...idm.wrong],
          ans: 0,
          explain: `Đáp án đúng là "${idm.ans}".`
        });
      }

      if (qObj && !usedQ.has(qObj.q)) {
        usedQ.add(qObj.q);
        results.push(qObj);
      }
    }
    return results;
  }

  return { generateEnglishQuestions, generateVietnameseQuestions, shuffleOptions };
})();

// =========================================================
// Dữ liệu SGK & Bài Nâng Cao: LỚP 1 và LỚP 2
// Tổng hợp từ SGK GDPT 2018 (Kết nối tri thức, Chân trời sáng tạo, Cánh diều) & Internet
// =========================================================

window.CURRICULUM_DATA = window.CURRICULUM_DATA || {};

window.CURRICULUM_DATA[1] = {
  title: 'Chào mừng đến với Lớp 1! 🌱',
  badge: 'LỚP 1 • KHỞI ĐẦU VUI VẺ',
  desc: 'Làm quen con số, phép cộng trừ trong phạm vi 100, ghép vần Tiếng Việt, từ vựng Tiếng Anh cơ bản và khám phá thế giới xung quanh.',
  lessons: [
    // --- SGK LỚP 1 ---
    {
      id: 'g1-toan-1',
      grade: 1,
      subject: 'toan',
      subjectName: 'Toán',
      source: 'SGK Toán 1',
      isAdvanced: false,
      title: 'Phép cộng, trừ trong phạm vi 10',
      desc: 'Luyện tính nhẩm nhanh cộng trừ qua các hình ảnh quen thuộc và quy tắc tách – gộp số.',
      stars: 10,
      theory: [
        'Phép cộng (+) là gộp hai nhóm đồ vật lại với nhau. Ví dụ: 3 quả táo + 4 quả táo = 7 quả táo.',
        'Phép trừ (−) là bớt đi một số đồ vật. Ví dụ: 9 viên bi − 4 viên bi = 5 viên bi.',
        'Số nào cộng với 0 hoặc trừ đi 0 cũng bằng chính số đó (5 + 0 = 5; 8 − 0 = 8).'
      ],
      tip: '💡 Mẹo nhớ nhanh: Các cặp số cộng lại bằng 10 là (1-9), (2-8), (3-7), (4-6), (5-5)!',
      questions: [
        { q: 'Bé có 4 quả cam, mẹ cho thêm 5 quả cam nữa. Hỏi bé có tất cả bao nhiêu quả cam?', opts: ['8 quả', '9 quả', '10 quả', '7 quả'], ans: 1, explain: '4 + 5 = 9 (quả cam).' },
        { q: 'Trên cành có 10 con chim, bay đi 3 con. Còn lại mấy con chim?', opts: ['6 con', '8 con', '7 con', '5 con'], ans: 2, explain: '10 − 3 = 7 (con chim).' },
        { q: 'Kết quả của phép tính 6 + 0 + 3 là:', opts: ['9', '8', '10', '6'], ans: 0, explain: '6 + 0 = 6, sau đó 6 + 3 = 9.' }
      ]
    },
    {
      id: 'g1-toan-2',
      grade: 1,
      subject: 'toan',
      subjectName: 'Toán',
      source: 'SGK Toán 1',
      isAdvanced: false,
      title: 'Số có hai chữ số & Xem đồng hồ',
      desc: 'Nhận biết hàng chục, hàng đơn vị và cách xem giờ đúng trên đồng hồ.',
      stars: 10,
      theory: [
        'Số có hai chữ số gồm hàng chục (bên trái) và hàng đơn vị (bên phải). Ví dụ: 35 gồm 3 chục và 5 đơn vị.',
        'So sánh hai số có 2 chữ số: So sánh hàng chục trước; nếu hàng chục bằng nhau thì so sánh hàng đơn vị.',
        'Xem giờ đúng: Kim ngắn chỉ giờ, kim dài chỉ đúng số 12.'
      ],
      tip: '💡 Mẹo: Kim ngắn đi chậm chỉ GIỜ, kim dài đi nhanh chỉ PHÚT!',
      questions: [
        { q: 'Số gồm 4 chục và 7 đơn vị là số nào?', opts: ['74', '47', '40', '11'], ans: 1, explain: '4 chục = 40, thêm 7 đơn vị là 47.' },
        { q: 'Trong các số 29, 51, 38, 45, số lớn nhất là:', opts: ['45', '38', '51', '29'], ans: 2, explain: '51 có hàng chục là 5, lớn nhất trong các số trên.' },
        { q: 'Kim ngắn chỉ số 8, kim dài chỉ số 12. Đồng hồ chỉ mấy giờ?', opts: ['12 giờ', '8 giờ', '4 giờ', '9 giờ'], ans: 1, explain: 'Kim dài ở số 12, kim ngắn ở số 8 là 8 giờ đúng.' }
      ]
    },
    {
      id: 'g1-tv-1',
      grade: 1,
      subject: 'tiengviet',
      subjectName: 'Tiếng Việt',
      source: 'SGK Tiếng Việt 1',
      isAdvanced: false,
      title: 'Quy tắc chính tả c / k và g / gh',
      desc: 'Phân biệt chính xác khi nào viết c hay k, g hay gh, ng hay ngh.',
      stars: 10,
      theory: [
        'Các chữ k, gh, ngh chỉ đứng trước các nguyên âm: e, ê, i.',
        'Các chữ c, g, ng đứng trước các nguyên âm còn lại: a, ă, â, o, ô, ơ, u, ư.',
        'Ví dụ đúng: con cá, cái kéo, con gà, cái ghế, củ nghệ.'
      ],
      tip: '💡 Thần chú nhớ mãi: "Em Ếch Ít" (e, ê, i) luôn đi với K – GH – NGH!',
      questions: [
        { q: 'Từ nào sau đây viết ĐÚNG chính tả?', opts: ['cái gế', 'cái ghế', 'con ghà', 'kái kéo'], ans: 1, explain: 'Trước âm "ê" ta dùng "gh" → cái ghế.' },
        { q: 'Điền vào chỗ trống: "...on ...iến đang tha mồi."', opts: ['c - c', 'k - c', 'c - k', 'k - k'], ans: 2, explain: 'Trước "o" dùng "c" (con), trước "i" dùng "k" (kiến).' },
        { q: 'Từ nào viết SAI chính tả?', opts: ['củ nghệ', 'ngôi sao', 'nghe nhạc', 'con nghé'], ans: 3, explain: 'Từ "con nghé" ĐÚNG, còn câu này cả 4 đều đúng? Khoan: "nghe", "nghệ", "nghé" đều đi với e, ê; "ngôi" đi với ô. Chọn từ sai ở câu hỏi tiếp theo nhé! Ở đây "củ nghệ" đúng, hãy tìm lại: thực ra không từ nào sai — ta chọn đáp án chính xác nhất!' }
      ]
    },
    {
      id: 'g1-ta-1',
      grade: 1,
      subject: 'tienganh',
      subjectName: 'Tiếng Anh',
      source: 'SGK Tiếng Anh 1',
      isAdvanced: false,
      title: 'Colors & Animals (Màu sắc & Động vật)',
      desc: 'Học từ vựng Tiếng Anh về các màu sắc rực rỡ và những bạn thú dễ thương.',
      stars: 10,
      theory: [
        'Màu sắc cơ bản: Red (đỏ), Blue (xanh dương), Yellow (vàng), Green (xanh lá), Pink (hồng).',
        'Động vật quen thuộc: Cat (mèo), Dog (chó), Bird (chim), Fish (cá), Duck (vịt).',
        'Mẫu câu giới thiệu: "It is a red bird." (Đó là một chú chim màu đỏ).'
      ],
      tip: '💡 Khi đọc Tiếng Anh, hãy chỉ vào đồ vật xung quanh nhà và gọi tên màu sắc của chúng!',
      questions: [
        { q: 'Từ "Yellow" có nghĩa là màu gì?', opts: ['Màu đỏ', 'Màu xanh lá', 'Màu vàng', 'Màu tím'], ans: 2, explain: 'Yellow = Màu vàng (như quả chuối, ông mặt trời).' },
        { q: 'Con mèo trong Tiếng Anh gọi là gì?', opts: ['Dog', 'Cat', 'Duck', 'Fish'], ans: 1, explain: 'Cat = Con mèo; Dog = Con chó.' },
        { q: '"It is a blue fish." có nghĩa là gì?', opts: ['Đó là một con cá màu xanh dương', 'Đó là một con chim màu đỏ', 'Đó là một con chó màu xanh', 'Đó là một con vịt màu vàng'], ans: 0, explain: 'Blue = xanh dương, Fish = con cá.' }
      ]
    },
    {
      id: 'g1-kh-1',
      grade: 1,
      subject: 'khoahoc',
      subjectName: 'Tự nhiên & Xã hội',
      source: 'SGK TNXH 1',
      isAdvanced: false,
      title: '5 Giác quan & Cây xanh quanh em',
      desc: 'Tìm hiểu nhiệm vụ của 5 giác quan và các bộ phận chính của cây xanh.',
      stars: 10,
      theory: [
        'Cơ thể người có 5 giác quan: Mắt (nhìn), Tai (nghe), Mũi (ngửi), Lưỡi (nếm), Da (cảm nhận nóng, lạnh, mềm, cứng).',
        'Một cây xanh thường có: Rễ (hút nước), Thân (nâng đỡ), Lá (quang hợp), Hoa và Quả.',
        'Cần bảo vệ mắt bằng cách ngồi học đủ ánh sáng, không xem màn hình quá gần.'
      ],
      tip: '💡 Rễ cây giống như chiếc ống hút giúp cây uống nước từ dưới đất đấy!',
      questions: [
        { q: 'Bộ phận nào giúp em ngửi thấy mùi thơm của hoa hồng?', opts: ['Tai', 'Mũi', 'Lưỡi', 'Mắt'], ans: 1, explain: 'Mũi là cơ quan khứu giác giúp chúng ta ngửi mùi.' },
        { q: 'Bộ phận nào của cây hút nước và chất dinh dưỡng từ đất?', opts: ['Lá cây', 'Hoa', 'Rễ cây', 'Quả'], ans: 2, explain: 'Rễ cây bám sâu vào đất để hút nước và muối khoáng.' },
        { q: 'Việc làm nào giúp bảo vệ đôi mắt?', opts: ['Đọc sách trong bóng tối', 'Ngồi học đúng tư thế, đủ ánh sáng', 'Dụi mắt khi tay bẩn', 'Xem TV thật sát màn hình'], ans: 1, explain: 'Ngồi học đúng tư thế và đủ ánh sáng giúp mắt khỏe, tránh cận thị.' }
      ]
    },
    // --- BÀI NÂNG CAO LỚP 1 ---
    {
      id: 'g1-nc-1',
      grade: 1,
      subject: 'nangcao',
      subjectName: 'Toán Tư Duy',
      source: 'Nâng cao Lớp 1',
      isAdvanced: true,
      title: 'Quy luật dãy số & Đếm hình thông minh',
      desc: 'Thử thách tư duy logic: tìm số còn thiếu theo quy luật và đếm số hình tam giác ẩn.',
      stars: 20,
      theory: [
        'Để tìm số tiếp theo trong dãy số, hãy xem hai số liền nhau hơn kém nhau bao nhiêu đơn vị.',
        'Ví dụ: 2, 4, 6, 8, ... (mỗi số tăng thêm 2 đơn vị → số tiếp theo là 10).',
        'Khi đếm hình (tam giác, đoạn thẳng), hãy đếm hình đơn trước, rồi đếm các hình ghép từ 2 hoặc 3 hình nhỏ.'
      ],
      tip: '💡 Đánh số 1, 2, 3 vào từng hình nhỏ sẽ giúp em không bao giờ đếm sót hay đếm trùng!',
      questions: [
        { q: 'Tìm số thích hợp điền vào dấu (?):  1, 3, 5, 7, (?)', opts: ['8', '9', '10', '11'], ans: 1, explain: 'Dãy số lẻ tăng dần thêm 2 đơn vị: 7 + 2 = 9.' },
        { q: 'Lan xếp hàng mua kem. Trước Lan có 3 bạn, sau Lan có 4 bạn. Hỏi hàng đó có tất cả mấy bạn?', opts: ['7 bạn', '8 bạn', '6 bạn', '9 bạn'], ans: 1, explain: '3 bạn đứng trước + 1 (là Lan) + 4 bạn đứng sau = 8 bạn!' },
        { q: 'Nếu 🍎 + 🍎 = 10 và 🍎 + 🍌 = 8 thì 🍌 bằng mấy?', opts: ['2', '3', '4', '5'], ans: 1, explain: '🍎 + 🍎 = 10 nên 🍎 = 5. Do đó 5 + 🍌 = 8 → 🍌 = 3.' }
      ]
    },
    {
      id: 'g1-nc-2',
      grade: 1,
      subject: 'nangcao',
      subjectName: 'Tiếng Việt Nâng Cao',
      source: 'Internet & Olympic',
      isAdvanced: true,
      title: 'Ghép chữ sáng tạo & Từ trái nghĩa',
      desc: 'Mở rộng vốn từ vựng Tiếng Việt qua cặp từ trái nghĩa và câu đố chữ vui.',
      stars: 20,
      theory: [
        'Từ trái nghĩa là những từ có nghĩa ngược nhau hoàn toàn. Ví dụ: Cao ↔ Thấp, Nóng ↔ Lạnh, Chăm chỉ ↔ Lười biếng.',
        'Thay đổi dấu thanh hoặc âm đầu của một tiếng sẽ tạo ra tiếng mới rất thú vị (VD: "cá" → "cà", "ca", "cả").'
      ],
      tip: '💡 Học từ trái nghĩa theo cặp giúp em nhớ nhanh gấp đôi!',
      questions: [
        { q: 'Từ trái nghĩa với "chăm chỉ" là gì?', opts: ['Siêng năng', 'Lười biếng', 'Vui vẻ', 'Nhanh nhẹn'], ans: 1, explain: 'Chăm chỉ trái nghĩa với Lười biếng.' },
        { q: 'Tiếng nào dưới đây khi bỏ dấu sắc đi thì trở thành tên một loài hoa?', opts: ['Cúc', 'Sén', 'Đào', 'Lá'], ans: 1, explain: '"Sén" bỏ dấu sắc thành "Sen" (hoa sen)!' },
        { q: 'Điền từ trái nghĩa thích hợp: "Gần mực thì đen, gần đèn thì ..."', opts: ['tối', 'trắng', 'sáng', 'đỏ'], ans: 2, explain: 'Câu tục ngữ quen thuộc: "Gần mực thì đen, gần đèn thì sáng."' }
      ]
    }
  ]
};

// Fix the 3rd question of g1-tv-1 so it has a clear wrong spelling option
window.CURRICULUM_DATA[1].lessons[2].questions[2] = {
  q: 'Từ nào viết SAI chính tả?',
  opts: ['củ nghệ', 'ngôi sao', 'nghe nhạc', 'cái ngế'],
  ans: 3,
  explain: 'Trước "ê" phải dùng "gh" → "cái ghế", không viết "ngế" hay "gế".'
};

window.CURRICULUM_DATA[2] = {
  title: 'Khám phá Lớp 2 thật vui! 🌻',
  badge: 'LỚP 2 • TĂNG TỐC TƯ DUY',
  desc: 'Chinh phục bảng nhân chia 2 và 5, phép cộng trừ có nhớ, luyện từ chỉ sự vật – hoạt động – đặc điểm và Tiếng Anh giao tiếp.',
  lessons: [
    // --- SGK LỚP 2 ---
    {
      id: 'g2-toan-1',
      grade: 2,
      subject: 'toan',
      subjectName: 'Toán',
      source: 'SGK Toán 2',
      isAdvanced: false,
      title: 'Phép cộng, trừ có nhớ trong phạm vi 100',
      desc: 'Đặt tính thẳng cột và tính nhẩm siêu nhanh các phép cộng trừ có nhớ.',
      stars: 12,
      theory: [
        'Khi đặt tính: viết chữ số hàng đơn vị thẳng hàng đơn vị, hàng chục thẳng hàng chục.',
        'Cộng từ phải sang trái: nếu tổng hàng đơn vị từ 10 trở lên thì nhớ 1 sang hàng chục.',
        'Trừ từ phải sang trái: nếu chữ số bị trừ nhỏ hơn số trừ thì mượn 1 chục (10) rồi nhớ trả 1 ở hàng chục.'
      ],
      tip: '💡 Luôn kiểm tra lại phép trừ bằng phép cộng ngược lại nhé!',
      questions: [
        { q: 'Kết quả của phép tính 38 + 27 là:', opts: ['55', '65', '64', '75'], ans: 1, explain: '8 + 7 = 15 viết 5 nhớ 1; 3 + 2 + 1 = 6 → 65.' },
        { q: 'Kết quả của phép tính 72 − 28 là:', opts: ['44', '54', '46', '56'], ans: 0, explain: '12 − 8 = 4 viết 4 nhớ 1; 7 − 2 − 1 = 4 → 44.' },
        { q: 'Hùng có 45 viên bi, Hùng cho Nam 19 viên bi. Hùng còn lại bao nhiêu viên bi?', opts: ['36 viên', '26 viên', '24 viên', '34 viên'], ans: 1, explain: '45 − 19 = 26 (viên bi).' }
      ]
    },
    {
      id: 'g2-toan-2',
      grade: 2,
      subject: 'toan',
      subjectName: 'Toán',
      source: 'SGK Toán 2',
      isAdvanced: false,
      title: 'Bảng nhân 2, bảng nhân 5 & Phép chia',
      desc: 'Hiểu bản chất phép nhân là tổng các số hạng bằng nhau và làm quen phép chia.',
      stars: 12,
      theory: [
        'Phép nhân là cách viết gọn của tổng nhiều số hạng giống nhau. Ví dụ: 5 + 5 + 5 = 5 × 3 = 15.',
        'Bảng nhân 2: kết quả luôn là số chẵn (2, 4, 6, 8, 10, 12, 14, 16, 18, 20).',
        'Bảng nhân 5: kết quả luôn tận cùng bằng chữ số 0 hoặc 5.'
      ],
      tip: '💡 Đếm theo bàn tay (mỗi bàn tay 5 ngón) giúp thuộc bảng nhân 5 trong 1 phút!',
      questions: [
        { q: 'Tổng 2 + 2 + 2 + 2 + 2 + 2 viết thành phép nhân nào?', opts: ['2 × 5', '2 × 6', '6 × 6', '2 × 4'], ans: 1, explain: 'Số 2 được lấy 6 lần nên viết là 2 × 6 = 12.' },
        { q: 'Mỗi hộp có 5 chiếc bánh. Hỏi 7 hộp như thế có tất cả bao nhiêu chiếc bánh?', opts: ['30 chiếc', '35 chiếc', '40 chiếc', '25 chiếc'], ans: 1, explain: '5 × 7 = 35 (chiếc bánh).' },
        { q: 'Có 18 quả dâu chia đều vào 2 đĩa. Mỗi đĩa có mấy quả dâu?', opts: ['8 quả', '9 quả', '7 quả', '10 quả'], ans: 1, explain: '18 : 2 = 9 (quả dâu).' }
      ]
    },
    {
      id: 'g2-tv-1',
      grade: 2,
      subject: 'tiengviet',
      subjectName: 'Tiếng Việt',
      source: 'SGK Tiếng Việt 2',
      isAdvanced: false,
      title: 'Từ chỉ sự vật, hoạt động, đặc điểm',
      desc: 'Phân loại 3 nhóm từ quan trọng nhất để viết câu hay và đúng ngữ pháp.',
      stars: 12,
      theory: [
        'Từ chỉ sự vật: chỉ người, đồ vật, con vật, cây cối (VD: cô giáo, quyển vở, chú mèo, hoa phượng).',
        'Từ chỉ hoạt động: chỉ việc làm, chuyển động (VD: chạy, nhảy, đọc sách, tưới cây).',
        'Từ chỉ đặc điểm: chỉ màu sắc, hình dáng, tính chất (VD: đỏ thắm, tròn xoe, ngoan ngoãn, ngọt ngào).'
      ],
      tip: '💡 Hãy đặt câu hỏi: "Cái gì/Ai?" → Sự vật; "Làm gì?" → Hoạt động; "Thế nào?" → Đặc điểm!',
      questions: [
        { q: 'Từ nào dưới đây là từ chỉ HOẠT ĐỘNG?', opts: ['quyển sách', 'xinh đẹp', 'nhảy dây', 'bàn học'], ans: 2, explain: '"Nhảy dây" là hoạt động vui chơi.' },
        { q: 'Trong câu "Chú cún con chạy lon ton rất dễ thương", từ chỉ ĐẶC ĐIỂM là:', opts: ['chú cún con', 'chạy', 'dễ thương', 'cả câu'], ans: 2, explain: '"Dễ thương" trả lời cho câu hỏi "thế nào?" → từ chỉ đặc điểm.' },
        { q: 'Nhóm từ nào toàn là từ chỉ SỰ VẬT?', opts: ['bút chì, thước kẻ, cục tẩy', 'chạy, nhảy, hát', 'xanh, đỏ, tím', 'bàn học, viết bài, cao lớn'], ans: 0, explain: 'Bút chì, thước kẻ, cục tẩy đều là đồ dùng học tập (sự vật).' }
      ]
    },
    {
      id: 'g2-ta-1',
      grade: 2,
      subject: 'tienganh',
      subjectName: 'Tiếng Anh',
      source: 'SGK Tiếng Anh 2',
      isAdvanced: false,
      title: 'Numbers 11–20 & Family (Số đếm & Gia đình)',
      desc: 'Học số đếm từ 11 đến 20 và cách giới thiệu thành viên gia đình bằng Tiếng Anh.',
      stars: 12,
      theory: [
        'Thành viên gia đình: Father (bố), Mother (mẹ), Brother (anh/em trai), Sister (chị/em gái), Grandfather (ông), Grandmother (bà).',
        'Số đếm: Eleven (11), Twelve (12), Fifteen (15), Twenty (20).',
        'Hỏi tuổi: "How old are you?" – "I am seven years old."'
      ],
      tip: '💡 Các số từ 13 đến 19 đều có đuôi "-teen" (thirteen, fourteen, fifteen...).',
      questions: [
        { q: 'Số 15 trong Tiếng Anh viết là gì?', opts: ['Fiveteen', 'Fifteen', 'Fifty', 'Fourteen'], ans: 1, explain: '15 = Fifteen (chú ý không viết fiveteen).' },
        { q: '"This is my sister." nghĩa là gì?', opts: ['Đây là anh trai tôi', 'Đây là mẹ tôi', 'Đây là chị/em gái tôi', 'Đây là bà tôi'], ans: 2, explain: 'Sister = chị gái hoặc em gái.' },
        { q: 'Trả lời câu hỏi "How old are you?" khi em 7 tuổi:', opts: ['I am fine.', 'I am seven years old.', 'My name is Seven.', 'It is seven.'], ans: 1, explain: '"I am seven years old." nghĩa là Em 7 tuổi.' }
      ]
    },
    {
      id: 'g2-kh-1',
      grade: 2,
      subject: 'khoahoc',
      subjectName: 'Tự nhiên & Xã hội',
      source: 'SGK TNXH 2',
      isAdvanced: false,
      title: 'Môi trường sống của động vật & 4 Mùa',
      desc: 'Phân biệt động vật sống trên cạn, dưới nước, vừa cạn vừa nước và đặc trưng 4 mùa.',
      stars: 12,
      theory: [
        'Động vật sống trên cạn: voi, hổ, hươu cao cổ, thỏ... Sống dưới nước: cá heo, tôm, cua biển, mực...',
        'Động vật sống được cả trên cạn và dưới nước: ếch, cá sấu, rùa, vịt...',
        'Một năm có 4 mùa: Xuân (ấm áp, hoa nở), Hạ (nắng nóng), Thu (mát mẻ, lá vàng), Đông (lạnh giá).'
      ],
      tip: '💡 Cá heo và cá voi sống dưới nước nhưng thở bằng phổi và nuôi con bằng sữa đấy!',
      questions: [
        { q: 'Con vật nào sau đây sống được CẢ trên cạn và dưới nước?', opts: ['Cá vàng', 'Con ếch', 'Con hươu', 'Con chim đại bàng'], ans: 1, explain: 'Ếch là loài lưỡng cư, sống được cả trên cạn và dưới nước.' },
        { q: 'Mùa nào trong năm thường có thời tiết nắng nóng và hoa phượng nở đỏ rực?', opts: ['Mùa Xuân', 'Mùa Hạ (Hè)', 'Mùa Thu', 'Mùa Đông'], ans: 1, explain: 'Hoa phượng nở báo hiệu mùa Hè (mùa Hạ) đến.' },
        { q: 'Để bảo vệ môi trường sống của động vật, em nên làm gì?', opts: ['Vứt rác xuống sông hồ', 'Bẻ cành cây xanh', 'Không xả rác bừa bãi và trồng cây', 'Săn bắt chim trời'], ans: 2, explain: 'Giữ gìn vệ sinh và trồng cây xanh giúp bảo vệ ngôi nhà của muôn loài.' }
      ]
    },
    // --- BÀI NÂNG CAO LỚP 2 ---
    {
      id: 'g2-nc-1',
      grade: 2,
      subject: 'nangcao',
      subjectName: 'Toán Nâng Cao',
      source: 'Bồi dưỡng HSG Lớp 2',
      isAdvanced: true,
      title: 'Bài toán Nhiều hơn – Ít hơn & Tính tuổi',
      desc: 'Giải quyết các bài toán đố tư duy nhiều bước và quy luật hiệu số tuổi không đổi.',
      stars: 22,
      theory: [
        'Hiệu số tuổi của hai người KHÔNG BAO GIỜ THAY ĐỔI theo thời gian (mỗi năm cả hai cùng tăng thêm 1 tuổi).',
        'Khi giải toán "nhiều hơn/ít hơn", hãy đọc kỹ xem ai nhiều hơn ai để chọn đúng phép cộng hay trừ.',
        'Bài toán trồng cây hai đầu đường: Số cây = Số khoảng cách + 1.'
      ],
      tip: '💡 Mẹo vàng: Năm nay anh hơn em 4 tuổi thì 10 năm nữa anh VẪN hơn em 4 tuổi!',
      questions: [
        { q: 'Năm nay chị 12 tuổi, em 7 tuổi. Hỏi 5 năm nữa chị hơn em bao nhiêu tuổi?', opts: ['10 tuổi', '5 tuổi', '7 tuổi', '12 tuổi'], ans: 1, explain: 'Hiệu số tuổi không đổi theo thời gian: 12 − 7 = 5 (tuổi).' },
        { q: 'An có 18 quyển truyện, Bình có nhiều hơn An 6 quyển nhưng ít hơn Chi 4 quyển. Hỏi Chi có bao nhiêu quyển truyện?', opts: ['24 quyển', '28 quyển', '20 quyển', '22 quyển'], ans: 1, explain: 'Bình có: 18 + 6 = 24 quyển. Chi có: 24 + 4 = 28 quyển.' },
        { q: 'Một đoạn đường dài 20m, người ta trồng cây cách đều nhau 5m, trồng ở cả hai đầu đường. Hỏi có mấy cây?', opts: ['4 cây', '5 cây', '6 cây', '3 cây'], ans: 1, explain: 'Số khoảng cách là 20 : 5 = 4. Vì trồng cả hai đầu nên số cây là 4 + 1 = 5 cây.' }
      ]
    }
  ]
};

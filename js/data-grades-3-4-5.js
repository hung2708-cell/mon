// =========================================================
// Dữ liệu SGK & Bài Nâng Cao: LỚP 3, LỚP 4 và LỚP 5
// Tổng hợp từ SGK GDPT 2018 & Kiến thức mở rộng Internet
// =========================================================

window.CURRICULUM_DATA = window.CURRICULUM_DATA || {};

// ===================== LỚP 3 =====================
window.CURRICULUM_DATA[3] = {
  title: 'Chinh phục Lớp 3 siêu đỉnh! 🍀',
  badge: 'LỚP 3 • BỨT PHÁ KIẾN THỨC',
  desc: 'Thành thạo bảng cửu chương 6–9, chu vi diện tích hình học, biện pháp so sánh trong Tiếng Việt, Tiếng Anh cơ bản và khám phá Hệ Mặt Trời.',
  lessons: [
    {
      id: 'g3-toan-1',
      grade: 3,
      subject: 'toan',
      subjectName: 'Toán',
      source: 'SGK Toán 3',
      isAdvanced: false,
      title: 'Bảng nhân chia 6, 7, 8, 9 & Thứ tự phép tính',
      desc: 'Tính giá trị biểu thức có dấu ngoặc và quy tắc "nhân chia trước, cộng trừ sau".',
      stars: 14,
      theory: [
        'Biểu thức chỉ có cộng, trừ (hoặc chỉ có nhân, chia): tính từ TRÁI sang PHẢI.',
        'Biểu thức có cả cộng, trừ, nhân, chia: thực hiện NHÂN, CHIA trước; CỘNG, TRỪ sau.',
        'Biểu thức có dấu ngoặc đơn ( ): luôn tính trong ngoặc trước tiên!'
      ],
      tip: '💡 Thần chú: "Trong ngoặc trước → Nhân chia kế tiếp → Cộng trừ sau cùng!"',
      questions: [
        { q: 'Giá trị của biểu thức 15 + 5 × 4 là:', opts: ['80', '35', '24', '45'], ans: 1, explain: 'Thực hiện nhân trước: 5 × 4 = 20, sau đó 15 + 20 = 35.' },
        { q: 'Giá trị của biểu thức (24 + 12) : 6 là:', opts: ['26', '6', '8', '4'], ans: 1, explain: 'Tính trong ngoặc trước: 24 + 12 = 36, sau đó 36 : 6 = 6.' },
        { q: 'Kết quả của phép nhân 8 × 9 là:', opts: ['64', '72', '81', '63'], ans: 1, explain: '8 × 9 = 72.' }
      ]
    },
    {
      id: 'g3-toan-2',
      grade: 3,
      subject: 'toan',
      subjectName: 'Toán',
      source: 'SGK Toán 3',
      isAdvanced: false,
      title: 'Chu vi & Diện tích Hình chữ nhật, Hình vuông',
      desc: 'Ghi nhớ nhanh 4 công thức hình học nền tảng cực quan trọng ở Tiểu học.',
      stars: 14,
      theory: [
        'Chu vi hình chữ nhật = (Chiều dài + Chiều rộng) × 2 (cùng đơn vị đo).',
        'Diện tích hình chữ nhật = Chiều dài × Chiều rộng.',
        'Chu vi hình vuông = Độ dài 1 cạnh × 4. Diện tích hình vuông = Cạnh × Cạnh.'
      ],
      tip: '💡 Đơn vị đo diện tích luôn có chữ "vuông" (cm², dm², m²)!',
      questions: [
        { q: 'Một hình chữ nhật có chiều dài 9 cm, chiều rộng 5 cm. Chu vi của nó là:', opts: ['14 cm', '28 cm', '45 cm', '24 cm'], ans: 1, explain: 'Chu vi = (9 + 5) × 2 = 28 (cm).' },
        { q: 'Diện tích hình vuông có cạnh dài 7 cm là:', opts: ['28 cm²', '49 cm²', '14 cm²', '35 cm²'], ans: 1, explain: 'Diện tích hình vuông = 7 × 7 = 49 (cm²).' },
        { q: 'Một sân chơi hình vuông có chu vi là 36 m. Độ dài một cạnh sân chơi là:', opts: ['6 m', '9 m', '12 m', '8 m'], ans: 1, explain: 'Cạnh = Chu vi : 4 = 36 : 4 = 9 (m).' }
      ]
    },
    {
      id: 'g3-tv-1',
      grade: 3,
      subject: 'tiengviet',
      subjectName: 'Tiếng Việt',
      source: 'SGK Tiếng Việt 3',
      isAdvanced: false,
      title: 'Biện pháp So sánh & Dấu câu (Chấm, Phẩy, Chấm than)',
      desc: 'Nhận biết hình ảnh so sánh sinh động giúp câu văn giàu cảm xúc hơn.',
      stars: 14,
      theory: [
        'So sánh là đối chiếu sự vật này với sự vật khác có nét tương đồng để tăng sức gợi hình.',
        'Các từ so sánh thường gặp: như, giống như, tựa như, bằng, hơn, là...',
        'Ví dụ: "Trẻ em như búp trên cành." (So sánh trẻ em với búp trên cành).'
      ],
      tip: '💡 Khi thấy từ "như", "tựa như", "giống như" nối hai sự vật, đó chính là phép so sánh!',
      questions: [
        { q: 'Trong câu "Mặt trời đỏ rực như một hòn lửa khổng lồ", mặt trời được so sánh với gì?', opts: ['Bầu trời', 'Hòn lửa khổng lồ', 'Đám mây', 'Cánh đồng'], ans: 1, explain: 'Từ so sánh là "như", nối "Mặt trời" với "một hòn lửa khổng lồ".' },
        { q: 'Cuối câu cảm "Ôi, bông hoa hồng này đẹp quá" cần đặt dấu gì?', opts: ['Dấu chấm hỏi (?)', 'Dấu phẩy (,)', 'Dấu chấm than (!)', 'Dấu hai chấm (:)'], ans: 2, explain: 'Câu bộc lộ cảm xúc ngạc nhiên, khen ngợi kết thúc bằng dấu chấm than (!).' },
        { q: 'Câu nào sau đây có sử dụng biện pháp so sánh?', opts: ['Hôm nay trời nắng đẹp.', 'Bé Mai đang học bài.', 'Tiếng suối trong như tiếng hát xa.', 'Em rất yêu gia đình em.'], ans: 2, explain: '"Tiếng suối" được so sánh với "tiếng hát xa" qua từ "như".' }
      ]
    },
    {
      id: 'g3-ta-1',
      grade: 3,
      subject: 'tienganh',
      subjectName: 'Tiếng Anh',
      source: 'SGK Tiếng Anh 3',
      isAdvanced: false,
      title: 'School Things & Hobbies (Đồ dùng học tập & Sở thích)',
      desc: 'Giao tiếp về đồ dùng học tập và nói về sở thích của bản thân bằng Tiếng Anh.',
      stars: 14,
      theory: [
        'Đồ dùng học tập: Book (sách), Notebook (vở), Ruler (thước kẻ), Pencil case (hộp bút), School bag (cặp sách).',
        'Hỏi sở thích: "What is your hobby?" → "I like + V-ing" (Ví dụ: I like swimming / I like drawing).',
        'Mẫu câu "Do you have a ruler?" – "Yes, I do." / "No, I don\'t."'
      ],
      tip: '💡 Sau "I like ..." luôn thêm đuôi "-ing" vào động từ nhé (singing, reading, cooking)!',
      questions: [
        { q: 'Chọn câu trả lời đúng: "What is your hobby?"', opts: ['I like reading books.', 'It is a book.', 'I am nine years old.', 'Yes, I do.'], ans: 0, explain: 'Hỏi về sở thích → trả lời bằng "I like + V-ing".' },
        { q: 'Từ "Pencil case" nghĩa là gì?', opts: ['Cái bút chì', 'Hộp bút', 'Cục tẩy', 'Quyển vở'], ans: 1, explain: 'Pencil case = Hộp đựng bút.' },
        { q: 'Điền từ đúng: "Do you have a school bag?" – "Yes, I ___."', opts: ['am', 'do', 'does', 'have'], ans: 1, explain: 'Câu hỏi bắt đầu bằng "Do you..." trả lời là "Yes, I do."' }
      ]
    },
    {
      id: 'g3-kh-1',
      grade: 3,
      subject: 'khoahoc',
      subjectName: 'Tự nhiên & Xã hội',
      source: 'SGK TNXH 3 & Internet',
      isAdvanced: false,
      title: 'Trái Đất, Mặt Trăng & Hệ Mặt Trời',
      desc: 'Khám phá vũ trụ kỳ thú: tại sao có ngày và đêm, các hành tinh trong Hệ Mặt Trời.',
      stars: 14,
      theory: [
        'Trái Đất có dạng hình cầu, tự quay quanh trục của nó (tạo ra ngày và đêm) và quay quanh Mặt Trời (tạo ra 1 năm = 365 ngày).',
        'Mặt Trời là một ngôi sao tự phát sáng; Trái Đất là hành tinh; Mặt Trăng là vệ tinh tự nhiên của Trái Đất.',
        'Hệ Mặt Trời có 8 hành tinh (Trái Đất là hành tinh thứ 3 tính từ Mặt Trời).'
      ],
      tip: '💡 Mặt Trăng không tự phát sáng mà phản chiếu ánh sáng từ Mặt Trời!',
      questions: [
        { q: 'Hiện tượng ngày và đêm trên Trái Đất xảy ra do đâu?', opts: ['Do Mặt Trăng che Mặt Trời', 'Do Trái Đất tự quay quanh trục của nó', 'Do mây bay ngang qua', 'Do gió thổi'], ans: 1, explain: 'Phần Trái Đất hướng về Mặt Trời là ban ngày, phần khuất ánh sáng là ban đêm.' },
        { q: 'Mặt Trăng là gì của Trái Đất?', opts: ['Ngôi sao', 'Vệ tinh tự nhiên', 'Sao chổi', 'Hành tinh lớn nhất'], ans: 1, explain: 'Mặt Trăng quay quanh Trái Đất và là vệ tinh tự nhiên duy nhất của Trái Đất.' },
        { q: 'Hệ Mặt Trời có tất cả bao nhiêu hành tinh?', opts: ['6 hành tinh', '7 hành tinh', '8 hành tinh', '10 hành tinh'], ans: 2, explain: 'Hệ Mặt Trời gồm 8 hành tinh: Thủy, Kim, Trái Đất, Hỏa, Mộc, Thổ, Thiên Vương, Hải Vương.' }
      ]
    },
    // --- BÀI NÂNG CAO LỚP 3 ---
    {
      id: 'g3-nc-1',
      grade: 3,
      subject: 'nangcao',
      subjectName: 'Toán Nâng Cao',
      source: 'Bồi dưỡng HSG Lớp 3',
      isAdvanced: true,
      title: 'Tính ngược từ cuối & Phép chia có dư',
      desc: 'Luyện kỹ năng giải toán Olympic Tiểu học bằng phương pháp suy luận ngược cực hay.',
      stars: 25,
      theory: [
        'Trong phép chia có dư: Số dư LUÔN BÉ HƠN số chia. Số dư lớn nhất có thể = Số chia − 1.',
        'Số bị chia = Thương × Số chia + Số dư.',
        'Phương pháp tính ngược từ cuối: Đi ngược lại từ kết quả cuối cùng, đổi phép cộng thành trừ, nhân thành chia.'
      ],
      tip: '💡 Gặp bài "Tìm một số biết rằng..." hãy vẽ sơ đồ mũi tên rồi đi ngược lại!',
      questions: [
        { q: 'Trong một phép chia cho 7, số dư lớn nhất có thể là bao nhiêu?', opts: ['7', '6', '5', '8'], ans: 1, explain: 'Số dư luôn bé hơn số chia nên số dư lớn nhất là 7 − 1 = 6.' },
        { q: 'Tìm một số biết rằng lấy số đó nhân với 4 rồi cộng thêm 8 thì được 40.', opts: ['6', '8', '10', '12'], ans: 1, explain: 'Tính ngược: 40 − 8 = 32; 32 : 4 = 8. Thử lại: 8 × 4 + 8 = 40 (Đúng!).' },
        { q: 'Có 35 bạn học sinh đi thuyền, mỗi thuyền chở tối đa 4 bạn. Cần ít nhất mấy chiếc thuyền để chở hết tất cả các bạn?', opts: ['8 thuyền', '9 thuyền', '7 thuyền', '10 thuyền'], ans: 1, explain: '35 : 4 = 8 (dư 3 bạn). Cần thêm 1 thuyền cho 3 bạn dư → 8 + 1 = 9 thuyền.' }
      ]
    }
  ]
};

// ===================== LỚP 4 =====================
window.CURRICULUM_DATA[4] = {
  title: 'Tự tin tỏa sáng Lớp 4! 🐬',
  badge: 'LỚP 4 • KHÁM PHÁ CHUYÊN SÂU',
  desc: 'Làm chủ Phân số, bài toán Trung bình cộng & Tổng – Hiệu, Danh từ – Động từ – Tính từ, Tiếng Anh thì Hiện tại tiếp diễn và Khoa học – Lịch sử.',
  lessons: [
    {
      id: 'g4-toan-1',
      grade: 4,
      subject: 'toan',
      subjectName: 'Toán',
      source: 'SGK Toán 4',
      isAdvanced: false,
      title: 'Phân số & Các phép tính với Phân số',
      desc: 'Hiểu tử số, mẫu số, rút gọn, quy đồng và cộng trừ nhân chia phân số.',
      stars: 15,
      theory: [
        'Phân số gồm tử số (ở trên) và mẫu số (ở dưới, khác 0). Nếu tử < mẫu thì phân số < 1; tử = mẫu thì = 1; tử > mẫu thì > 1.',
        'Cộng/trừ hai phân số cùng mẫu: cộng/trừ tử số và giữ nguyên mẫu số.',
        'Nhân hai phân số: lấy tử nhân tử, mẫu nhân mẫu. Chia hai phân số: nhân với phân số đảo ngược.'
      ],
      tip: '💡 Chia phân số = "Giữ nguyên số đầu, đổi chia thành nhân, lộn ngược số sau!"',
      questions: [
        { q: 'Phân số nào dưới đây bằng phân số 2/3?', opts: ['4/9', '6/9', '4/5', '3/2'], ans: 1, explain: 'Nhân cả tử và mẫu của 2/3 với 3 ta được 6/9.' },
        { q: 'Kết quả của phép tính 3/7 + 2/7 là:', opts: ['5/14', '5/7', '6/7', '1/7'], ans: 1, explain: 'Cộng hai phân số cùng mẫu: (3 + 2)/7 = 5/7.' },
        { q: 'Kết quả của phép tính 2/5 × 3/4 (đã rút gọn) là:', opts: ['5/9', '6/20', '3/10', '8/15'], ans: 2, explain: '(2 × 3) / (5 × 4) = 6/20, rút gọn chia cho 2 được 3/10.' }
      ]
    },
    {
      id: 'g4-toan-2',
      grade: 4,
      subject: 'toan',
      subjectName: 'Toán',
      source: 'SGK Toán 4',
      isAdvanced: false,
      title: 'Trung bình cộng & Bài toán Tìm hai số khi biết Tổng và Hiệu',
      desc: 'Hai dạng toán kinh điển giúp em giải nhanh mọi bài toán có lời văn lớp 4.',
      stars: 15,
      theory: [
        'Trung bình cộng của nhiều số = Tổng các số đó chia cho số các số hạng.',
        'Bài toán Tổng – Hiệu: Số lớn = (Tổng + Hiệu) : 2 ; Số bé = (Tổng − Hiệu) : 2.',
        'Dấu hiệu chia hết cho 2 (tận cùng chẵn), chia hết cho 5 (tận cùng 0 hoặc 5), chia hết cho 3 và 9 (tổng các chữ số chia hết cho 3 hoặc 9).'
      ],
      tip: '💡 Nhớ câu: "Muốn tìm Số Lớn cộng vào chia đôi, muốn tìm Số Bé trừ thôi chia hai!"',
      questions: [
        { q: 'Trung bình cộng của ba số 12, 18 và 24 là:', opts: ['16', '18', '20', '54'], ans: 1, explain: '(12 + 18 + 24) : 3 = 54 : 3 = 18.' },
        { q: 'Tổng của hai số là 50, hiệu của hai số là 10. Số lớn là bao nhiêu?', opts: ['20', '30', '40', '25'], ans: 1, explain: 'Số lớn = (50 + 10) : 2 = 30.' },
        { q: 'Số nào dưới đây chia hết cho CẢ 2, 3 và 5?', opts: ['125', '150', '135', '140'], ans: 1, explain: '150 tận cùng là 0 (chia hết cho 2 và 5), tổng chữ số 1+5+0=6 (chia hết cho 3).' }
      ]
    },
    {
      id: 'g4-tv-1',
      grade: 4,
      subject: 'tiengviet',
      subjectName: 'Tiếng Việt',
      source: 'SGK Tiếng Việt 4',
      isAdvanced: false,
      title: 'Danh từ, Động từ, Tính từ & Nhân hóa',
      desc: 'Nhận diện chuẩn xác 3 từ loại chính và biện pháp nhân hóa làm sinh động câu văn.',
      stars: 15,
      theory: [
        'Danh từ: chỉ sự vật (người, vật, hiện tượng, khái niệm). Động từ: chỉ hoạt động, trạng thái. Tính từ: chỉ đặc điểm, tính chất.',
        'Nhân hóa: gọi hoặc tả con vật, cây cối, đồ vật bằng những từ ngữ vốn dùng cho con người (VD: bác Gấu, chị Ong, ông Mặt Trời mỉm cười).'
      ],
      tip: '💡 Nhân hóa giúp thế giới thiên nhiên trở nên gần gũi như những người bạn!',
      questions: [
        { q: 'Từ "rực rỡ" thuộc từ loại nào?', opts: ['Danh từ', 'Động từ', 'Tính từ', 'Đại từ'], ans: 2, explain: '"Rực rỡ" miêu tả đặc điểm màu sắc, ánh sáng → Tính từ.' },
        { q: 'Câu thơ "Ông trời mặc áo giáp đen / Ra trận" sử dụng biện pháp nghệ thuật gì?', opts: ['So sánh', 'Nhân hóa', 'Điệp ngữ', 'Chơi chữ'], ans: 1, explain: 'Gọi trời là "Ông", tả trời "mặc áo giáp, ra trận" như con người → Nhân hóa.' },
        { q: 'Từ nào sau đây là ĐỘNG TỪ?', opts: ['Cơn mưa', 'Lấp lánh', 'Suy nghĩ', 'Bầu trời'], ans: 2, explain: '"Suy nghĩ" chỉ hoạt động trí óc → Động từ.' }
      ]
    },
    {
      id: 'g4-ta-1',
      grade: 4,
      subject: 'tienganh',
      subjectName: 'Tiếng Anh',
      source: 'SGK Tiếng Anh 4',
      isAdvanced: false,
      title: 'Present Continuous & Daily Routines',
      desc: 'Diễn tả hành động đang diễn ra (Thì Hiện tại tiếp diễn) và thời gian biểu hàng ngày.',
      stars: 15,
      theory: [
        'Thì Hiện tại tiếp diễn: S + am / is / are + V-ing (diễn tả việc ĐANG xảy ra ngay lúc nói).',
        'I am (I\'m) | He / She / It is | You / We / They are.',
        'Hỏi giờ: "What time do you get up?" – "I get up at six o\'clock."'
      ],
      tip: '💡 Thấy chữ "now" hoặc "at the moment" → chọn ngay cấu trúc am/is/are + V-ing!',
      questions: [
        { q: 'Chọn đáp án đúng: "She ___ listening to music now."', opts: ['am', 'is', 'are', 'do'], ans: 1, explain: 'Chủ ngữ "She" đi với "is" + V-ing.' },
        { q: 'Điền vào chỗ trống: "They are ___ football in the yard."', opts: ['play', 'plays', 'playing', 'played'], ans: 2, explain: 'Sau "are" trong thì hiện tại tiếp diễn phải dùng V-ing (playing).' },
        { q: '"I go to school at seven o\'clock." nghĩa là gì?', opts: ['Tôi thức dậy lúc 7 giờ', 'Tôi đi học lúc 7 giờ đúng', 'Tôi ăn tối lúc 7 giờ', 'Tôi đi ngủ lúc 7 giờ'], ans: 1, explain: 'go to school = đi học; seven o\'clock = 7 giờ đúng.' }
      ]
    },
    {
      id: 'g4-kh-1',
      grade: 4,
      subject: 'khoahoc',
      subjectName: 'Khoa học & Lịch sử',
      source: 'SGK Khoa học & LS-ĐL 4',
      isAdvanced: false,
      title: 'Vòng tuần hoàn của nước & Các triều đại lịch sử',
      desc: 'Tìm hiểu sự chuyển thể của nước trong tự nhiên và những mốc son lịch sử Việt Nam.',
      stars: 15,
      theory: [
        'Nước tồn tại ở 3 thể: Rắn (nước đá), Lỏng (nước uống), Khí (hơi nước).',
        'Vòng tuần hoàn: Nước bay hơi → ngưng tụ thành mây → rơi xuống thành mưa → chảy ra sông biển.',
        'Lịch sử: Ngô Quyền đánh tan quân Nam Hán trên sông Bạch Đằng năm 938, mở ra thời kỳ độc lập lâu dài.'
      ],
      tip: '💡 Nhiệt độ nước đóng băng là 0°C và nước sôi là 100°C!',
      questions: [
        { q: 'Nước sôi ở nhiệt độ bao nhiêu độ C?', opts: ['0°C', '50°C', '100°C', '80°C'], ans: 2, explain: 'Ở áp suất thường, nước sôi ở 100°C và đóng băng ở 0°C.' },
        { q: 'Ai là vị anh hùng lãnh đạo chiến thắng trên sông Bạch Đằng năm 938?', opts: ['Lý Thường Kiệt', 'Ngô Quyền', 'Đinh Bộ Lĩnh', 'Lê Lợi'], ans: 1, explain: 'Năm 938, Ngô Quyền dùng trận địa cọc ngầm đánh tan quân Nam Hán.' },
        { q: 'Hiện tượng hơi nước gặp lạnh biến thành những hạt nước nhỏ tạo nên mây gọi là gì?', opts: ['Bay hơi', 'Ngưng tụ', 'Đông đặc', 'Nóng chảy'], ans: 1, explain: 'Hơi nước (khí) chuyển sang lỏng gọi là sự ngưng tụ.' }
      ]
    },
    // --- BÀI NÂNG CAO LỚP 4 ---
    {
      id: 'g4-nc-1',
      grade: 4,
      subject: 'nangcao',
      subjectName: 'Toán Nâng Cao',
      source: 'Bồi dưỡng HSG Lớp 4',
      isAdvanced: true,
      title: 'Tính nhanh dãy số cách đều & Toán Tổng – Tỉ',
      desc: 'Công thức tính tổng dãy số Gauss và giải nhanh bài toán Tổng – Tỉ số.',
      stars: 28,
      theory: [
        'Số số hạng của dãy cách đều = (Số cuối − Số đầu) : Khoảng cách + 1.',
        'Tổng dãy số cách đều = (Số đầu + Số cuối) × Số số hạng : 2.',
        'Toán Tổng – Tỉ: Tìm tổng số phần bằng nhau → Giá trị 1 phần = Tổng : Tổng số phần.'
      ],
      tip: '💡 Nhà toán học Gauss tính 1 + 2 + ... + 100 = 5050 chỉ trong vài giây nhờ công thức ghép cặp đầu – cuối!',
      questions: [
        { q: 'Tính nhanh tổng: 1 + 2 + 3 + ... + 10 = ?', opts: ['45', '50', '55', '60'], ans: 2, explain: 'Có 10 số hạng: (1 + 10) × 10 : 2 = 55.' },
        { q: 'Tổng hai số là 45, số bé bằng 2/3 số lớn. Tìm số lớn.', opts: ['18', '27', '30', '25'], ans: 1, explain: 'Tổng số phần: 2 + 3 = 5 phần. Số lớn = 45 : 5 × 3 = 27.' },
        { q: 'Dãy số 2, 4, 6, ..., 20 có tất cả bao nhiêu số hạng?', opts: ['9 số', '10 số', '11 số', '20 số'], ans: 1, explain: '(20 − 2) : 2 + 1 = 10 (số hạng).' }
      ]
    }
  ]
};

// ===================== LỚP 5 =====================
window.CURRICULUM_DATA[5] = {
  title: 'Chinh phục đỉnh cao Lớp 5! 🚀',
  badge: 'LỚP 5 • SẴN SÀNG VÀO LỚP 6',
  desc: 'Thành thạo Số thập phân, Tỉ số phần trăm, Toán chuyển động đều, Câu ghép Tiếng Việt, Tiếng Anh Thì quá khứ đơn và ôn thi CLC.',
  lessons: [
    {
      id: 'g5-toan-1',
      grade: 5,
      subject: 'toan',
      subjectName: 'Toán',
      source: 'SGK Toán 5',
      isAdvanced: false,
      title: 'Số thập phân & Tỉ số phần trăm (%)',
      desc: 'Đổi phân số ra số thập phân, tính tỉ số phần trăm và ứng dụng thực tế (giảm giá, lãi suất).',
      stars: 16,
      theory: [
        'Số thập phân gồm phần nguyên (trước dấu phẩy) và phần thập phân (sau dấu phẩy).',
        'Muốn tìm tỉ số phần trăm của A và B: lấy A chia B, rồi nhân kết quả với 100 và viết thêm ký hiệu %.',
        'Muốn tìm a% của số M: lấy M × a : 100.'
      ],
      tip: '💡 Mẹo tính nhanh: 50% là 1/2 (chia 2), 25% là 1/4 (chia 4), 10% là 1/10 (chia 10)!',
      questions: [
        { q: 'Phân số 3/4 viết dưới dạng số thập phân là:', opts: ['0,34', '0,75', '0,25', '3,4'], ans: 1, explain: '3 : 4 = 0,75.' },
        { q: 'Lớp 5A có 40 học sinh, trong đó có 10 học sinh giỏi Toán. Tỉ số phần trăm học sinh giỏi Toán là:', opts: ['20%', '25%', '40%', '10%'], ans: 1, explain: '10 : 40 = 0,25 = 25%.' },
        { q: 'Một chiếc cặp giá 200.000 đồng được giảm giá 15%. Số tiền được giảm là:', opts: ['15.000 đồng', '20.000 đồng', '30.000 đồng', '35.000 đồng'], ans: 2, explain: '200.000 × 15 : 100 = 30.000 (đồng).' }
      ]
    },
    {
      id: 'g5-toan-2',
      grade: 5,
      subject: 'toan',
      subjectName: 'Toán',
      source: 'SGK Toán 5',
      isAdvanced: false,
      title: 'Toán Chuyển động đều (v, s, t) & Hình tròn',
      desc: 'Nắm vững bộ 3 công thức Quãng đường – Vận tốc – Thời gian và Diện tích hình tròn.',
      stars: 16,
      theory: [
        'Quãng đường: s = v × t | Vận tốc: v = s : t | Thời gian: t = s : v.',
        'Chu vi hình tròn: C = d × 3,14 = r × 2 × 3,14.',
        'Diện tích hình tròn: S = r × r × 3,14 (với r là bán kính, d là đường kính).'
      ],
      tip: '💡 Luôn kiểm tra đơn vị phải khớp nhau (km/giờ đi với km và giờ)!',
      questions: [
        { q: 'Một ô tô đi với vận tốc 55 km/giờ trong 2 giờ. Quãng đường ô tô đi được là:', opts: ['100 km', '110 km', '120 km', '27,5 km'], ans: 1, explain: 's = v × t = 55 × 2 = 110 (km).' },
        { q: 'Hình tròn có bán kính r = 5 cm. Diện tích hình tròn đó là:', opts: ['31,4 cm²', '78,5 cm²', '15,7 cm²', '25 cm²'], ans: 1, explain: 'S = 5 × 5 × 3,14 = 78,5 (cm²).' },
        { q: 'Một người đi xe đạp quãng đường 30 km hết 2 giờ 30 phút. Vận tốc của người đó là:', opts: ['15 km/giờ', '12 km/giờ', '10 km/giờ', '14 km/giờ'], ans: 1, explain: 'Đổi 2 giờ 30 phút = 2,5 giờ. Vận tốc v = 30 : 2,5 = 12 (km/giờ).' }
      ]
    },
    {
      id: 'g5-tv-1',
      grade: 5,
      subject: 'tiengviet',
      subjectName: 'Tiếng Việt',
      source: 'SGK Tiếng Việt 5',
      isAdvanced: false,
      title: 'Câu ghép, Quan hệ từ & Từ đồng âm – Từ nhiều nghĩa',
      desc: 'Phân biệt từ đồng âm với từ nhiều nghĩa và cách nối các vế câu ghép chuẩn xác.',
      stars: 16,
      theory: [
        'Câu ghép là câu do nhiều vế câu ghép lại; mỗi vế câu ghép thường có cấu tạo giống một câu đơn (đủ Chủ ngữ – Vị ngữ).',
        'Các cặp quan hệ từ hay dùng: Vì... nên... (nguyên nhân – kết quả), Tuy... nhưng... (tương phản), Nếu... thì... (điều kiện).',
        'Từ đồng âm: phát âm giống nhau nhưng nghĩa hoàn toàn khác nhau (VD: con kiến bò – đĩa thịt bò).'
      ],
      tip: '💡 Phân biệt nhanh: Từ nhiều nghĩa luôn có nét nghĩa chung (chân người – chân bàn đều ở dưới nâng đỡ), còn từ đồng âm thì không liên quan gì nhau!',
      questions: [
        { q: 'Cặp quan hệ từ "Tuy ... nhưng ..." biểu thị mối quan hệ gì?', opts: ['Nguyên nhân – Kết quả', 'Tương phản', 'Điều kiện – Kết quả', 'Tăng tiến'], ans: 1, explain: '"Tuy... nhưng..." thể hiện hai vế câu có ý trái ngược, tương phản nhau.' },
        { q: 'Trong hai cụm từ "lưỡi dao" và "cái lưỡi", từ "lưỡi" là:', opts: ['Từ đồng âm', 'Từ nhiều nghĩa', 'Từ trái nghĩa', 'Từ đồng nghĩa'], ans: 1, explain: 'Đều có nét nghĩa chung về hình dáng dẹt, mỏng → Từ nhiều nghĩa.' },
        { q: 'Từ "đá" trong "hòn đá" và "đá bóng" là:', opts: ['Từ nhiều nghĩa', 'Từ đồng âm', 'Từ láy', 'Tính từ'], ans: 1, explain: 'Một bên là danh từ (vật chất), một bên là động từ (hành động chân), nghĩa khác hẳn nhau → Từ đồng âm.' }
      ]
    },
    {
      id: 'g5-ta-1',
      grade: 5,
      subject: 'tienganh',
      subjectName: 'Tiếng Anh',
      source: 'SGK Tiếng Anh 5',
      isAdvanced: false,
      title: 'Past Simple & Future Plans (Quá khứ đơn & Tương lai)',
      desc: 'Kể lại kỳ nghỉ đã qua bằng thì Quá khứ đơn và nói về dự định cuối tuần với "be going to".',
      stars: 16,
      theory: [
        'Thì Quá khứ đơn dùng cho việc đã xảy ra và kết thúc (yesterday, last week, last summer).',
        'Động từ có quy tắc thêm "-ed" (played, visited). Bất quy tắc: go → went, see → saw, eat → ate, buy → bought.',
        'Dự định tương lai: S + am/is/are + going to + V (VD: I am going to visit Ha Long Bay).'
      ],
      tip: '💡 Trong câu hỏi và câu phủ định Quá khứ đơn (có "did" / "didn\'t"), động từ chính trở về nguyên mẫu nhé!',
      questions: [
        { q: 'Chọn đáp án đúng: "Last summer, my family ___ to Da Nang."', opts: ['go', 'goes', 'went', 'going'], ans: 2, explain: '"Last summer" là dấu hiệu Quá khứ đơn; quá khứ của "go" là "went".' },
        { q: 'Điền vào chỗ trống: "Did you ___ the zoo yesterday?"', opts: ['visited', 'visit', 'visiting', 'visits'], ans: 1, explain: 'Đã có trợ động từ "Did" ở đầu câu nên động từ chính giữ nguyên mẫu "visit".' },
        { q: 'Câu nào diễn tả dự định sẽ làm vào cuối tuần tới?', opts: ['I played chess yesterday.', 'I am going to visit my grandparents.', 'I am eating lunch now.', 'I went to school.'], ans: 1, explain: '"am going to + V" dùng để nói về dự định trong tương lai.' }
      ]
    },
    {
      id: 'g5-kh-1',
      grade: 5,
      subject: 'khoahoc',
      subjectName: 'Khoa học & Địa lý',
      source: 'SGK Khoa học & LS-ĐL 5',
      isAdvanced: false,
      title: 'Năng lượng sạch & Địa lý Việt Nam – Thế giới',
      desc: 'Tìm hiểu năng lượng tái tạo (mặt trời, gió) và vị trí địa lý, các châu lục trên thế giới.',
      stars: 16,
      theory: [
        'Năng lượng tái tạo (sạch): năng lượng Mặt Trời, gió, nước chảy — không gây ô nhiễm môi trường.',
        'Việt Nam nằm ở khu vực Đông Nam Á, có hình chữ S, giáp Trung Quốc (Bắc), Lào và Campuchia (Tây), Biển Đông (Đông và Nam).',
        'Trái Đất có 6 châu lục (Á, Âu, Phi, Mỹ, Đại Dương, Nam Cực) và 4 đại dương lớn (Thái Bình Dương lớn nhất).'
      ],
      tip: '💡 Thái Bình Dương là đại dương lớn nhất và sâu nhất trên Trái Đất!',
      questions: [
        { q: 'Nguồn năng lượng nào sau đây là năng lượng sạch, tái tạo?', opts: ['Than đá', 'Dầu mỏ', 'Năng lượng gió và Mặt Trời', 'Khí đốt'], ans: 2, explain: 'Gió và Mặt Trời là nguồn năng lượng vô tận và thân thiện với môi trường.' },
        { q: 'Đại dương nào có diện tích lớn nhất trên Trái Đất?', opts: ['Đại Tây Dương', 'Ấn Độ Dương', 'Thái Bình Dương', 'Bắc Băng Dương'], ans: 2, explain: 'Thái Bình Dương chiếm gần 1/3 diện tích bề mặt Trái Đất.' },
        { q: 'Việt Nam nằm ở châu lục nào?', opts: ['Châu Âu', 'Châu Á', 'Châu Phi', 'Châu Mỹ'], ans: 1, explain: 'Việt Nam thuộc khu vực Đông Nam Á, nằm ở Châu Á.' }
      ]
    },
    // --- BÀI NÂNG CAO LỚP 5 ---
    {
      id: 'g5-nc-1',
      grade: 5,
      subject: 'nangcao',
      subjectName: 'Toán Nâng Cao CLC',
      source: 'Ôn thi Lớp 6 CLC',
      isAdvanced: true,
      title: 'Chuyển động ngược chiều & Bài toán Gà – Chó (Giả thiết tạm)',
      desc: 'Chinh phục các bài toán nâng cao luyện thi trường Chất lượng cao lớp 6.',
      stars: 30,
      theory: [
        'Hai xe đi ngược chiều gặp nhau: Thời gian gặp nhau = Quãng đường AB : (v1 + v2).',
        'Hai xe đi cùng chiều đuổi kịp nhau: Thời gian đuổi kịp = Khoảng cách ban đầu : (v1 − v2).',
        'Phương pháp giả thiết tạm (bài toán Gà – Chó): Giả sử tất cả đều là gà (2 chân) để tìm số chân hụt đi, từ đó tìm số chó!'
      ],
      tip: '💡 Ngược chiều thì CỘNG hai vận tốc; Cùng chiều đuổi nhau thì TRỪ hai vận tốc!',
      questions: [
        { q: 'Hai ô tô xuất phát cùng lúc từ A và B cách nhau 180 km đi ngược chiều nhau với vận tốc 40 km/h và 50 km/h. Sau mấy giờ hai xe gặp nhau?', opts: ['1,5 giờ', '2 giờ', '2,5 giờ', '3 giờ'], ans: 1, explain: 'Tổng vận tốc: 40 + 50 = 90 km/h. Thời gian gặp nhau = 180 : 90 = 2 (giờ).' },
        { q: 'Vừa gà vừa chó, bó lại cho tròn, 36 con, 100 chân chẵn. Hỏi có bao nhiêu con chó?', opts: ['14 con', '22 con', '16 con', '20 con'], ans: 0, explain: 'Giả sử cả 36 con đều là gà → có 72 chân. Hụt 100 − 72 = 28 chân. Mỗi con chó hơn gà 2 chân → Số chó = 28 : 2 = 14 (con).' },
        { q: 'Một bể nước có vòi A chảy 3 giờ đầy bể, vòi B chảy 6 giờ đầy bể. Cả hai vòi cùng chảy thì sau mấy giờ đầy bể?', opts: ['4,5 giờ', '2 giờ', '3 giờ', '1,5 giờ'], ans: 1, explain: 'Trong 1 giờ cả hai vòi chảy được: 1/3 + 1/6 = 1/2 bể → Đầy bể sau 1 : (1/2) = 2 giờ.' }
      ]
    }
  ]
};

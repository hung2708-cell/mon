// =========================================================
// BỘ SÁCH KẾT NỐI TRI THỨC VỚI CUỘC SỐNG (KNTT) + NÂNG CAO
// LỚP 5: Bài học theo chủ đề, Bộ đề ôn tập chuyển cấp, Toán Tư Duy & Tiếng Việt Nâng Cao
// =========================================================

(function () {
  const g5Extra = [
    // --- SGK KNTT LỚP 5 ---
    {
      id: 'kntt-g5-toan-hinh',
      grade: 5,
      subject: 'toan',
      subjectName: 'Toán KNTT',
      source: 'KNTT • Chủ đề Hình học & Thể tích',
      isAdvanced: false,
      title: 'Diện tích Tam giác, Hình thang & Thể tích Hình hộp chữ nhật, Lập phương',
      desc: 'Trọn bộ công thức Hình học 2D & 3D quan trọng nhất SGK Toán 5 Kết nối tri thức.',
      stars: 18,
      theory: [
        'Diện tích hình tam giác: S = (a × h) : 2 (a: độ dài đáy, h: chiều cao tương ứng).',
        'Diện tích hình thang: S = (a + b) × h : 2 (a, b: hai đáy; h: chiều cao).',
        'Thể tích hình hộp chữ nhật: V = a × b × c (dài × rộng × cao, cùng đơn vị đo).',
        'Thể tích hình lập phương cạnh a: V = a × a × a. (1 dm³ = 1 lít = 1000 cm³).'
      ],
      tip: '💡 Nhớ bài thơ hình thang: "Muốn tính diện tích hình thang / Đáy lớn đáy nhỏ ta mang cộng vào / Rồi đem nhân với chiều cao / Chia đôi lấy nửa thế nào cũng ra!"',
      questions: [
        { q: 'Một hình tam giác có đáy dài 10 cm và chiều cao 6 cm. Diện tích hình tam giác là:', opts: ['60 cm²', '30 cm²', '16 cm²', '32 cm²'], ans: 1, explain: 'S = (10 × 6) : 2 = 30 (cm²).' },
        { q: 'Hình thang có hai đáy lần lượt là 8 cm và 12 cm, chiều cao 5 cm. Diện tích hình thang là:', opts: ['100 cm²', '50 cm²', '40 cm²', '60 cm²'], ans: 1, explain: 'S = (8 + 12) × 5 : 2 = 20 × 5 : 2 = 50 (cm²).' },
        { q: 'Thể tích của hình lập phương có cạnh dài 4 dm là:', opts: ['16 dm³', '48 dm³', '64 dm³', '96 dm³'], ans: 2, explain: 'V = 4 × 4 × 4 = 64 (dm³).' },
        { q: 'Một bể cá dạng hình hộp chữ nhật dài 5 dm, rộng 3 dm, cao 4 dm. Bể chứa tối đa bao nhiêu lít nước?', opts: ['60 lít', '45 lít', '120 lít', '35 lít'], ans: 0, explain: 'V = 5 × 3 × 4 = 60 dm³ = 60 lít.' }
      ]
    },
    {
      id: 'kntt-g5-toan-de1',
      grade: 5,
      subject: 'toan',
      subjectName: 'Toán KNTT',
      source: 'KNTT • Bộ đề ôn tập cuối cấp Tiểu học',
      isAdvanced: false,
      title: 'Bộ đề tổng hợp Toán 5 (Số thập phân, Héc-ta & Tỉ số)',
      desc: 'Luyện đề chuẩn kiểm tra cuối năm lớp 5 KNTT: cộng trừ nhân chia số thập phân, đơn vị héc-ta (ha) và biểu đồ.',
      stars: 20,
      theory: [
        '1 ha (héc-ta) = 10 000 m²; 1 km² = 100 ha.',
        'Nhân một số thập phân với 10, 100, 1000: dịch dấu phẩy sang PHẢI 1, 2, 3 chữ số.',
        'Chia một số thập phân cho 10, 100, 1000 (hoặc nhân với 0,1; 0,01; 0,001): dịch dấu phẩy sang TRÁI 1, 2, 3 chữ số.'
      ],
      tip: '💡 Nhân với 0,5 chính là chia cho 2; Chia cho 0,5 chính là nhân với 2; Chia cho 0,25 chính là nhân với 4!',
      questions: [
        { q: 'Đổi đơn vị: 2,5 ha = ... m²?', opts: ['250 m²', '2 500 m²', '25 000 m²', '250 000 m²'], ans: 2, explain: '1 ha = 10 000 m² → 2,5 × 10 000 = 25 000 (m²).' },
        { q: 'Tính nhẩm nhanh: 14,5 : 0,5 = ?', opts: ['7,25', '29', '28', '72,5'], ans: 1, explain: 'Chia cho 0,5 bằng nhân với 2: 14,5 × 2 = 29.' },
        { q: 'Trong các số 7,85; 7,809; 7,9; 7,851, số lớn nhất là:', opts: ['7,851', '7,85', '7,9', '7,809'], ans: 2, explain: 'So sánh hàng phần mười: 9 > 8 nên 7,9 là số lớn nhất.' },
        { q: 'Một người gửi tiết kiệm 10.000.000 đồng với lãi suất 0,6% một tháng. Sau 1 tháng tiền lãi là:', opts: ['6.000 đồng', '60.000 đồng', '600.000 đồng', '600 đồng'], ans: 1, explain: '10.000.000 × 0,6 : 100 = 60.000 (đồng).' }
      ]
    },
    {
      id: 'kntt-g5-tv-kntt',
      grade: 5,
      subject: 'tiengviet',
      subjectName: 'Tiếng Việt KNTT',
      source: 'KNTT • Luyện từ & Câu Lớp 5',
      isAdvanced: false,
      title: 'Đại từ, Kết từ & Liên kết câu trong đoạn văn',
      desc: 'Nắm vững đại từ xưng hô – thay thế, kết từ và 2 cách liên kết câu (lặp từ ngữ, thay thế từ ngữ) theo SGK KNTT 5.',
      stars: 18,
      theory: [
        'Đại từ dùng để xưng hô (tôi, chúng ta, cậu, họ...) hoặc thay thế cho danh từ, động từ, tính từ để tránh lặp từ (nó, ấy, thế, vậy...).',
        'Kết từ (quan hệ từ) dùng để nối các từ ngữ hoặc các vế câu: và, nhưng, hoặc, vì, nên, tuy, nếu, thì...',
        'Liên kết câu trong đoạn văn: dùng phép lặp từ ngữ, phép thay thế từ ngữ (bằng đại từ hoặc từ đồng nghĩa) hoặc dùng từ ngữ nối.'
      ],
      tip: '💡 Khi viết văn, kết hợp dùng đại từ thay thế giúp bài văn mạch lạc, tự nhiên và không bị lặp từ!',
      questions: [
        { q: 'Trong hai câu: "Con mèo nhà em rất khôn. Nó biết bắt chuột rất giỏi.", từ "Nó" liên kết hai câu bằng cách nào?', opts: ['Lặp từ ngữ', 'Thay thế từ ngữ (dùng đại từ)', 'Dùng từ ngữ nối', 'So sánh'], ans: 1, explain: 'Đại từ "Nó" thay thế cho "Con mèo nhà em" ở câu trước.' },
        { q: 'Từ nào dưới đây là ĐẠI TỪ?', opts: ['Bông hoa', 'Chúng tôi', 'Xinh đẹp', 'Chạy nhảy'], ans: 1, explain: '"Chúng tôi" là đại từ xưng hô.' },
        { q: 'Điền cặp kết từ thích hợp: "___ trời mưa rất to ___ em vẫn đến lớp đúng giờ."', opts: ['Vì ... nên ...', 'Tuy ... nhưng ...', 'Nếu ... thì ...', 'Không những ... mà còn ...'], ans: 1, explain: 'Hai vế câu có quan hệ tương phản nên dùng cặp "Tuy ... nhưng ...".' }
      ]
    },
    {
      id: 'kntt-g5-lsdl',
      grade: 5,
      subject: 'khoahoc',
      subjectName: 'Lịch sử & Địa lý KNTT',
      source: 'KNTT • Lịch sử & Địa lý 5',
      isAdvanced: false,
      title: 'Cách mạng Tháng Tám 1945, Điện Biên Phủ 1954 & Đại thắng Mùa Xuân 1975',
      desc: 'Ôn tập những mốc son chói lọi nhất trong lịch sử hiện đại Việt Nam theo SGK Lịch sử & Địa lý 5 KNTT.',
      stars: 18,
      theory: [
        'Ngày 2/9/1945 tại Quảng trường Ba Đình (Hà Nội), Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa.',
        'Ngày 7/5/1954: Chiến thắng lịch sử Điện Biên Phủ "lừng lẫy năm châu, chấn động địa cầu" do Đại tướng Võ Nguyên Giáp chỉ huy.',
        'Ngày 30/4/1975: Chiến dịch Hồ Chí Minh toàn thắng, giải phóng miền Nam, thống nhất đất nước.'
      ],
      tip: '💡 3 ngày lịch sử vàng không thể quên: 2/9/1945 • 7/5/1954 • 30/4/1975!',
      questions: [
        { q: 'Bác Hồ đọc bản Tuyên ngôn Độc lập vào ngày tháng năm nào?', opts: ['19/8/1945', '2/9/1945', '7/5/1954', '30/4/1975'], ans: 1, explain: 'Ngày 2 tháng 9 năm 1945 trở thành ngày Quốc khánh của nước ta.' },
        { q: 'Ai là Tổng Tư lệnh trực tiếp chỉ huy Chiến dịch Điện Biên Phủ năm 1954?', opts: ['Đại tướng Võ Nguyên Giáp', 'Anh hùng Phan Đình Giót', 'Anh hùng Tô Vĩnh Diện', 'Vua Quang Trung'], ans: 0, explain: 'Đại tướng Võ Nguyên Giáp là người chỉ huy Chiến dịch Điện Biên Phủ.' },
        { q: 'Ngày 30/4/1975 gắn liền với sự kiện lịch sử trọng đại nào?', opts: ['Cách mạng Tháng Tám thành công', 'Chiến thắng Điện Biên Phủ', 'Giải phóng hoàn toàn miền Nam, thống nhất đất nước', 'Dời đô về Thăng Long'], ans: 2, explain: 'Chiến dịch Hồ Chí Minh kết thúc thắng lợi vào trưa 30/4/1975.' }
      ]
    },
    // --- BÀI NÂNG CAO LỚP 5: TOÁN TƯ DUY & TIẾNG VIỆT NÂNG CAO ---
    {
      id: 'adv-g5-toan-2',
      grade: 5,
      subject: 'nangcao',
      subjectName: 'Toán Tư Duy',
      source: 'Toán Tư Duy & Ôn thi CLC Lớp 6',
      isAdvanced: true,
      title: 'Tỉ số phần trăm nâng cao & Hình học Tam giác chung đáy / chiều cao',
      desc: 'Hai chuyên đề "ăn điểm 10" trong các đề thi vào lớp 6 trường Chất lượng cao và Olympic Toán Tiểu học.',
      stars: 32,
      theory: [
        'Tỉ số diện tích hai tam giác có CHUNG CHIỀU CAO bằng tỉ số hai cạnh đáy tương ứng.',
        'Nếu cạnh hình vuông tăng thêm 10% (thành 110%) thì diện tích mới là 110% × 110% = 121% → Diện tích tăng thêm 21%!',
        'Bài toán tỉ số phần trăm nước trong hạt tươi/hạt khô: Lượng chất khô (hạt nguyên chất) KHÔNG BAO GIỜ THAY ĐỔI khi phơi khô!'
      ],
      tip: '💡 Quy tắc vàng bài toán phơi hạt: Luôn tính lượng CHẤT KHÔ không đổi (100% − % nước)!',
      questions: [
        { q: 'Nếu tăng cạnh của một hình vuông lên 10% thì diện tích hình vuông đó tăng thêm bao nhiêu phần trăm?', opts: ['10%', '20%', '21%', '100%'], ans: 2, explain: 'Cạnh mới = 110%. Diện tích mới = 110% × 110% = 121% → Tăng thêm 21%.' },
        { q: 'Tam giác ABC có diện tích 40 cm². M là trung điểm của cạnh đáy BC. Diện tích tam giác ABM là:', opts: ['10 cm²', '20 cm²', '30 cm²', '15 cm²'], ans: 1, explain: 'Hai tam giác ABM và ABC chung chiều cao từ đỉnh A, đáy BM = 1/2 BC → S(ABM) = 40 : 2 = 20 cm².' },
        { q: 'Một chiếc áo tăng giá 20% rồi sau đó lại giảm giá 20% trên giá mới. So với giá ban đầu, giá cuối cùng:', opts: ['Không thay đổi', 'Giảm 4%', 'Tăng 4%', 'Giảm 2%'], ans: 1, explain: 'Giá sau tăng: 120%. Sau giảm 20%: 120% × 80% = 96% → Giảm 4% so với ban đầu!' },
        { q: 'Tính nhanh tổng dãy phân số: 1/(1×2) + 1/(2×3) + 1/(3×4) + 1/(4×5) = ?', opts: ['4/5', '5/6', '3/4', '1'], ans: 0, explain: 'Tách 1/(1×2) = 1 − 1/2; 1/(2×3) = 1/2 − 1/3 ... Triệt tiêu giữa còn 1 − 1/5 = 4/5.' }
      ]
    },
    {
      id: 'adv-g5-tv-1',
      grade: 5,
      subject: 'nangcao',
      subjectName: 'Tiếng Việt Nâng Cao',
      source: 'Tiếng Việt Nâng Cao • Ôn thi CLC Lớp 6',
      isAdvanced: true,
      title: 'Biện pháp Điệp ngữ – Ẩn dụ, Từ đồng âm – Nhiều nghĩa & Cảm thụ thơ văn',
      desc: 'Luyện kỹ năng phân tích biện pháp tu từ nâng cao, sửa lỗi dùng từ và cảm thụ đoạn thơ/văn chuẩn thi HSG Lớp 5.',
      stars: 32,
      theory: [
        'Điệp ngữ (điệp từ): lặp đi lặp lại một từ hoặc cụm từ nhằm nhấn mạnh ý, tạo nhịp điệu và tăng sức biểu cảm.',
        'Ẩn dụ: gọi tên sự vật hiện tượng này bằng tên sự vật hiện tượng khác có nét tương đồng (so sánh ngầm, KHÔNG có từ "như"). Ví dụ: "Thuyền về có nhớ bến chăng?" (Thuyền – người đi xa, Bến – người ở lại).',
        'Từ đồng nghĩa hoàn toàn có thể thay thế nhau trong mọi hoàn cảnh (bố – cha), còn từ đồng nghĩa không hoàn toàn phải chọn đúng sắc thái (ăn – xơi – chén).'
      ],
      tip: '💡 Phân biệt So sánh và Ẩn dụ: So sánh có đủ 2 vế và từ "như/tựa/là", còn Ẩn dụ giấu vế A đi và chỉ hiện lên hình ảnh so sánh ngầm!',
      questions: [
        { q: 'Hai câu thơ "Tre giữ làng, giữ nước, giữ mái nhà tranh, giữ đồng lúa chín." sử dụng biện pháp nghệ thuật nổi bật nào?', opts: ['So sánh', 'Điệp ngữ ("giữ") kết hợp liệt kê', 'Chơi chữ', 'Câu hỏi tu từ'], ans: 1, explain: 'Điệp từ "giữ" lặp lại 4 lần nhấn mạnh sự gắn bó, bền bỉ bảo vệ quê hương của cây tre.' },
        { q: 'Trong câu thơ "Ngày ngày mặt trời đi qua trên lăng / Thấy một mặt trời trong lăng rất đỏ.", hình ảnh "mặt trời trong lăng" là biện pháp gì?', opts: ['So sánh', 'Ẩn dụ (ví Bác Hồ như vầng mặt trời)', 'Điệp ngữ', 'Từ đồng âm'], ans: 1, explain: 'Ẩn dụ ca ngợi Bác Hồ là nguồn sáng ấm áp, vĩ đại soi đường cho dân tộc.' },
        { q: 'Trong câu "Ngọt như mía lùi" và "Lời nói ngọt ngào", từ "ngọt" ở "lời nói ngọt ngào" dùng theo nghĩa nào?', opts: ['Nghĩa gốc (vị giác)', 'Nghĩa chuyển (cảm giác dễ nghe, êm tai)', 'Từ đồng âm', 'Từ trái nghĩa'], ans: 1, explain: 'Nghĩa gốc của "ngọt" là vị đường; "lời nói ngọt ngào" là nghĩa chuyển (từ nhiều nghĩa).' },
        { q: 'Thành ngữ nào diễn tả tinh thần đoàn kết, đồng lòng vượt qua khó khăn?', opts: ['Đứng núi này trông núi nọ', 'Chung lưng đấu cật', 'Nước đến chân mới nhảy', 'Đẽo cày giữa đường'], ans: 1, explain: '"Chung lưng đấu cật" nghĩa là cùng nhau góp sức, đoàn kết vượt khó.' }
      ]
    }
  ];

  window.CURRICULUM_DATA[5].lessons.push(...g5Extra);
})();

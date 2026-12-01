// =========================================================
// BỘ SÁCH KẾT NỐI TRI THỨC VỚI CUỘC SỐNG (KNTT) + NÂNG CAO
// LỚP 1 & LỚP 2: Bài học theo chủ đề, Bộ đề ôn tập, Toán Tư Duy, Tiếng Việt Nâng Cao
// =========================================================

(function () {
  const g1Extra = [
    // --- SGK KNTT LỚP 1 ---
    {
      id: 'kntt-g1-toan-hinh',
      grade: 1,
      subject: 'toan',
      subjectName: 'Toán KNTT',
      source: 'KNTT • Chủ đề Hình học & Đo lường',
      isAdvanced: false,
      title: 'Hình phẳng, Khối lập phương & Đo độ dài (cm)',
      desc: 'Nhận biết hình vuông, hình tròn, hình tam giác, hình chữ nhật, khối hộp chữ nhật và đo bằng xăng-ti-mét.',
      stars: 12,
      theory: [
        'Các hình phẳng cơ bản: Hình vuông (4 cạnh bằng nhau), Hình chữ nhật (2 cạnh dài, 2 cạnh ngắn), Hình tam giác (3 cạnh), Hình tròn.',
        'Các hình khối: Khối lập phương (giống con xúc xắc, 6 mặt vuông bằng nhau) và Khối hộp chữ nhật (giống hộp sữa, viên gạch).',
        'Xăng-ti-mét (viết tắt là cm) là đơn vị đo độ dài. Khi đo bằng thước kẻ, đặt một đầu vật thẳng với vạch số 0.'
      ],
      tip: '💡 Nhớ nhé: Khối lập phương giống cục rubik, còn hộp bút thường có dạng khối hộp chữ nhật!',
      questions: [
        { q: 'Đồ vật nào sau đây có dạng KHỐI LẬP PHƯƠNG?', opts: ['Quả bóng bàn', 'Con xúc xắc', 'Chiếc nón lá', 'Cây bút chì'], ans: 1, explain: 'Con xúc xắc có 6 mặt đều là hình vuông bằng nhau → Khối lập phương.' },
        { q: 'Đoạn thẳng AB dài 6 cm, đoạn thẳng BC dài 4 cm. Cả hai đoạn thẳng dài bao nhiêu xăng-ti-mét?', opts: ['2 cm', '10 cm', '9 cm', '11 cm'], ans: 1, explain: '6 cm + 4 cm = 10 cm.' },
        { q: 'Hình tam giác có bao nhiêu cạnh?', opts: ['2 cạnh', '3 cạnh', '4 cạnh', '5 cạnh'], ans: 1, explain: 'Hình tam giác có 3 cạnh và 3 đỉnh.' },
        { q: 'Khi dùng thước kẻ đo chiếc bút chì, đầu bút chì đặt ở vạch số 0, đầu kia ở vạch số 12. Bút chì dài:', opts: ['11 cm', '12 cm', '13 cm', '10 cm'], ans: 1, explain: 'Đặt từ vạch 0 đến vạch 12 nghĩa là dài đúng 12 cm.' }
      ]
    },
    {
      id: 'kntt-g1-toan-de1',
      grade: 1,
      subject: 'toan',
      subjectName: 'Toán KNTT',
      source: 'KNTT • Bộ đề ôn tập HK1 & HK2',
      isAdvanced: false,
      title: 'Bộ đề tổng hợp Toán 1 (Kết nối tri thức)',
      desc: 'Luyện đề chuẩn kiểm tra cuối kỳ: cộng trừ phạm vi 100 không nhớ, so sánh số, giải toán có lời văn.',
      stars: 15,
      theory: [
        'Cộng, trừ các số có hai chữ số không nhớ: cộng/trừ hàng đơn vị với hàng đơn vị, hàng chục với hàng chục.',
        'Số liền sau = Số đã cho + 1; Số liền trước = Số đã cho − 1.',
        'Một tuần lễ có 7 ngày: Thứ Hai, Thứ Ba, Thứ Tư, Thứ Năm, Thứ Sáu, Thứ Bảy, Chủ Nhật.'
      ],
      tip: '💡 Đọc kỹ chữ "thêm" (phép cộng) và "bớt / cho đi / bay đi" (phép trừ)!',
      questions: [
        { q: 'Kết quả của phép tính 42 + 35 là:', opts: ['76', '77', '87', '67'], ans: 1, explain: '2 + 5 = 7; 4 + 3 = 7 → 77.' },
        { q: 'Số liền trước của số 60 là số nào?', opts: ['61', '59', '58', '50'], ans: 1, explain: 'Số liền trước của 60 là 60 − 1 = 59.' },
        { q: 'Hôm nay là Thứ Tư. Hỏi ngày mai là thứ mấy?', opts: ['Thứ Ba', 'Thứ Năm', 'Thứ Sáu', 'Chủ Nhật'], ans: 1, explain: 'Sau Thứ Tư là Thứ Năm.' },
        { q: 'Lớp 1A có 36 học sinh, trong đó có 14 học sinh nữ. Hỏi lớp 1A có bao nhiêu học sinh nam?', opts: ['22 học sinh', '24 học sinh', '50 học sinh', '20 học sinh'], ans: 0, explain: '36 − 14 = 22 (học sinh nam).' }
      ]
    },
    {
      id: 'kntt-g1-tv-chu-diem',
      grade: 1,
      subject: 'tiengviet',
      subjectName: 'Tiếng Việt KNTT',
      source: 'KNTT • Chủ điểm Gia đình & Thiên nhiên',
      isAdvanced: false,
      title: 'Luyện đọc hiểu & Phân biệt dấu hỏi / dấu ngã, s / x',
      desc: 'Bám sát Tập 2 Tiếng Việt 1 Kết nối tri thức: đọc hiểu đoạn văn ngắn và sửa lỗi chính tả hay gặp.',
      stars: 12,
      theory: [
        'Khi đọc hiểu, cần tìm đúng nhân vật, sự việc và ý nghĩa bài học trong câu chuyện.',
        'Chú ý phân biệt âm đầu s / x (ngôi sao, dòng sông, xe đạp, mùa xuân) và tr / ch (mặt trời, con trâu, chú chim).',
        'Đầu câu viết hoa, cuối câu kể đặt dấu chấm (.).'
      ],
      tip: '💡 Đọc to thành tiếng giúp bé dễ nhận ra vần đúng và dấu thanh chính xác hơn!',
      questions: [
        { q: 'Từ nào sau đây viết ĐÚNG chính tả?', opts: ['ngôi xao', 'dòng xông', 'mặt trời', 'con châu'], ans: 2, explain: '"mặt trời" viết đúng (tr); các từ kia đúng là ngôi sao, dòng sông, con trâu.' },
        { q: 'Điền tiếng thích hợp: "Mùa xuân đến, hoa đào nở đỏ ___."', opts: ['thắm', 'thấm', 'thăm', 'thẵm'], ans: 0, explain: '"đỏ thắm" diễn tả màu đỏ tươi rất đẹp của hoa đào.' },
        { q: 'Câu nào sau đây viết đúng quy tắc dấu câu?', opts: ['em rất yêu bà ngoại', 'Em rất yêu bà ngoại.', 'em rất yêu bà ngoại.', 'Em rất yêu bà ngoại?'], ans: 1, explain: 'Đầu câu viết hoa chữ "Em" và cuối câu kể có dấu chấm (.).' },
        { q: 'Từ nào chỉ tên một loài chim?', opts: ['chim sẻ', 'con mèo', 'cá chép', 'bươm bướm'], ans: 0, explain: 'Chim sẻ là một loài chim nhỏ quen thuộc.' }
      ]
    },
    {
      id: 'kntt-g1-ta-global',
      grade: 1,
      subject: 'tienganh',
      subjectName: 'Tiếng Anh Global Success',
      source: 'KNTT • Global Success 1',
      isAdvanced: false,
      title: 'In the Classroom & At the Zoo (Unit 5–10)',
      desc: 'Từ vựng và mẫu câu chuẩn sách Global Success 1: đồ dùng lớp học, con vật ở sở thú và chào hỏi.',
      stars: 12,
      theory: [
        'Đồ vật lớp học: Pen (bút mực), Pencil (bút chì), Book (sách), Bag (cặp).',
        'Động vật sở thú: Monkey (khỉ), Tiger (hổ), Elephant (voi), Goat (dê).',
        'Mẫu câu: "I have a pen." (Tôi có một cây bút mực) / "Look at the monkey!" (Hãy nhìn chú khỉ kìa!).'
      ],
      tip: '💡 Học từ mới bằng cách gắn với hình ảnh và âm thanh tiếng kêu của con vật!',
      questions: [
        { q: 'Từ "Monkey" có nghĩa là con vật nào?', opts: ['Con hổ', 'Con khỉ', 'Con voi', 'Con dê'], ans: 1, explain: 'Monkey = Con khỉ 🐒.' },
        { q: '"I have a book." nghĩa là gì?', opts: ['Tôi có một quyển sách', 'Tôi có một cái cặp', 'Đây là con mèo', 'Xin chào bạn'], ans: 0, explain: 'have = có, book = quyển sách.' },
        { q: 'Khi tạm biệt cô giáo, em nói gì bằng Tiếng Anh?', opts: ['Hello!', 'Goodbye!', 'Thank you!', 'Good morning!'], ans: 1, explain: 'Goodbye = Tạm biệt!' }
      ]
    },
    {
      id: 'kntt-g1-tnxh-atgt',
      grade: 1,
      subject: 'khoahoc',
      subjectName: 'TNXH KNTT',
      source: 'KNTT • Chủ đề Cộng đồng địa phương',
      isAdvanced: false,
      title: 'An toàn giao thông & Gia đình thân yêu',
      desc: 'Nhận biết tín hiệu đèn giao thông, quy tắc đi bộ an toàn và giữ gìn vệ sinh nhà cửa.',
      stars: 12,
      theory: [
        'Đèn giao thông có 3 màu: Đỏ (dừng lại), Vàng (đi chậm chuẩn bị dừng), Xanh (được phép đi).',
        'Khi đi bộ phải đi trên vỉa hè; sang đường phải đi đúng vạch kẻ trắng và có người lớn dắt.',
        'Khi ngồi sau xe máy phải đội mũ bảo hiểm cài quai đúng quy cách.'
      ],
      tip: '💡 Đèn đỏ dừng lại – Đèn vàng đi chậm – Đèn xanh mới đi!',
      questions: [
        { q: 'Khi thấy đèn giao thông chuyển sang màu ĐỎ, chúng ta phải làm gì?', opts: ['Đi thật nhanh', 'Dừng lại trước vạch dừng', 'Vừa đi vừa nhìn', 'Quay đầu lại'], ans: 1, explain: 'Đèn đỏ báo hiệu tất cả phương tiện và người đi bộ phải dừng lại.' },
        { q: 'Khi ngồi sau xe máy cùng bố mẹ, bé cần làm gì để an toàn?', opts: ['Đứng lên yên xe', 'Đội mũ bảo hiểm và ôm chặt bố mẹ', 'Bỏ hai tay ra ngoài', 'Nhắm mắt ngủ'], ans: 1, explain: 'Đội mũ bảo hiểm và ngồi ngay ngắn giúp bảo vệ bé an toàn.' },
        { q: 'Việc làm nào thể hiện bé biết giúp đỡ gia đình?', opts: ['Vứt đồ chơi khắp nhà', 'Tự dọn đồ chơi gọn gàng sau khi chơi', 'Để bát đũa bừa bộn', 'Không nghe lời ông bà'], ans: 1, explain: 'Tự dọn dẹp đồ chơi giúp nhà cửa sạch đẹp và rèn tính tự lập.' }
      ]
    },
    // --- BÀI NÂNG CAO LỚP 1: TOÁN TƯ DUY & TIẾNG VIỆT NÂNG CAO ---
    {
      id: 'adv-g1-toan-2',
      grade: 1,
      subject: 'nangcao',
      subjectName: 'Toán Tư Duy',
      source: 'Toán Tư Duy • Lớp 1',
      isAdvanced: true,
      title: 'Cân thăng bằng, So sánh logic & Toán que diêm',
      desc: 'Rèn tư duy suy luận bắc cầu (A nặng hơn B, B nặng hơn C) và bài toán thêm bớt thông minh.',
      stars: 22,
      theory: [
        'Suy luận bắc cầu: Nếu bạn A cao hơn bạn B, và bạn B cao hơn bạn C → bạn A cao nhất, bạn C thấp nhất.',
        'Trên cân đĩa thăng bằng: bên nào thấp xuống thì bên đó NẶNG HƠN; hai đĩa ngang nhau là BẰNG NHAU.',
        'Khi hai bạn có tổng số kẹo không đổi, bạn này cho bạn kia kẹo thì tổng vẫn giữ nguyên!'
      ],
      tip: '💡 Vẽ mũi tên từ lớn đến bé (A > B > C) là giải được ngay mọi bài toán so sánh!',
      questions: [
        { q: 'An cao hơn Bình, Bình cao hơn Chi. Hỏi trong 3 bạn ai là người THẤP NHẤT?', opts: ['An', 'Bình', 'Chi', 'Không xác định được'], ans: 2, explain: 'Ta có: An > Bình > Chi nên Chi là người thấp nhất.' },
        { q: '1 quả dứa nặng bằng 2 quả táo. Hỏi 2 quả dứa nặng bằng mấy quả táo?', opts: ['2 quả táo', '3 quả táo', '4 quả táo', '5 quả táo'], ans: 2, explain: '1 dứa = 2 táo → 2 dứa = 2 + 2 = 4 quả táo.' },
        { q: 'Minh có 7 viên bi, Nam có 3 viên bi. Minh cần cho Nam mấy viên bi để hai bạn có số bi BẰNG NHAU?', opts: ['1 viên', '2 viên', '3 viên', '4 viên'], ans: 1, explain: 'Minh hơn Nam 4 viên. Minh cho Nam 2 viên → Minh còn 5, Nam có 5 (bằng nhau!).' },
        { q: 'Tìm số còn thiếu: 20, 18, 16, 14, (?)', opts: ['13', '12', '11', '10'], ans: 1, explain: 'Dãy số giảm dần 2 đơn vị: 14 − 2 = 12.' }
      ]
    },
    {
      id: 'adv-g1-tv-2',
      grade: 1,
      subject: 'nangcao',
      subjectName: 'Tiếng Việt Nâng Cao',
      source: 'Tiếng Việt Nâng Cao • Lớp 1',
      isAdvanced: true,
      title: 'Tạo từ mới, Từ cùng nhóm nghĩa & Câu tục ngữ hay',
      desc: 'Phát triển ngôn ngữ giàu đẹp: tìm từ khác loại, ghép tiếng tạo từ có nghĩa và hiểu tục ngữ gần gũi.',
      stars: 22,
      theory: [
        'Mỗi nhóm từ có một chủ đề chung (VD: nhóm hoa quả, nhóm đồ dùng học tập, nhóm vật nuôi).',
        'Từ khác loại là từ KHÔNG thuộc cùng nhóm chủ đề với các từ còn lại.',
        'Một tiếng có thể ghép với nhiều tiếng khác để tạo thành từ mới (VD: tiếng "học" → học sinh, học bài, lớp học).'
      ],
      tip: '💡 Khi tìm từ khác loại, hãy tự hỏi: "3 từ kia có điểm gì giống nhau?"',
      questions: [
        { q: 'Tìm từ KHÁC LOẠI trong nhóm sau: bút chì, thước kẻ, cục tẩy, quả cam.', opts: ['bút chì', 'thước kẻ', 'cục tẩy', 'quả cam'], ans: 3, explain: '3 từ đầu là đồ dùng học tập, còn "quả cam" là trái cây.' },
        { q: 'Tiếng "nhà" có thể ghép với tiếng nào để tạo thành từ chỉ nơi em đến học?', opts: ['nhà trường', 'nhà bếp', 'nhà kho', 'nhà ga'], ans: 0, explain: '"Nhà trường" chỉ ngôi trường nơi các em học tập.' },
        { q: 'Hoàn thành câu tục ngữ: "Học thầy không tày học ..."', opts: ['bạn', 'anh', 'chị', 'cô'], ans: 0, explain: 'Câu tục ngữ khuyên chúng ta ngoài học thầy cô còn biết học hỏi điều hay từ bạn bè.' }
      ]
    }
  ];

  const g2Extra = [
    // --- SGK KNTT LỚP 2 ---
    {
      id: 'kntt-g2-toan-doluong',
      grade: 2,
      subject: 'toan',
      subjectName: 'Toán KNTT',
      source: 'KNTT • Chủ đề Đo lường & Hình học',
      isAdvanced: false,
      title: 'Ki-lô-gam (kg), Lít (l), Đường gấp khúc & Tứ giác',
      desc: 'Đo khối lượng, dung tích, tính độ dài đường gấp khúc và nhận diện hình tứ giác theo SGK KNTT 2.',
      stars: 14,
      theory: [
        'Ki-lô-gam (kg) đo khối lượng (nặng/nhẹ); Lít (l) đo lượng chất lỏng (nước, sữa, dầu).',
        'Độ dài đường gấp khúc = Tổng độ dài các đoạn thẳng tạo nên đường gấp khúc đó.',
        'Hình tứ giác là hình có 4 cạnh và 4 đỉnh.'
      ],
      tip: '💡 Nhớ ghi đúng đơn vị (cm, dm, m, kg, l) vào đáp số bài toán có lời văn nhé!',
      questions: [
        { q: 'Đường gấp khúc ABCD gồm 3 đoạn thẳng dài lần lượt 4 cm, 6 cm và 5 cm. Độ dài đường gấp khúc ABCD là:', opts: ['14 cm', '15 cm', '16 cm', '10 cm'], ans: 1, explain: '4 + 6 + 5 = 15 (cm).' },
        { q: 'Can lớn đựng 15 lít nước, can nhỏ đựng ít hơn can lớn 6 lít. Can nhỏ đựng bao nhiêu lít nước?', opts: ['21 lít', '9 lít', '8 lít', '11 lít'], ans: 1, explain: '15 − 6 = 9 (lít).' },
        { q: '1 dm (đề-xi-mét) bằng bao nhiêu xăng-ti-mét (cm)?', opts: ['10 cm', '100 cm', '5 cm', '20 cm'], ans: 0, explain: '1 dm = 10 cm; 1 m = 10 dm = 100 cm.' },
        { q: 'Hình tứ giác có mấy cạnh?', opts: ['3 cạnh', '4 cạnh', '5 cạnh', '6 cạnh'], ans: 1, explain: '"Tứ" nghĩa là 4 → Hình tứ giác có 4 cạnh.' }
      ]
    },
    {
      id: 'kntt-g2-toan-de1',
      grade: 2,
      subject: 'toan',
      subjectName: 'Toán KNTT',
      source: 'KNTT • Bộ đề ôn tập HK1 & HK2',
      isAdvanced: false,
      title: 'Bộ đề tổng hợp Toán 2 (Kết nối tri thức)',
      desc: 'Đề ôn tập các số đến 1000, cộng trừ không nhớ/có nhớ, xem đồng hồ 15 phút – 30 phút và phép nhân chia.',
      stars: 16,
      theory: [
        'Số có 3 chữ số gồm hàng trăm, hàng chục, hàng đơn vị. Ví dụ: 358 = 300 + 50 + 8.',
        'Xem đồng hồ: Kim dài chỉ số 3 là 15 phút; kim dài chỉ số 6 là 30 phút (giờ rưỡi).',
        'Trong phép nhân: Thừa số × Thừa số = Tích. Trong phép chia: Số bị chia : Số chia = Thương.'
      ],
      tip: '💡 1 giờ = 60 phút; 1 ngày = 24 giờ!',
      questions: [
        { q: 'Số gồm 5 trăm, 0 chục và 8 đơn vị viết là:', opts: ['580', '508', '805', '58'], ans: 1, explain: '500 + 0 + 8 = 508.' },
        { q: 'Kim ngắn ở giữa số 7 và số 8, kim dài chỉ đúng số 6. Đồng hồ chỉ mấy giờ?', opts: ['7 giờ 15 phút', '7 giờ 30 phút', '8 giờ 30 phút', '6 giờ 35 phút'], ans: 1, explain: 'Kim dài ở số 6 là 30 phút → 7 giờ 30 phút (7 giờ rưỡi).' },
        { q: 'Kết quả của phép tính 345 + 234 là:', opts: ['579', '589', '569', '679'], ans: 0, explain: '5+4=9; 4+3=7; 3+2=5 → 579.' },
        { q: 'Có 25 bông hoa cắm đều vào 5 lọ. Mỗi lọ có mấy bông hoa?', opts: ['4 bông', '5 bông', '6 bông', '10 bông'], ans: 1, explain: '25 : 5 = 5 (bông hoa).' }
      ]
    },
    {
      id: 'kntt-g2-tv-kntt',
      grade: 2,
      subject: 'tiengviet',
      subjectName: 'Tiếng Việt KNTT',
      source: 'KNTT • Luyện từ & Câu Lớp 2',
      isAdvanced: false,
      title: 'Kiểu câu Ai là gì? Ai làm gì? Ai thế nào? & Dấu phẩy',
      desc: 'Phân biệt 3 kiểu câu kể cơ bản trong SGK Tiếng Việt 2 KNTT và cách dùng dấu phẩy ngăn cách từ cùng loại.',
      stars: 14,
      theory: [
        'Câu "Ai là gì?": giới thiệu hoặc nhận định (VD: Bố em là kỹ sư.).',
        'Câu "Ai làm gì?": kể về hoạt động (VD: Bé Na đang tưới hoa.).',
        'Câu "Ai thế nào?": miêu tả đặc điểm, trạng thái (VD: Bông hoa hồng rất thơm.).',
        'Dấu phẩy (,) dùng để ngăn cách các từ cùng chỉ sự vật, hoạt động hoặc đặc điểm đứng cạnh nhau.'
      ],
      tip: '💡 Thấy chữ "là" ở giữa câu → gần như chắc chắn là câu "Ai là gì?"!',
      questions: [
        { q: 'Câu "Cô Lan là bác sĩ nhi khoa." thuộc kiểu câu nào?', opts: ['Ai làm gì?', 'Ai là gì?', 'Ai thế nào?', 'Câu hỏi'], ans: 1, explain: 'Câu dùng từ "là" để giới thiệu nghề nghiệp → Kiểu câu Ai là gì?.' },
        { q: 'Câu nào sau đây thuộc kiểu câu "Ai thế nào?"?', opts: ['Chú mèo đang bắt chuột.', 'Mái tóc bà bạc trắng như mây.', 'Em là học sinh lớp 2.', 'Các bạn đang đá bóng.'], ans: 1, explain: '"bạc trắng như mây" tả đặc điểm mái tóc bà → Ai thế nào?.' },
        { q: 'Cần đặt dấu phẩy vào vị trí nào trong câu: "Trên bàn có sách vở và bút chì."?', opts: ['Sau chữ "bàn"', 'Sau chữ "sách"', 'Sau chữ "và"', 'Không cần dấu phẩy'], ans: 1, explain: 'Đặt dấu phẩy giữa "sách" và "vở": "Trên bàn có sách, vở và bút chì."' }
      ]
    },
    {
      id: 'kntt-g2-ta-global',
      grade: 2,
      subject: 'tienganh',
      subjectName: 'Tiếng Anh Global Success',
      source: 'KNTT • Global Success 2',
      isAdvanced: false,
      title: 'Food, Drinks & Weather (Đồ ăn & Thời tiết)',
      desc: 'Từ vựng và mẫu câu hỏi đáp về đồ ăn yêu thích và thời tiết theo sách Global Success 2.',
      stars: 14,
      theory: [
        'Đồ ăn & thức uống: Pizza, Pasta (mì Ý), Popcorn (bỏng ngô), Milk (sữa), Water (nước).',
        'Thời tiết: Sunny (có nắng), Rainy (có mưa), Windy (có gió), Cloudy (có mây).',
        'Mẫu câu: "I like pizza." / "He is riding a bike." (Anh ấy đang đi xe đạp).'
      ],
      tip: '💡 Chú ý các từ thời tiết thường thêm đuôi "-y" sau danh từ: sun → sunny, rain → rainy, wind → windy!',
      questions: [
        { q: 'Từ "Sunny" có nghĩa là thời tiết thế nào?', opts: ['Trời mưa', 'Trời nắng', 'Trời nhiều gió', 'Trời lạnh'], ans: 1, explain: 'Sun = Mặt trời → Sunny = Trời có nắng ☀️.' },
        { q: '"Popcorn" là món ăn vặt nào?', opts: ['Bánh mì', 'Bỏng ngô', 'Kem', 'Trứng rán'], ans: 1, explain: 'Popcorn = Bỏng ngô 🍿.' },
        { q: 'Điền từ đúng: "He is ___ a bike."', opts: ['ride', 'riding', 'eat', 'sun'], ans: 1, explain: 'Sau "is" dùng V-ing: riding a bike (đang đi xe đạp).' }
      ]
    },
    // --- BÀI NÂNG CAO LỚP 2: TOÁN TƯ DUY & TIẾNG VIỆT NÂNG CAO ---
    {
      id: 'adv-g2-toan-2',
      grade: 2,
      subject: 'nangcao',
      subjectName: 'Toán Tư Duy',
      source: 'Toán Tư Duy • Lớp 2',
      isAdvanced: true,
      title: 'Đếm hình nâng cao, Quy luật Fibonacci & Suy luận xếp hàng',
      desc: 'Phát triển trí thông minh toán học với bài toán tìm quy luật cộng 2 số trước và đếm hình tứ giác ghép.',
      stars: 24,
      theory: [
        'Dãy số cộng dồn (Fibonacci): mỗi số kể từ số thứ 3 bằng tổng của hai số đứng ngay trước nó (VD: 1, 2, 3, 5, 8, 13...).',
        'Bài toán bắt tay / cặp đôi: nếu có 4 bạn, mỗi bạn bắt tay với 3 bạn còn lại thì tổng số cái bắt tay là (4 × 3) : 2 = 6 lần.',
        'Đọc kỹ dữ kiện "từ trái sang phải" và "từ phải sang trái" khi xếp hàng để không tính trùng 1 người 2 lần!'
      ],
      tip: '💡 Trong bài xếp hàng: Tổng số bạn = Vị trí từ đầu + Vị trí từ cuối − 1!',
      questions: [
        { q: 'Tìm số tiếp theo trong dãy số: 1, 2, 3, 5, 8, (?)', opts: ['11', '12', '13', '15'], ans: 2, explain: 'Quy luật: 1+2=3; 2+3=5; 3+5=8; vậy số tiếp theo là 5 + 8 = 13.' },
        { q: 'Trong hàng xếp cờ, Nam đứng thứ 5 tính từ đầu hàng và đứng thứ 6 tính từ cuối hàng. Hàng đó có mấy bạn?', opts: ['11 bạn', '10 bạn', '12 bạn', '9 bạn'], ans: 1, explain: '5 + 6 − 1 = 10 (bạn) vì Nam được đếm 2 lần.' },
        { q: 'Có 4 bạn gặp nhau, mỗi bạn đều bắt tay với tất cả các bạn còn lại đúng 1 lần. Có tất cả mấy cái bắt tay?', opts: ['4 lần', '6 lần', '8 lần', '12 lần'], ans: 1, explain: 'Bạn 1 bắt 3 lần, bạn 2 thêm 2 lần, bạn 3 thêm 1 lần → 3 + 2 + 1 = 6 lần.' },
        { q: 'Tìm x biết: x + 15 = 42 − 12', opts: ['x = 15', 'x = 25', 'x = 30', 'x = 20'], ans: 0, explain: '42 − 12 = 30; vậy x + 15 = 30 → x = 30 − 15 = 15.' }
      ]
    },
    {
      id: 'adv-g2-tv-1',
      grade: 2,
      subject: 'nangcao',
      subjectName: 'Tiếng Việt Nâng Cao',
      source: 'Tiếng Việt Nâng Cao • Lớp 2',
      isAdvanced: true,
      title: 'Từ đồng nghĩa – Trái nghĩa & Câu văn giàu hình ảnh',
      desc: 'Nâng cao khả năng viết văn lớp 2: chọn từ gợi tả sinh động, phân biệt từ cùng nghĩa và sửa câu lặp từ.',
      stars: 24,
      theory: [
        'Từ cùng nghĩa (đồng nghĩa) là những từ có nghĩa giống hoặc gần giống nhau (VD: siêng năng – chăm chỉ; to lớn – khổng lồ).',
        'Để câu văn hay hơn, hãy dùng các từ gợi tả màu sắc, âm thanh, dáng vẻ (VD: vàng ươm, ríu rít, tung tăng).',
        'Thành ngữ giúp lời nói ngắn gọn mà sâu sắc (VD: "Chăm như ong", "Nhanh như chớp").'
      ],
      tip: '💡 Thay vì viết "hoa màu vàng", hãy viết "hoa nở vàng rực rỡ" để bài văn đạt điểm 10!',
      questions: [
        { q: 'Từ nào cùng nghĩa với từ "dũng cảm"?', opts: ['Nhút nhát', 'Can đảm', 'Hiền lành', 'Chậm chạp'], ans: 1, explain: 'Dũng cảm và Can đảm đều chỉ người không sợ khó khăn, nguy hiểm.' },
        { q: 'Điền từ gợi âm thanh hay nhất: "Sáng sớm, đàn chim hót ___ trên cành cây."', opts: ['ríu rít', 'rực rỡ', 'long lanh', 'thơm ngát'], ans: 0, explain: '"ríu rít" gợi tả âm thanh tiếng chim hót vui tai.' },
        { q: 'Thành ngữ "Hiền như ..." thường điền từ nào?', opts: ['Hổ', 'Bụt', 'Chớp', 'Sóc'], ans: 1, explain: '"Hiền như Bụt" dùng để khen người rất hiền lành, tốt bụng.' },
        { q: 'Cặp từ nào sau đây là cặp từ TRÁI NGHĨA?', opts: ['Xinh đẹp – Dễ thương', 'Đoàn kết – Chia rẽ', 'Chăm chỉ – Cần cù', 'Vui vẻ – Hạnh phúc'], ans: 1, explain: 'Đoàn kết trái nghĩa với Chia rẽ; 3 cặp kia đều là từ gần nghĩa.' }
      ]
    }
  ];

  window.CURRICULUM_DATA[1].lessons.push(...g1Extra);
  window.CURRICULUM_DATA[2].lessons.push(...g2Extra);
})();

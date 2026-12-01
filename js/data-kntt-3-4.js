// =========================================================
// BỘ SÁCH KẾT NỐI TRI THỨC VỚI CUỘC SỐNG (KNTT) + NÂNG CAO
// LỚP 3 & LỚP 4: Bài học theo chủ đề, Bộ đề ôn tập, Toán Tư Duy, Tiếng Việt Nâng Cao
// =========================================================

(function () {
  const g3Extra = [
    // --- SGK KNTT LỚP 3 ---
    {
      id: 'kntt-g3-toan-hinh',
      grade: 3,
      subject: 'toan',
      subjectName: 'Toán KNTT',
      source: 'KNTT • Chủ đề Hình học & Đo lường',
      isAdvanced: false,
      title: 'Góc vuông, Hình tròn (Tâm – Bán kính – Đường kính) & Mi-li-mét, Gam',
      desc: 'Nắm chắc kiến thức hình học & đơn vị đo (mm, g, ml) chuẩn SGK Toán 3 Kết nối tri thức.',
      stars: 15,
      theory: [
        'Dùng ê-ke để kiểm tra góc vuông. Hình vuông và hình chữ nhật đều có 4 góc vuông.',
        'Trong một hình tròn: Đường kính dài gấp 2 lần bán kính (d = r × 2). Tâm là trung điểm của đường kính.',
        'Đổi đơn vị: 1 cm = 10 mm; 1 kg = 1000 g; 1 lít = 1000 ml.'
      ],
      tip: '💡 Đường kính luôn đi qua tâm O và dài gấp đôi bán kính!',
      questions: [
        { q: 'Một hình tròn có bán kính r = 6 cm. Đường kính của hình tròn đó là:', opts: ['3 cm', '12 cm', '18 cm', '6 cm'], ans: 1, explain: 'Đường kính = Bán kính × 2 = 6 × 2 = 12 (cm).' },
        { q: 'Đổi đơn vị: 3 kg 250 g = ... g?', opts: ['325 g', '3250 g', '3025 g', '550 g'], ans: 1, explain: '3 kg = 3000 g → 3000 + 250 = 3250 g.' },
        { q: '1 lít nước rót đều vào 5 cốc. Mỗi cốc có bao nhiêu mi-li-lít (ml) nước?', opts: ['100 ml', '200 ml', '250 ml', '500 ml'], ans: 1, explain: '1 lít = 1000 ml; 1000 : 5 = 200 (ml).' },
        { q: 'Điểm M là trung điểm của đoạn thẳng AB dài 16 cm. Độ dài đoạn AM là:', opts: ['4 cm', '8 cm', '10 cm', '32 cm'], ans: 1, explain: 'Trung điểm chia đoạn thẳng thành 2 phần bằng nhau: 16 : 2 = 8 (cm).' }
      ]
    },
    {
      id: 'kntt-g3-toan-de1',
      grade: 3,
      subject: 'toan',
      subjectName: 'Toán KNTT',
      source: 'KNTT • Bộ đề ôn tập HK1 & HK2',
      isAdvanced: false,
      title: 'Bộ đề tổng hợp Toán 3 (Số đến 100.000 & Chữ số La Mã)',
      desc: 'Đề kiểm tra tổng hợp: đọc viết số La Mã, làm tròn số, nhân chia số có nhiều chữ số và giải toán 2 bước.',
      stars: 18,
      theory: [
        'Chữ số La Mã cơ bản: I (1), V (5), X (10), IV (4), VI (6), IX (9), XI (11), XX (20).',
        'Gấp một số lên nhiều lần: lấy số đó NHÂN với số lần. Giảm một số đi nhiều lần: lấy số đó CHIA cho số lần.',
        'Làm tròn số đến hàng trăm: nếu chữ số hàng chục từ 5 trở lên thì làm tròn lên, dưới 5 thì làm tròn xuống.'
      ],
      tip: '💡 IV = 5 − 1 = 4; VI = 5 + 1 = 6; IX = 10 − 1 = 9!',
      questions: [
        { q: 'Số La Mã XIV biểu diễn số nào?', opts: ['16', '14', '15', '19'], ans: 1, explain: 'X = 10, IV = 4 → XIV = 14.' },
        { q: 'Làm tròn số 4 762 đến hàng trăm ta được số nào?', opts: ['4 700', '4 800', '5 000', '4 760'], ans: 1, explain: 'Chữ số hàng chục là 6 (≥ 5) nên làm tròn lên thành 4 800.' },
        { q: 'Thùng thứ nhất có 18 lít dầu. Thùng thứ hai có số dầu gấp 3 lần thùng thứ nhất. Cả hai thùng có tất cả:', opts: ['54 lít', '72 lít', '21 lít', '64 lít'], ans: 1, explain: 'Thùng hai: 18 × 3 = 54 lít. Cả hai thùng: 18 + 54 = 72 lít.' },
        { q: 'Kết quả của phép tính 1 205 × 4 là:', opts: ['4 800', '4 820', '4 802', '4 620'], ans: 1, explain: '1205 × 4 = 4820.' }
      ]
    },
    {
      id: 'kntt-g3-tv-kntt',
      grade: 3,
      subject: 'tiengviet',
      subjectName: 'Tiếng Việt KNTT',
      source: 'KNTT • Luyện từ & Câu Lớp 3',
      isAdvanced: false,
      title: 'Câu khiến, Câu cảm, Dấu hai chấm & Mở rộng vốn từ',
      desc: 'Phân biệt 4 kiểu câu theo mục đích nói (Kể – Hỏi – Khiến – Cảm) và cách dùng dấu hai chấm, dấu ngoặc kép.',
      stars: 15,
      theory: [
        'Câu khiến dùng để nêu yêu cầu, đề nghị, mong muốn (thường có các từ: hãy, đừng, chớ, nhé, đi... và kết thúc bằng dấu chấm hoặc chấm than).',
        'Câu cảm dùng để bộc lộ cảm xúc vui, buồn, ngạc nhiên (thường có: ôi, chao ôi, quá, lắm, thật... và kết thúc bằng dấu chấm than !).',
        'Dấu hai chấm (:) báo hiệu bộ phận đứng sau là lời nói trực tiếp của nhân vật hoặc lời giải thích, liệt kê.'
      ],
      tip: '💡 Phân biệt nhanh: Câu KHIẾN có lời nhờ/ra lệnh ("Hãy...", "Đừng..."), Câu CẢM có từ bộc lộ cảm xúc ("Ôi...", "...quá!").',
      questions: [
        { q: 'Câu nào sau đây là CÂU KHIẾN?', opts: ['Hôm nay trời mát mẻ quá!', 'Bạn hãy giữ gìn vệ sinh lớp học nhé!', 'Bạn có thích đọc truyện không?', 'Lớp em có 32 học sinh.'], ans: 1, explain: 'Câu có từ "hãy ... nhé!" nêu lời đề nghị → Câu khiến.' },
        { q: 'Dấu ngoặc kép (" ") trong câu: Cô giáo khen: "Em viết chữ rất đẹp!" có tác dụng gì?', opts: ['Kết thúc câu hỏi', 'Đánh dấu lời nói trực tiếp của nhân vật', 'Ngăn cách các từ cùng loại', 'Thể hiện sự ngạc nhiên'], ans: 1, explain: 'Dấu ngoặc kép dùng để dẫn trực tiếp lời nói của cô giáo.' },
        { q: 'Từ nào chỉ hoạt động của trí thức (nhà khoa học, bác sĩ, giáo viên)?', opts: ['Nghiên cứu, khám bệnh, giảng dạy', 'Cày ruộng, gặt lúa', 'Xây nhà, lái xe', 'Bán hàng, dệt vải'], ans: 0, explain: 'Nghiên cứu, khám bệnh, giảng dạy là hoạt động của đội ngũ trí thức.' }
      ]
    },
    {
      id: 'kntt-g3-ta-global',
      grade: 3,
      subject: 'tienganh',
      subjectName: 'Tiếng Anh Global Success',
      source: 'KNTT • Global Success 3',
      isAdvanced: false,
      title: 'Jobs, Rooms in the House & Pets (Unit 11–18)',
      desc: 'Luyện từ vựng nghề nghiệp, các phòng trong nhà, thú cưng và cấu trúc There is / There are.',
      stars: 15,
      theory: [
        'Nghề nghiệp: Teacher (giáo viên), Doctor (bác sĩ), Driver (tài xế), Worker (công nhân), Farmer (nông dân).',
        'Phòng trong nhà: Living room (phòng khách), Bedroom (phòng ngủ), Kitchen (nhà bếp), Bathroom (phòng tắm).',
        'There is + danh từ số ít (Có một...); There are + danh từ số nhiều (Có nhiều...).'
      ],
      tip: '💡 Thấy "a / an" dùng There is; thấy số lượng từ 2 trở lên (two, three, some...) dùng There are!',
      questions: [
        { q: 'Điền từ đúng: "There ___ two chairs in the living room."', opts: ['is', 'are', 'am', 'be'], ans: 1, explain: '"two chairs" là số nhiều nên dùng "There are".' },
        { q: '"My father is a doctor." nghĩa là gì?', opts: ['Bố tôi là giáo viên', 'Bố tôi là bác sĩ', 'Bố tôi là nông dân', 'Bố tôi là tài xế'], ans: 1, explain: 'doctor = bác sĩ.' },
        { q: 'Nơi cả nhà nấu ăn gọi là gì trong Tiếng Anh?', opts: ['Bedroom', 'Kitchen', 'Bathroom', 'Garden'], ans: 1, explain: 'Kitchen = Nhà bếp.' }
      ]
    },
    // --- BÀI NÂNG CAO LỚP 3: TOÁN TƯ DUY & TIẾNG VIỆT NÂNG CAO ---
    {
      id: 'adv-g3-toan-2',
      grade: 3,
      subject: 'nangcao',
      subjectName: 'Toán Tư Duy',
      source: 'Toán Tư Duy • Lớp 3',
      isAdvanced: true,
      title: 'Bài toán Rút về đơn vị & Tính chu vi hình ghép thông minh',
      desc: 'Chinh phục dạng toán rút về đơn vị 2 bước và kỹ thuật dịch chuyển cạnh để tính chu vi hình chữ L.',
      stars: 26,
      theory: [
        'Dạng Rút về đơn vị: Bước 1 tìm giá trị của 1 phần (phép chia); Bước 2 tìm giá trị của nhiều phần (phép nhân) hoặc số nhóm (phép chia).',
        'Chu vi hình ghép từ các hình vuông: khi ghép 2 hình vuông cạnh a thành 1 hình chữ nhật, 2 cạnh tiếp giáp nhau bị ẩn vào trong nên không tính vào chu vi!',
        'Tính nhanh biểu thức bằng tính chất phân phối: a × b + a × c = a × (b + c).'
      ],
      tip: '💡 Muốn tính nhanh 7 × 6 + 7 × 4, gom ngay số 7 ra ngoài: 7 × (6 + 4) = 7 × 10 = 70!',
      questions: [
        { q: 'Có 42 quyển vở xếp đều vào 6 chồng. Hỏi 9 chồng như thế có bao nhiêu quyển vở?', opts: ['54 quyển', '63 quyển', '72 quyển', '48 quyển'], ans: 1, explain: '1 chồng có: 42 : 6 = 7 quyển. 9 chồng có: 7 × 9 = 63 quyển.' },
        { q: 'Tính nhanh giá trị biểu thức: 8 × 7 + 8 × 3 = ?', opts: ['70', '80', '90', '56'], ans: 1, explain: '8 × (7 + 3) = 8 × 10 = 80.' },
        { q: 'Ghép 2 hình vuông cạnh 5 cm sát nhau thành một hình chữ nhật. Chu vi hình chữ nhật mới là:', opts: ['40 cm', '30 cm', '25 cm', '35 cm'], ans: 1, explain: 'Hình chữ nhật mới dài 10 cm, rộng 5 cm → Chu vi = (10 + 5) × 2 = 30 (cm).' },
        { q: 'Một người cưa một khúc gỗ dài thành 5 đoạn bằng nhau, mỗi lần cưa mất 4 phút. Hỏi người đó cưa xong mất bao lâu?', opts: ['20 phút', '16 phút', '12 phút', '24 phút'], ans: 1, explain: 'Cưa thành 5 đoạn chỉ cần 4 nhát cưa! Thời gian = 4 × 4 = 16 phút.' }
      ]
    },
    {
      id: 'adv-g3-tv-1',
      grade: 3,
      subject: 'nangcao',
      subjectName: 'Tiếng Việt Nâng Cao',
      source: 'Tiếng Việt Nâng Cao • Lớp 3',
      isAdvanced: true,
      title: 'Nghệ thuật So sánh – Nhân hóa nâng cao & Kho tàng Thành ngữ',
      desc: 'Phân tích các kiểu so sánh (sự vật với sự vật, âm thanh với âm thanh) và vận dụng thành ngữ vào văn viết.',
      stars: 26,
      theory: [
        'Các kiểu so sánh nâng cao: So sánh ngang bằng (như, tựa, là...) và So sánh hơn kém (hơn, chẳng bằng...).',
        '3 cách nhân hóa hay gặp: (1) Gọi vật bằng từ gọi người (chị Gió, bác Trâu); (2) Tả vật bằng từ tả hoạt động/tính nết người (cây đứng trầm ngâm); (3) Trò chuyện với vật như với người.',
        'Hiểu đúng nghĩa bóng của thành ngữ: "Mưa thuận gió hòa", "Uống nước nhớ nguồn", "Có công mài sắt, có ngày nên kim".'
      ],
      tip: '💡 Khi cảm thụ một câu thơ có nhân hóa, hãy nêu rõ: "Cách nhân hóa giúp sự vật trở nên sinh động, gần gũi và có tâm hồn như con người!"',
      questions: [
        { q: 'Câu thơ "Trâu ơi ta bảo trâu này / Trâu ra ngoài ruộng trâu cày với ta" nhân hóa con trâu bằng cách nào?', opts: ['Dùng từ gọi người', 'Trò chuyện, xưng hô thân mật với con trâu như với người bạn', 'So sánh con trâu với người', 'Chỉ tả ngoại hình con trâu'], ans: 1, explain: 'Tác giả gọi "Trâu ơi" và trò chuyện trực tiếp với con trâu như một người bạn.' },
        { q: 'Câu tục ngữ "Có công mài sắt, có ngày nên kim" khuyên chúng ta điều gì?', opts: ['Phải biết tiết kiệm tiền', 'Phải kiên trì, nhẫn nại thì việc khó mấy cũng thành công', 'Phải yêu quý thiên nhiên', 'Phải đoàn kết với bạn bè'], ans: 1, explain: 'Khuyên con người kiên trì, chịu khó rèn luyện sẽ đạt được kết quả xứng đáng.' },
        { q: 'Trong câu "Ngôi sao nhỏ bé nháy mắt tinh nghịch trên bầu trời", từ ngữ nào thể hiện phép nhân hóa?', opts: ['Ngôi sao nhỏ bé', 'nháy mắt tinh nghịch', 'trên bầu trời', 'bầu trời'], ans: 1, explain: '"nháy mắt tinh nghịch" là hành động, nét tính cách của con người.' },
        { q: 'Câu nào sử dụng phép SO SÁNH HƠN KÉM?', opts: ['Trăng tròn như quả bóng.', 'Công cha như núi Thái Sơn.', 'Những ngôi sao thức ngoài kia / Chẳng bằng mẹ đã thức vì chúng con.', 'Mặt hồ phẳng lặng như gương.'], ans: 2, explain: 'Từ "Chẳng bằng" tạo nên phép so sánh hơn kém đầy xúc động về tình mẹ.' }
      ]
    }
  ];

  const g4Extra = [
    // --- SGK KNTT LỚP 4 ---
    {
      id: 'kntt-g4-toan-hinh',
      grade: 4,
      subject: 'toan',
      subjectName: 'Toán KNTT',
      source: 'KNTT • Chủ đề Góc, Đường thẳng & Hình học',
      isAdvanced: false,
      title: 'Góc nhọn – Góc tù – Góc bẹt, Hình bình hành & Hình thoi',
      desc: 'Đo góc bằng thước đo góc, nhận biết hai đường thẳng song song/vuông góc và đặc điểm hình bình hành, hình thoi.',
      stars: 16,
      theory: [
        'Góc vuông = 90°; Góc nhọn < 90°; Góc tù > 90° và < 180°; Góc bẹt = 180° (bằng 2 góc vuông).',
        'Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau.',
        'Hình thoi có 4 cạnh bằng nhau, hai đường chéo vuông góc với nhau và cắt nhau tại trung điểm mỗi đường.',
        'Đổi đơn vị khối lượng: 1 yến = 10 kg; 1 tạ = 100 kg; 1 tấn = 1000 kg. Thế kỷ: 1 thế kỷ = 100 năm.'
      ],
      tip: '💡 Năm 2026 thuộc thế kỷ XXI (21), vì 2001 đến 2100 là thế kỷ 21!',
      questions: [
        { q: 'Góc có số đo bằng 120° là loại góc nào?', opts: ['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'], ans: 2, explain: 'Vì 90° < 120° < 180° nên đây là góc tù.' },
        { q: 'Đặc điểm nào ĐÚNG với hình thoi?', opts: ['Có 4 góc vuông', 'Có 4 cạnh bằng nhau và 2 đường chéo vuông góc', 'Chỉ có 2 cạnh song song', 'Có 3 cạnh bằng nhau'], ans: 1, explain: 'Hình thoi có 4 cạnh bằng nhau và hai đường chéo vuông góc với nhau.' },
        { q: 'Đổi đơn vị: 2 tấn 5 tạ = ... kg?', opts: ['250 kg', '2 050 kg', '2 500 kg', '25 000 kg'], ans: 2, explain: '2 tấn = 2000 kg; 5 tạ = 500 kg → 2500 kg.' },
        { q: 'Chiến thắng Bạch Đằng năm 938 thuộc thế kỷ thứ mấy?', opts: ['Thế kỷ IX (9)', 'Thế kỷ X (10)', 'Thế kỷ XI (11)', 'Thế kỷ VIII (8)'], ans: 1, explain: 'Từ năm 901 đến năm 1000 thuộc thế kỷ X (thế kỷ 10).' }
      ]
    },
    {
      id: 'kntt-g4-toan-de1',
      grade: 4,
      subject: 'toan',
      subjectName: 'Toán KNTT',
      source: 'KNTT • Bộ đề ôn tập HK1 & HK2',
      isAdvanced: false,
      title: 'Bộ đề tổng hợp Toán 4 (Số có nhiều chữ số & Phân số)',
      desc: 'Đề ôn tập chuẩn KNTT 4: lớp triệu, tính chất giao hoán/kết hợp, rút gọn phân số và giải toán thực tế.',
      stars: 18,
      theory: [
        'Hàng và lớp: Lớp đơn vị (đơn vị, chục, trăm), Lớp nghìn (nghìn, chục nghìn, trăm nghìn), Lớp triệu (triệu, chục triệu, trăm triệu).',
        'Tính chất kết hợp và phân phối giúp tính nhẩm cực nhanh: 25 × 4 = 100; 125 × 8 = 1000.',
        'Muốn tìm phân số của một số (VD: tìm 2/5 của 30): lấy 30 × 2 : 5 = 12.'
      ],
      tip: '💡 Thuộc lòng 2 cặp vàng: 25 × 4 = 100 và 125 × 8 = 1000 để tính nhanh mọi biểu thức lớp 4!',
      questions: [
        { q: 'Trong số 5 482 109, chữ số 4 thuộc hàng nào?', opts: ['Hàng chục nghìn', 'Hàng trăm nghìn', 'Hàng triệu', 'Hàng nghìn'], ans: 1, explain: 'Số 4 đứng ở vị trí thứ 6 từ phải sang trái → Hàng trăm nghìn (giá trị 400 000).' },
        { q: 'Tính thuận tiện: 25 × 17 × 4 = ?', opts: ['1 700', '1 070', '170', '17 000'], ans: 0, explain: '(25 × 4) × 17 = 100 × 17 = 1 700.' },
        { q: 'Một cửa hàng có 45 kg gạo, đã bán 3/5 số gạo đó. Hỏi cửa hàng đã bán bao nhiêu ki-lô-gam gạo?', opts: ['9 kg', '18 kg', '27 kg', '30 kg'], ans: 2, explain: '45 × 3 : 5 = 27 (kg).' },
        { q: 'Phân số 18/24 rút gọn đến tối giản là:', opts: ['9/12', '6/8', '3/4', '2/3'], ans: 2, explain: 'Chia cả tử và mẫu cho 6: 18:6 = 3, 24:6 = 4 → 3/4.' }
      ]
    },
    {
      id: 'kntt-g4-tv-kntt',
      grade: 4,
      subject: 'tiengviet',
      subjectName: 'Tiếng Việt KNTT',
      source: 'KNTT • Luyện từ & Câu Lớp 4',
      isAdvanced: false,
      title: 'Chủ ngữ – Vị ngữ – Trạng ngữ & Dấu gạch ngang',
      desc: 'Xác định thành phần chính (Chủ ngữ, Vị ngữ) và thành phần phụ (Trạng ngữ chỉ thời gian, nơi chốn, nguyên nhân).',
      stars: 16,
      theory: [
        'Câu đơn gồm 2 thành phần chính: Chủ ngữ (trả lời Ai/Cái gì/Con gì?) và Vị ngữ (trả lời Làm gì/Thế nào/Là gì?).',
        'Trạng ngữ là thành phần phụ bổ sung ý nghĩa về thời gian, nơi chốn, nguyên nhân, mục đích, phương tiện cho câu.',
        'Dấu gạch ngang (–) dùng để: đánh dấu chỗ bắt đầu lời nói nhân vật trong đối thoại, đánh dấu các ý liệt kê, hoặc nối các từ trong một liên danh.'
      ],
      tip: '💡 Trạng ngữ thường đứng ở đầu câu và ngăn cách với Chủ ngữ bằng một dấu phẩy (,).',
      questions: [
        { q: 'Trong câu "Mùa xuân, trăm hoa đua nở rực rỡ.", bộ phận "Mùa xuân" là thành phần gì?', opts: ['Chủ ngữ', 'Vị ngữ', 'Trạng ngữ chỉ thời gian', 'Trạng ngữ chỉ nơi chốn'], ans: 2, explain: '"Mùa xuân" trả lời cho câu hỏi "Khi nào?" → Trạng ngữ chỉ thời gian.' },
        { q: 'Xác định CHỦ NGỮ trong câu: "Trên cành cao, những chú chim sơn ca đang cất tiếng hót."', opts: ['Trên cành cao', 'những chú chim sơn ca', 'đang cất tiếng hót', 'tiếng hót'], ans: 1, explain: 'Trả lời câu hỏi "Con gì đang cất tiếng hót?" → những chú chim sơn ca.' },
        { q: 'Trạng ngữ trong câu "Vì chăm chỉ học tập, Lan đạt giải Nhất cuộc thi Toán." chỉ gì?', opts: ['Thời gian', 'Nơi chốn', 'Nguyên nhân', 'Phương tiện'], ans: 2, explain: 'Bắt đầu bằng "Vì..." trả lời câu hỏi "Vì sao?" → Trạng ngữ chỉ nguyên nhân.' }
      ]
    },
    {
      id: 'kntt-g4-lsdl',
      grade: 4,
      subject: 'khoahoc',
      subjectName: 'Lịch sử & Địa lý KNTT',
      source: 'KNTT • Lịch sử & Địa lý 4',
      isAdvanced: false,
      title: 'Vùng Đồng bằng Bắc Bộ, Thăng Long – Hà Nội & Triều Lý – Trần',
      desc: 'Khám phá địa lý Đồng bằng Bắc Bộ, sự kiện Lý Công Uẩn dời đô năm 1010 và hào khí Đông A thời Trần.',
      stars: 16,
      theory: [
        'Đồng bằng Bắc Bộ do phù sa sông Hồng và sông Thái Bình bồi đắp, có hệ thống đê ngăn lũ nổi tiếng.',
        'Năm 1010, vua Lý Thái Tổ (Lý Công Uẩn) ban Chiếu dời đô từ Hoa Lư (Ninh Bình) ra Đại La và đổi tên thành Thăng Long.',
        'Thời nhà Trần, quân dân Đại Việt 3 lần đánh thắng quân xâm lược Mông – Nguyên với các danh tướng Trần Quốc Tuấn (Trần Hưng Đạo), Trần Quốc Toản.'
      ],
      tip: '💡 Nhớ mốc son năm 1010: Vua Lý Thái Tổ dời đô về Thăng Long (Hà Nội ngày nay)!',
      questions: [
        { q: 'Đồng bằng Bắc Bộ được bồi đắp bởi phù sa của hai hệ thống sông nào?', opts: ['Sông Tiền và sông Hậu', 'Sông Hồng và sông Thái Bình', 'Sông Mã và sông Cả', 'Sông Hương và sông Thu Bồn'], ans: 1, explain: 'Hệ thống sông Hồng và sông Thái Bình bồi đắp nên Đồng bằng Bắc Bộ.' },
        { q: 'Vị vua nào đã ban "Chiếu dời đô" từ Hoa Lư về Thăng Long năm 1010?', opts: ['Đinh Tiên Hoàng', 'Lý Thái Tổ (Lý Công Uẩn)', 'Trần Thái Tông', 'Lê Lợi'], ans: 1, explain: 'Năm 1010, Lý Thái Tổ dời đô về Đại La và đặt tên là Thăng Long.' },
        { q: 'Ai là vị anh hùng nhỏ tuổi bóp nát quả cam vì không được dự bàn việc nước đánh giặc Nguyên?', opts: ['Trần Quốc Toản', 'Trần Bình Trọng', 'Lý Thường Kiệt', 'Phạm Ngũ Lão'], ans: 0, explain: 'Hoài Văn Hầu Trần Quốc Toản với lá cờ thêu 6 chữ vàng "Phá cường địch, báo hoàng ân".' }
      ]
    },
    // --- BÀI NÂNG CAO LỚP 4: TOÁN TƯ DUY & TIẾNG VIỆT NÂNG CAO ---
    {
      id: 'adv-g4-toan-2',
      grade: 4,
      subject: 'nangcao',
      subjectName: 'Toán Tư Duy',
      source: 'Toán Tư Duy • Lớp 4',
      isAdvanced: true,
      title: 'Trung bình cộng nâng cao & Tìm chữ số tận cùng',
      desc: 'Giải quyết bài toán "nhiều hơn / ít hơn trung bình cộng" và tìm quy luật chữ số tận cùng của tích nhiều thừa số.',
      stars: 28,
      theory: [
        'Tích của một số chẵn với số tận cùng là 5 LUÔN có chữ số tận cùng bằng 0.',
        'Tích của các số lẻ mà có ít nhất một thừa số tận cùng là 5 LUÔN có chữ số tận cùng bằng 5.',
        'Bài toán Trung bình cộng nâng cao: Vẽ sơ đồ đoạn thẳng! Nếu số thứ 3 lớn hơn TBC của cả 3 số là k đơn vị thì phần dư k đó bù sang cho 2 số đầu.'
      ],
      tip: '💡 Thấy trong một tích có cả số 5 và số chẵn (2, 4, 6, 8) → chữ số tận cùng chắc chắn là 0!',
      questions: [
        { q: 'Chữ số tận cùng của tích: 1 × 3 × 5 × 7 × 9 × 11 là bao nhiêu?', opts: ['0', '5', '1', '9'], ans: 1, explain: 'Tất cả đều là số lẻ và có thừa số 5 → Tích tận cùng là 5.' },
        { q: 'Chữ số tận cùng của tích: 2 × 4 × 5 × 6 × 8 là bao nhiêu?', opts: ['0', '2', '4', '8'], ans: 0, explain: 'Có thừa số 5 nhân với số chẵn (2 × 5 = 10) → Tích tận cùng là 0.' },
        { q: 'An có 18 viên bi, Bình có 22 viên bi. Chi có số bi bằng trung bình cộng số bi của cả 3 bạn. Hỏi Chi có mấy viên bi?', opts: ['19 viên', '20 viên', '21 viên', '24 viên'], ans: 1, explain: 'Vì Chi đúng bằng TBC của cả 3 bạn nên Chi cũng bằng TBC của An và Bình: (18 + 22) : 2 = 20 (viên).' },
        { q: 'Hiệu hai số là 24, tỉ số của hai số là 3/5. Tìm số bé.', opts: ['36', '60', '12', '48'], ans: 0, explain: 'Hiệu số phần: 5 − 3 = 2 phần. Giá trị 1 phần: 24 : 2 = 12. Số bé = 12 × 3 = 36.' }
      ]
    },
    {
      id: 'adv-g4-tv-1',
      grade: 4,
      subject: 'nangcao',
      subjectName: 'Tiếng Việt Nâng Cao',
      source: 'Tiếng Việt Nâng Cao • Lớp 4',
      isAdvanced: true,
      title: 'Từ ghép – Từ láy, Thành ngữ & Cảm thụ văn học Lớp 4',
      desc: 'Phân biệt chính xác từ ghép tổng hợp – phân loại với từ láy (toàn bộ, bộ phận) và cảm thụ cái hay của từ ngữ.',
      stars: 28,
      theory: [
        'Từ ghép: các tiếng có quan hệ về NGHĨA (VD: ông bà, xe đạp, tươi tốt). Từ láy: các tiếng có quan hệ về ÂM (lặp âm đầu, lặp vần hoặc lặp cả tiếng, VD: lung linh, lấp lánh, xanh xanh).',
        'Cẩn thận bẫy hay gặp: "tươi tốt", "đi đứng", "mặt mũi", "học hành" là TỪ GHÉP (vì cả 2 tiếng đều có nghĩa), không phải từ láy!',
        'Cảm thụ văn học: chú ý các từ láy gợi hình/gợi thanh giúp bức tranh thiên nhiên thêm sống động.'
      ],
      tip: '💡 Mẹo phân biệt Từ ghép và Từ láy: Nếu CẢ HAI tiếng đều có nghĩa rõ ràng khi đứng một mình → đó là TỪ GHÉP!',
      questions: [
        { q: 'Từ nào dưới đây là TỪ LÁY?', opts: ['tươi tốt', 'long lanh', 'mặt mũi', 'buôn bán'], ans: 1, explain: '"long lanh" chỉ có quan hệ láy âm đầu "l", không phải 2 tiếng có nghĩa riêng → Từ láy. Ba từ kia đều là từ ghép.' },
        { q: 'Từ "đi đứng" thuộc loại từ nào?', opts: ['Từ đơn', 'Từ láy âm đầu', 'Từ ghép tổng hợp', 'Từ ghép phân loại'], ans: 2, explain: 'Cả "đi" và "đứng" đều có nghĩa chỉ hoạt động → Từ ghép tổng hợp (không phải từ láy!).' },
        { q: 'Thành ngữ "Thẳng như ruột ngựa" chỉ tính cách gì của con người?', opts: ['Gian dối', 'Ngay thẳng, bộc trực, có gì nói nấy', 'Nhút nhát', 'Keo kiệt'], ans: 1, explain: 'Chỉ người tính tình thẳng thắn, bộc trực, không quanh co.' },
        { q: 'Từ láy "rì rào" trong câu "Hàng tre rì rào trong gió chiều" gợi tả điều gì?', opts: ['Màu sắc xanh mướt của tre', 'Âm thanh êm dịu của lá tre đung đưa trong gió', 'Chiều cao của hàng tre', 'Mùi hương của tre'], ans: 1, explain: '"rì rào" là từ láy tượng thanh, gợi tiếng gió thổi qua kẽ lá êm tai.' }
      ]
    }
  ];

  window.CURRICULUM_DATA[3].lessons.push(...g3Extra);
  window.CURRICULUM_DATA[4].lessons.push(...g4Extra);
})();

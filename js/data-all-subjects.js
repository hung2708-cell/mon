// =========================================================
// TẤT CẢ CÁC MÔN HỌC SGK KẾT NỐI TRI THỨC (LỚP 1 – LỚP 5)
// Bổ sung: Đạo đức, Tin học & Công nghệ, Âm nhạc & Mỹ thuật,
// Giáo dục thể chất & Hoạt động trải nghiệm
// =========================================================

(function () {
  const allSubjectsByGrade = {
    1: [
      {
        id: 'kntt-g1-dd-1',
        grade: 1,
        subject: 'daoduc',
        subjectName: 'Đạo đức KNTT',
        source: 'SGK Đạo đức 1 • KNTT',
        isAdvanced: false,
        title: 'Yêu thương gia đình, Lễ phép & Tự giác làm việc',
        desc: 'Học cách chào hỏi lễ phép với ông bà, cha mẹ, thầy cô và biết tự phục vụ bản thân.',
        stars: 12,
        theory: [
          'Lễ phép: Gặp người lớn biết khoanh tay chào, nói "dạ, thưa", biết nói "cảm ơn" khi được giúp và "xin lỗi" khi mắc lỗi.',
          'Yêu thương gia đình: Quan tâm, vâng lời ông bà, bố mẹ và nhường nhịn em nhỏ.',
          'Tự giác: Tự đánh răng, mặc quần áo, xếp gọn đồ chơi và chuẩn bị sách vở trước khi đi học.'
        ],
        tip: '💡 Lời nói lễ phép "Dạ, thưa, cảm ơn, xin lỗi" giúp bé luôn được mọi người yêu quý!',
        questions: [
          { q: 'Khi nhận quà từ ông bà, bé nên nói gì?', opts: ['Không nói gì cả', 'Cháu cảm ơn ông bà ạ!', 'Quà này bé quá!', 'Đưa đây cho cháu!'], ans: 1, explain: 'Nhận quà bằng hai tay và nói lời cảm ơn lễ phép.' },
          { q: 'Nếu lỡ tay làm rơi vỡ cốc nước, bé nên làm gì?', opts: ['Đổ lỗi cho em nhỏ', 'Giấu đi không nói', 'Thật thà nhận lỗi và xin lỗi bố mẹ', 'Khóc ầm lên'], ans: 2, explain: 'Thật thà nhận lỗi là đức tính rất đáng khen của học sinh ngoan.' },
          { q: 'Việc nào dưới đây bé lớp 1 có thể tự làm để giúp bố mẹ?', opts: ['Tự dọn đồ chơi và gấp chăn màn gọn gàng', 'Lái xe máy đi chợ', 'Sửa chữa ổ điện', 'Nấu ăn bằng bếp gas một mình'], ans: 0, explain: 'Tự dọn đồ chơi, gấp chăn màn vừa an toàn vừa giúp rèn tính tự giác.' }
        ]
      },
      {
        id: 'kntt-g1-nt-1',
        grade: 1,
        subject: 'nghethuat',
        subjectName: 'Âm nhạc & Mỹ thuật',
        source: 'SGK Âm nhạc & Mỹ thuật 1 • KNTT',
        isAdvanced: false,
        title: '3 Màu cơ bản, Chấm – Nét – Hình & Nhịp điệu vui tươi',
        desc: 'Làm quen 3 màu cơ bản trong Mỹ thuật và cảm thụ cao độ, nhịp phách trong Âm nhạc lớp 1.',
        stars: 12,
        theory: [
          'Trong Mỹ thuật có 3 màu cơ bản: Đỏ, Vàng, Xanh lam (từ 3 màu này pha ra rất nhiều màu sắc khác!).',
          'Các yếu tố tạo hình cơ bản: Chấm, Nét (nét thẳng, nét cong, nét gấp khúc), Hình và Mảng màu.',
          'Trong Âm nhạc: Có âm thanh cao – thấp, dài – ngắn và các nhạc cụ gõ quen thuộc như thanh phách, trống nhỏ.'
        ],
        tip: '💡 Pha Đỏ + Vàng = Cam; Vàng + Xanh lam = Xanh lục; Đỏ + Xanh lam = Tím!',
        questions: [
          { q: 'Ba màu cơ bản trong Mỹ thuật là những màu nào?', opts: ['Đỏ, Vàng, Xanh lam', 'Đen, Trắng, Xám', 'Cam, Tím, Hồng', 'Nâu, Đen, Xanh lá'], ans: 0, explain: 'Đỏ, Vàng và Xanh lam là 3 màu gốc (cơ bản) không thể pha từ màu khác.' },
          { q: 'Khi pha màu Vàng với màu Xanh lam, ta được màu gì?', opts: ['Màu cam', 'Màu xanh lá cây (xanh lục)', 'Màu tím', 'Màu hồng'], ans: 1, explain: 'Vàng + Xanh lam = Xanh lá cây!' },
          { q: 'Nhạc cụ nào sau đây dùng để gõ giữ nhịp trong giờ Âm nhạc lớp 1?', opts: ['Thanh phách / Trống nhỏ', 'Cái thước kẻ', 'Cái kéo', 'Hộp màu'], ans: 0, explain: 'Thanh phách và trống nhỏ là nhạc cụ gõ quen thuộc ở tiểu học.' }
        ]
      },
      {
        id: 'kntt-g1-gdtc-1',
        grade: 1,
        subject: 'gdtc',
        subjectName: 'GDTC & Trải nghiệm',
        source: 'SGK GDTC & HĐTN 1 • KNTT',
        isAdvanced: false,
        title: 'Tư thế vận động đúng, Rửa tay 6 bước & Kết bạn mới',
        desc: 'Rèn luyện tư thế đứng nghiêm – nghỉ, giữ vệ sinh cá nhân phòng bệnh và hòa đồng cùng bạn bè.',
        stars: 12,
        theory: [
          'Trước khi tập thể dục cần khởi động kỹ các khớp cổ tay, cổ chân, vai, gối để tránh chấn thương.',
          'Rửa tay bằng xà phòng và nước sạch trước khi ăn, sau khi đi vệ sinh và sau khi chơi ngoài trời.',
          'Hoạt động trải nghiệm: Biết giới thiệu tên mình, chia sẻ đồ chơi và giữ gìn trường lớp sạch đẹp.'
        ],
        tip: '💡 Tập thể dục 15–30 phút mỗi ngày giúp bé cao lớn và khỏe mạnh hơn!',
        questions: [
          { q: 'Trước khi chạy nhảy hoặc tập thể dục, chúng ta cần làm gì đầu tiên?', opts: ['Ăn thật no', 'Khởi động làm nóng các khớp', 'Nằm ngủ', 'Uống nước đá lạnh'], ans: 1, explain: 'Khởi động giúp cơ thể sẵn sàng và tránh bị đau cơ, trật khớp.' },
          { q: 'Thời điểm nào sau đây CẦN thiết phải rửa tay bằng xà phòng?', opts: ['Trước khi ăn và sau khi đi vệ sinh', 'Chỉ rửa vào Chủ Nhật', 'Không cần rửa nếu tay trông sạch', 'Chỉ rửa bằng nước lã'], ans: 0, explain: 'Rửa tay đúng lúc với xà phòng giúp diệt vi khuẩn, bảo vệ sức khỏe.' },
          { q: 'Khi thấy bạn mới còn rụt rè trong lớp, em nên làm gì?', opts: ['Không chơi với bạn', 'Chủ động làm quen và rủ bạn cùng chơi', 'Trêu chọc bạn', 'Bỏ đi chỗ khác'], ans: 1, explain: 'Chủ động kết bạn giúp lớp học vui vẻ và đoàn kết hơn.' }
        ]
      }
    ],

    2: [
      {
        id: 'kntt-g2-dd-1',
        grade: 2,
        subject: 'daoduc',
        subjectName: 'Đạo đức KNTT',
        source: 'SGK Đạo đức 2 • KNTT',
        isAdvanced: false,
        title: 'Quý trọng thời gian, Nhận lỗi & Bảo quản đồ dùng',
        desc: 'Biết lập thời gian biểu hợp lý, giữ gìn đồ dùng cá nhân/gia đình và kiểm soát cảm xúc.',
        stars: 14,
        theory: [
          'Quý trọng thời gian: Làm việc đúng giờ, học xong mới chơi, không trì hoãn bài tập.',
          'Nhận lỗi và sửa lỗi: Dũng cảm thừa nhận khi làm sai và tìm cách khắc phục hậu quả.',
          'Bảo quản đồ dùng: Dùng xong cất đúng nơi quy định, giữ sách vở phẳng phiu, không vẽ bậy lên tường.'
        ],
        tip: '💡 Thời gian đã trôi qua sẽ không quay lại — hãy dùng mỗi ngày thật ý nghĩa nhé!',
        questions: [
          { q: 'Việc làm nào thể hiện em biết quý trọng thời gian?', opts: ['Xem hoạt hình suốt buổi tối quên làm bài', 'Lập thời gian biểu và hoàn thành bài học đúng giờ', 'Đi học muộn thường xuyên', 'Vừa học vừa chơi đồ chơi'], ans: 1, explain: 'Có thời gian biểu giúp bé cân bằng giữa học tập và vui chơi.' },
          { q: 'Khi lỡ làm rách trang sách mượn của bạn, em nên làm gì?', opts: ['Trả lại mà không nói gì', 'Xin lỗi bạn và dán lại cẩn thận (hoặc đền quyển mới)', 'Nói là sách đã rách từ trước', 'Giấu luôn quyển sách'], ans: 1, explain: 'Biết nhận lỗi và sửa lỗi là hành động đẹp, trung thực.' },
          { q: 'Khi cảm thấy tức giận, cách làm nào giúp em bình tĩnh lại?', opts: ['Đập phá đồ đạc', 'Hít thở sâu, đếm từ 1 đến 10 và chia sẻ nhẹ nhàng', 'La hét thật to', 'Đánh bạn'], ans: 1, explain: 'Hít thở sâu giúp làm dịu cảm xúc tiêu cực rất hiệu quả.' }
        ]
      },
      {
        id: 'kntt-g2-nt-1',
        grade: 2,
        subject: 'nghethuat',
        subjectName: 'Âm nhạc & Mỹ thuật',
        source: 'SGK Âm nhạc & Mỹ thuật 2 • KNTT',
        isAdvanced: false,
        title: 'Màu đậm – Màu nhạt, Nặn tạo hình & 7 Nốt nhạc cơ bản',
        desc: 'Làm quen 7 tên nốt nhạc Đô – Rê – Mi – Pha – Son – La – Si và sắc độ đậm nhạt trong hội họa.',
        stars: 14,
        theory: [
          '7 nốt nhạc cơ bản theo thứ tự từ thấp lên cao: Đô (C) – Rê (D) – Mi (E) – Pha (F) – Son (G) – La (A) – Si (B).',
          'Màu đậm – màu nhạt giúp bức tranh có chiều sâu, nổi bật nhân vật chính trên nền tranh.',
          'Khi tô màu cần tô đều tay, không chờm ra ngoài nét vẽ và kết hợp màu nóng – màu lạnh hài hòa.'
        ],
        tip: '💡 Đọc xuôi và đọc ngược 7 nốt: Đô-Rê-Mi-Pha-Son-La-Si ↔ Si-La-Son-Pha-Mi-Rê-Đô!',
        questions: [
          { q: 'Thứ tự đúng của 7 nốt nhạc cơ bản từ thấp đến cao là:', opts: ['Đô – Rê – Mi – Pha – Son – La – Si', 'Đô – Mi – Rê – Son – Pha – La – Si', 'La – Si – Đô – Rê – Mi – Pha – Son', 'Đô – Rê – Pha – Mi – La – Son – Si'], ans: 0, explain: '7 nốt nhạc cơ bản: Đô, Rê, Mi, Pha, Son, La, Si.' },
          { q: 'Để hình vẽ bông hoa màu vàng nổi bật hơn, em nên tô nền xung quanh màu gì?', opts: ['Màu vàng giống hệt bông hoa', 'Màu xanh đậm hoặc tím nhạt để tạo tương phản', 'Không tô màu nào cả', 'Tô đè màu đen lên bông hoa'], ans: 1, explain: 'Màu nền tương phản (đậm/nhạt khác nhau) giúp hình chính nổi bật rõ nét.' },
          { q: 'Nhóm màu nào sau đây tạo cảm giác ấm áp (màu nóng)?', opts: ['Đỏ, cam, vàng', 'Xanh lam, xanh lục, tím', 'Đen, trắng, xám', 'Xanh dương nhạt'], ans: 0, explain: 'Đỏ, cam, vàng gợi ánh nắng và lửa → gọi là gam màu nóng.' }
        ]
      },
      {
        id: 'kntt-g2-gdtc-1',
        grade: 2,
        subject: 'gdtc',
        subjectName: 'GDTC & Trải nghiệm',
        source: 'SGK GDTC & HĐTN 2 • KNTT',
        isAdvanced: false,
        title: 'Bật nhảy, Giữ thăng bằng & An toàn phòng chống lạc đường',
        desc: 'Kỹ năng vận động cơ bản và kỹ năng sống quan trọng: ghi nhớ số điện thoại bố mẹ khi đi nơi đông người.',
        stars: 14,
        theory: [
          'Khi bật nhảy: chùng gối lấy đà, đánh tay ra trước và tiếp đất bằng nửa bàn chân trên để êm ái.',
          'Kỹ năng phòng tránh bị lạc: Luôn đi sát bố mẹ ở siêu thị/công viên; thuộc họ tên và số điện thoại của bố mẹ.',
          'Nếu lỡ bị lạc, hãy đứng yên tại chỗ hoặc nhờ chú bảo vệ, cô nhân viên mặc đồng phục giúp đỡ, KHÔNG đi theo người lạ.'
        ],
        tip: '💡 Hãy học thuộc số điện thoại của bố hoặc mẹ ngay hôm nay nhé!',
        questions: [
          { q: 'Nếu không may bị lạc bố mẹ trong siêu thị, em nên làm gì?', opts: ['Chạy ra ngoài đường lớn một mình', 'Đi theo người lạ cho kẹo', 'Tìm chú bảo vệ hoặc cô thu ngân mặc đồng phục để nhờ gọi bố mẹ', 'Trốn vào góc tối'], ans: 2, explain: 'Nhân viên mặc đồng phục hoặc bảo vệ siêu thị sẽ phát loa thông báo tìm bố mẹ giúp em an toàn.' },
          { q: 'Khi tiếp đất sau cú bật nhảy xa, ta nên tiếp đất thế nào để an toàn cho khớp gối?', opts: ['Duỗi thẳng cứng chân', 'Chùng nhẹ hai gối để giảm chấn động', 'Tiếp đất bằng một tay', 'Ngả người ra sau'], ans: 1, explain: 'Chùng nhẹ gối giúp giảm lực tác động lên chân và giữ thăng bằng.' },
          { q: 'Hoạt động nào giúp bảo vệ môi trường xanh – sạch – đẹp ở trường?', opts: ['Bỏ rác đúng nơi quy định và chăm sóc bồn hoa', 'Hái hoa bẻ cành', 'Xả vỏ bánh xuống ngăn bàn', 'Để vòi nước chảy tràn'], ans: 0, explain: 'Bỏ rác đúng chỗ và chăm sóc cây xanh giúp trường học luôn sạch đẹp.' }
        ]
      }
    ],

    3: [
      {
        id: 'kntt-g3-tin-1',
        grade: 3,
        subject: 'tinhoc',
        subjectName: 'Tin học & Công nghệ',
        source: 'SGK Tin học & Công nghệ 3 • KNTT',
        isAdvanced: false,
        title: 'Máy tính, 4 Bộ phận cơ bản, Tư thế ngồi & An toàn điện',
        desc: 'Làm quen Tin học & Công nghệ lớp 3 KNTT: Thông tin – Xử lý thông tin, Chuột – Bàn phím và sử dụng đèn học an toàn.',
        stars: 15,
        theory: [
          '4 bộ phận cơ bản của máy tính để bàn: Màn hình (hiển thị), Thân máy (xử lý thông tin), Bàn phím và Chuột (nhập thông tin).',
          'Tư thế ngồi máy tính đúng: Lưng thẳng, mắt cách màn hình 50–80 cm, không dùng máy tính quá lâu liên tục để bảo vệ mắt.',
          'Công nghệ lớp 3: Sử dụng đèn học, quạt điện đúng cách; tuyệt đối không chạm tay ướt vào ổ cắm điện.'
        ],
        tip: '💡 Thân máy (CPU) được ví như "bộ não" của chiếc máy tính!',
        questions: [
          { q: 'Bộ phận nào của máy tính giúp hiển thị hình ảnh, chữ viết ra cho chúng ta xem?', opts: ['Bàn phím', 'Con chuột', 'Màn hình', 'Loa'], ans: 2, explain: 'Màn hình là thiết bị ra giúp hiển thị thông tin hình ảnh và văn bản.' },
          { q: 'Khi gõ bàn phím bằng 10 ngón, hai phím nào ở hàng cơ sở có gai nhỏ để đặt hai ngón trỏ?', opts: ['Phím A và L', 'Phím F và J', 'Phím G và H', 'Phím Q và P'], ans: 1, explain: 'Hai phím F (tay trái) và J (tay phải) có gờ nổi nhỏ giúp định vị 10 ngón tay.' },
          { q: 'Khoảng cách hợp lý từ mắt đến màn hình máy tính là bao nhiêu?', opts: ['10 – 20 cm', '50 – 80 cm', '2 mét', 'Càng sát càng tốt'], ans: 1, explain: 'Giữ khoảng cách 50–80 cm và đủ ánh sáng giúp phòng chống cận thị.' },
          { q: 'Hành động nào sau đây AN TOÀN khi sử dụng đồ dùng điện trong nhà?', opts: ['Tay ướt rút phích cắm điện', 'Tắt công tắc đèn học khi không sử dụng', 'Cho que kim loại vào ổ điện', 'Để quạt điện sát rèm cửa đang bay'], ans: 1, explain: 'Tắt thiết bị điện khi không dùng vừa an toàn vừa tiết kiệm điện.' }
        ]
      },
      {
        id: 'kntt-g3-dd-1',
        grade: 3,
        subject: 'daoduc',
        subjectName: 'Đạo đức KNTT',
        source: 'SGK Đạo đức 3 • KNTT',
        isAdvanced: false,
        title: 'Ham học hỏi, Giữ lời hứa & Quan tâm hàng xóm láng giềng',
        desc: 'Rèn luyện thói quen đặt câu hỏi khám phá tri thức, chữ tín trong lời hứa và tình làng nghĩa xóm.',
        stars: 15,
        theory: [
          'Ham học hỏi: Chủ động đọc sách, mạnh dạn hỏi thầy cô khi chưa hiểu bài, chăm chỉ luyện tập.',
          'Giữ lời hứa: Nói đi đôi với làm; nếu vì lý do bất khả kháng không thực hiện được phải báo trước và xin lỗi chân thành.',
          'Quan tâm hàng xóm: Chào hỏi lễ phép, không gây ồn ào giờ nghỉ trưa, giữ vệ sinh ngõ xóm chung.'
        ],
        tip: '💡 "Một lần bất tín, vạn lần bất tin" — giữ lời hứa giúp em luôn được bạn bè tin yêu!',
        questions: [
          { q: 'Biểu hiện nào thể hiện đức tính GIỮ LỜI HỨA?', opts: ['Hẹn trả truyện cho bạn vào thứ Hai và mang trả đúng hẹn', 'Hứa giúp bạn nhưng mải chơi nên quên', 'Hứa cho vui rồi không làm', 'Đổ lỗi cho người khác khi đến muộn'], ans: 0, explain: 'Thực hiện đúng điều mình đã hẹn chính là giữ lời hứa.' },
          { q: 'Vào buổi trưa khi hàng xóm đang nghỉ ngơi, em nên làm gì?', opts: ['Mở nhạc thật to', 'Nói chuyện nhỏ nhẹ, không la hét gây ồn ào', 'Đá bóng vào cửa nhà hàng xóm', 'Bấm chuông trêu đùa'], ans: 1, explain: 'Tôn trọng giờ nghỉ ngơi là cách sống văn minh, thân thiện với hàng xóm.' },
          { q: 'Khi gặp một bài toán khó chưa giải được, bạn học sinh ham học hỏi sẽ làm gì?', opts: ['Bỏ luôn không làm nữa', 'Chép ngay bài của bạn', 'Suy nghĩ kỹ, xem lại ví dụ và nhờ thầy cô/bố mẹ gợi ý cách làm', 'Xé trang vở đó đi'], ans: 2, explain: 'Tự suy nghĩ và nhờ hướng dẫn cách giải giúp em thực sự hiểu bài.' }
        ]
      },
      {
        id: 'kntt-g3-nt-1',
        grade: 3,
        subject: 'nghethuat',
        subjectName: 'Âm nhạc & Mỹ thuật',
        source: 'SGK Âm nhạc & Mỹ thuật 3 • KNTT',
        isAdvanced: false,
        title: 'Nhạc cụ dân tộc Việt Nam & Tranh phong cảnh quê hương',
        desc: 'Khám phá đàn bầu, đàn tranh, sáo trúc và bố cục chính – phụ khi vẽ tranh phong cảnh.',
        stars: 15,
        theory: [
          'Một số nhạc cụ dân tộc nổi tiếng của Việt Nam: Đàn bầu (1 dây độc đáo), Đàn tranh (nhiều dây), Sáo trúc, Trống cơm.',
          'Bố cục bức tranh đẹp: Hình ảnh chính vẽ to, rõ ở vị trí trung tâm; hình ảnh phụ vẽ nhỏ hơn để làm nền sinh động.',
          'Kết hợp hài hòa hình ảnh gần (vẽ to, rõ) và hình ảnh xa (vẽ nhỏ, mờ hơn).'
        ],
        tip: '💡 Đàn bầu chỉ có DUY NHẤT 1 dây nhưng lại tạo ra được âm thanh vô cùng ngọt ngào, sâu lắng!',
        questions: [
          { q: 'Nhạc cụ dân tộc nào của Việt Nam nổi tiếng vì chỉ có DUY NHẤT 1 dây?', opts: ['Đàn tranh', 'Đàn bầu', 'Đàn ghi-ta', 'Đàn nhị'], ans: 1, explain: 'Đàn bầu (độc huyền cầm) chỉ có 1 dây duy nhất.' },
          { q: 'Trong một bức tranh phong cảnh, vật ở GẦN mắt người nhìn thường được vẽ thế nào so với vật ở XA?', opts: ['Vẽ to và rõ chi tiết hơn', 'Vẽ nhỏ hơn nhiều', 'Không vẽ vật ở gần', 'Vẽ mờ nhạt hơn'], ans: 0, explain: 'Theo luật xa gần: vật ở gần trông to và rõ, vật ở xa trông nhỏ hơn.' },
          { q: 'Bộ gõ nào thường dùng trong lễ hội truyền thống Việt Nam?', opts: ['Trống hội / Trống cơm', 'Đàn piano', 'Kèn trumpet', 'Đàn violin'], ans: 0, explain: 'Trống hội, trống cơm là nhạc cụ gõ truyền thống quen thuộc của Việt Nam.' }
        ]
      }
    ],

    4: [
      {
        id: 'kntt-g4-tin-1',
        grade: 4,
        subject: 'tinhoc',
        subjectName: 'Tin học & Công nghệ',
        source: 'SGK Tin học & Công nghệ 4 • KNTT',
        isAdvanced: false,
        title: 'Phần cứng – Phần mềm, Tìm kiếm Internet, Word/PowerPoint & Lập trình Scratch',
        desc: 'Kiến thức cốt lõi Tin học 4 KNTT (phần mềm soạn thảo, trình chiếu, lập trình kéo thả Scratch) & trồng cây cảnh Công nghệ 4.',
        stars: 16,
        theory: [
          'Phần cứng là các thiết bị nhìn thấy, cầm nắm được (màn hình, chuột, bàn phím, USB). Phần mềm là các chương trình chạy trên máy tính (Word, PowerPoint, Scratch, trình duyệt web).',
          'Khi gõ tiếng Việt kiểu Telex: aa → â, aw → ă, ee → ê, oo → ô, ow → ơ, uw → ư, dd → đ; dấu: s (sắc), f (huyền), r (hỏi), x (ngã), j (nặng).',
          'Scratch là ngôn ngữ lập trình trực quan bằng cách ghép các khối lệnh đầy màu sắc để tạo hoạt hình và trò chơi.'
        ],
        tip: '💡 Mẹo gõ dấu Telex siêu dễ nhớ: "Sắc (s) – Huyền (f) – Hỏi (r) – Ngã (x) – Nặng (j)"!',
        questions: [
          { q: 'Thứ nào sau đây là PHẦN MỀM máy tính?', opts: ['Con chuột máy tính', 'Chương trình soạn thảo Microsoft Word', 'Bàn phím', 'Màn hình'], ans: 1, explain: 'Word là phần mềm (chương trình); chuột, bàn phím, màn hình là phần cứng.' },
          { q: 'Theo kiểu gõ Telex, để gõ chữ "tiếng" em bấm dãy phím nào?', opts: ['tieengs', 'tiengf', 'tieengf', 'tiengs'], ans: 0, explain: 'ee → ê, s → dấu sắc ⇒ tieengs = tiếng.' },
          { q: 'Phần mềm nào giúp học sinh lớp 4 tạo câu chuyện hoạt hình và trò chơi bằng cách kéo thả khối lệnh?', opts: ['Scratch', 'Paint', 'Calculator', 'Notepad'], ans: 0, explain: 'Scratch là môi trường lập trình kéo thả cực kỳ thân thiện cho học sinh tiểu học.' },
          { q: 'Trong Công nghệ 4, lợi ích của việc trồng hoa và cây cảnh trong nhà là gì?', opts: ['Làm sạch không khí, trang trí không gian sống thêm đẹp', 'Gây ô nhiễm môi trường', 'Tốn điện năng', 'Làm nóng căn phòng'], ans: 0, explain: 'Cây xanh giúp thanh lọc không khí và mang lại cảm giác thư thái.' }
        ]
      },
      {
        id: 'kntt-g4-dd-1',
        grade: 4,
        subject: 'daoduc',
        subjectName: 'Đạo đức KNTT',
        source: 'SGK Đạo đức 4 • KNTT',
        isAdvanced: false,
        title: 'Biết ơn người lao động, Cảm thông & Tôn trọng tài sản của người khác',
        desc: 'Rèn luyện lòng biết ơn mọi nghề nghiệp trong xã hội, tôn trọng quyền riêng tư và quý trọng đồng tiền.',
        stars: 16,
        theory: [
          'Mọi nghề nghiệp chân chính (cô lao công, bác nông dân, chú công nhân, bác sĩ, giáo viên...) đều đáng quý và cần được tôn trọng.',
          'Tôn trọng tài sản của người khác: Muốn mượn đồ phải xin phép, giữ gìn cẩn thận và trả lại đúng hẹn; nhặt được của rơi trả lại người mất.',
          'Tiêu dùng tiết kiệm: Phân biệt rõ thứ "cần thiết" và thứ chỉ "thích nhất thời", biết nuôi heo đất tiết kiệm.'
        ],
        tip: '💡 Tôn trọng tài sản của người khác cũng chính là thể hiện lòng tự trọng của bản thân!',
        questions: [
          { q: 'Khi nhặt được một chiếc ví bị rơi trên sân trường, em nên làm gì?', opts: ['Giữ lại để mua đồ chơi', 'Nộp ngay cho thầy cô giáo hoặc phòng bảo vệ để tìm người đánh rơi', 'Vứt vào thùng rác', 'Chia cho bạn thân'], ans: 1, explain: '"Nhặt được của rơi, trả người đánh mất" là hành động trung thực, đáng biểu dương.' },
          { q: 'Khi muốn xem quyển nhật ký đặt trên bàn của bạn, em nên làm gì?', opts: ['Mở ra đọc lén', 'Tuyệt đối không tự ý đọc khi chưa được bạn đồng ý', 'Chụp ảnh lại', 'Đọc to cho cả lớp nghe'], ans: 1, explain: 'Tôn trọng đồ dùng và quyền riêng tư của người khác.' },
          { q: 'Câu tục ngữ nào thể hiện lòng biết ơn người lao động làm ra hạt gạo?', opts: ['Ai ơi bưng bát cơm đầy / Dẻo thơm một hạt, đắng cay muôn phần', 'Đi một ngày đàng, học một sàng khôn', 'Thất bại là mẹ thành công', 'Gần mực thì đen'], ans: 0, explain: 'Nhắc nhở chúng ta trân trọng công sức vất vả của người nông dân.' }
        ]
      },
      {
        id: 'kntt-g4-nt-1',
        grade: 4,
        subject: 'nghethuat',
        subjectName: 'Âm nhạc & Mỹ thuật',
        source: 'SGK Âm nhạc & Mỹ thuật 4 • KNTT',
        isAdvanced: false,
        title: 'Nhịp 2/4 – Nhịp 3/4, Hát đúng giai điệu & Thiết kế thiệp chúc mừng',
        desc: 'Phân biệt tính chất nhịp 2/4 (vui tươi, hành khúc) với nhịp 3/4 (nhịp nhàng, uyển chuyển) và bố cục mỹ thuật ứng dụng.',
        stars: 16,
        theory: [
          'Nhịp 2/4 có 2 phách trong mỗi ô nhịp (phách 1 mạnh, phách 2 nhẹ) — thường dùng cho bài hát hành khúc, vui khỏe.',
          'Nhịp 3/4 có 3 phách trong mỗi ô nhịp (phách 1 mạnh, phách 2 và 3 nhẹ) — mang tính chất nhịp nhàng, êm ái như điệu van-xơ.',
          'Mỹ thuật ứng dụng: Thiết kế thiệp chúc mừng (20/11, 8/3, Tết) cần bố cục cân đối giữa hình trang trí và chữ chúc mừng.'
        ],
        tip: '💡 Nhịp 2/4 đếm "Một (mạnh) – Hai (nhẹ)"; Nhịp 3/4 đếm "Một (mạnh) – Hai – Ba"!',
        questions: [
          { q: 'Trong nhịp 2/4, mỗi ô nhịp có bao nhiêu phách?', opts: ['1 phách', '2 phách', '3 phách', '4 phách'], ans: 1, explain: 'Số ở trên (2) chỉ số phách trong mỗi ô nhịp → 2 phách.' },
          { q: 'Loại nhịp nào thường mang tính chất nhịp nhàng, uyển chuyển gồm 1 phách mạnh và 2 phách nhẹ?', opts: ['Nhịp 2/4', 'Nhịp 3/4', 'Nhịp 1/4', 'Không có nhịp nào'], ans: 1, explain: 'Nhịp 3/4 có 3 phách (Mạnh – Nhẹ – Nhẹ), rất nhịp nhàng.' },
          { q: 'Khi làm thiệp chúc mừng ngày Nhà giáo Việt Nam 20/11, yếu tố nào giúp tấm thiệp đẹp và ý nghĩa nhất?', opts: ['Bố cục cân đối, màu sắc hài hòa và lời chúc chân thành tự viết', 'Dán thật nhiều giấy lộn xộn', 'Chỉ để giấy trắng', 'Viết chữ thật nhỏ không đọc được'], ans: 0, explain: 'Sự chỉn chu về bố cục, màu sắc và tình cảm chân thành tạo nên tấm thiệp tuyệt vời.' }
        ]
      }
    ],

    5: [
      {
        id: 'kntt-g5-tin-1',
        grade: 5,
        subject: 'tinhoc',
        subjectName: 'Tin học & Công nghệ',
        source: 'SGK Tin học & Công nghệ 5 • KNTT',
        isAdvanced: false,
        title: 'An toàn Internet, Bản quyền, Cấu trúc Rẽ nhánh/Lặp trong Scratch & Năng lượng điện',
        desc: 'Kiến thức Tin học & Công nghệ 5 KNTT: Bảo vệ thông tin cá nhân trên mạng, câu lệnh điều kiện Nếu–Thì, lắp mô hình xe điện/điện mặt trời.',
        stars: 18,
        theory: [
          'An toàn trên Internet: Không chia sẻ mật khẩu, địa chỉ nhà, số điện thoại cho người lạ; không bấm vào đường link lạ.',
          'Tôn trọng bản quyền: Ghi rõ nguồn khi sử dụng hình ảnh, bài viết của tác giả khác; không sao chép trái phép.',
          'Lập trình Scratch lớp 5: Sử dụng cấu trúc Tuần tự, Rẽ nhánh (Nếu... thì... / Nếu không thì...) và Vòng lặp (Lặp lại n lần / Liên tục) cùng Biến (Variables) để tính điểm trò chơi!',
          'Công nghệ lớp 5: Biết vai trò của sản phẩm công nghệ, cách sử dụng tủ lạnh, điện thoại an toàn và mô hình máy phát điện gió / xe điện chạy pin.'
        ],
        tip: '💡 Trong lập trình Scratch, muốn đếm điểm số trong trò chơi, ta luôn tạo một BIẾN (Variable) tên là "Điểm"!',
        questions: [
          { q: 'Thông tin nào sau đây KHÔNG NÊN công khai cho người lạ trên mạng Internet?', opts: ['Sở thích đọc sách', 'Mật khẩu tài khoản, địa chỉ nhà riêng và số điện thoại', 'Tên bộ phim hoạt hình yêu thích', 'Môn học yêu thích'], ans: 1, explain: 'Mật khẩu và thông tin cá nhân nhạy cảm phải luôn được giữ bí mật để đảm bảo an toàn.' },
          { q: 'Trong lập trình Scratch, khối lệnh "Nếu <điều kiện> thì ... nếu không thì ..." thuộc cấu trúc nào?', opts: ['Cấu trúc tuần tự', 'Cấu trúc rẽ nhánh (điều kiện)', 'Cấu trúc lặp vô hạn', 'Cấu trúc âm thanh'], ans: 1, explain: 'Khối "Nếu... thì... nếu không thì..." dùng để rẽ nhánh chương trình theo điều kiện đúng/sai.' },
          { q: 'Để lưu trữ điểm số tăng dần khi nhân vật ăn táo trong Scratch, em cần dùng gì?', opts: ['Biến (Variable)', 'Phông nền (Backdrop)', 'Âm thanh (Sound)', 'Bút vẽ'], ans: 0, explain: 'Biến dùng để lưu và thay đổi giá trị như điểm số, thời gian, mạng sống.' },
          { q: 'Trong Công nghệ 5, thiết bị nào chuyển hóa năng lượng ánh sáng Mặt Trời thành điện năng?', opts: ['Tấm pin mặt trời', 'Cái quạt giấy', 'Bóng đèn sợi đốt', 'Bàn là'], ans: 0, explain: 'Tấm pin năng lượng mặt trời hấp thụ ánh sáng Mặt Trời và tạo ra dòng điện sạch.' }
        ]
      },
      {
        id: 'kntt-g5-dd-1',
        grade: 5,
        subject: 'daoduc',
        subjectName: 'Đạo đức KNTT',
        source: 'SGK Đạo đức 5 • KNTT',
        isAdvanced: false,
        title: 'Tôn trọng sự khác biệt, Vượt khó, Bảo vệ cái đúng & Phòng tránh xâm hại',
        desc: 'Hành trang đạo đức – kỹ năng sống vững vàng cho học sinh lớp 5 trước khi bước vào cấp THCS.',
        stars: 18,
        theory: [
          'Tôn trọng sự khác biệt: Không kỳ thị hay chế giễu bạn vì ngoại hình, giọng nói, hoàn cảnh hay sở thích khác mình.',
          'Vượt khó trong học tập: Đặt mục tiêu rõ ràng, kiên trì rèn luyện khi gặp thất bại.',
          'Bảo vệ cái đúng, cái tốt: Dũng cảm lên tiếng bảo vệ bạn bị bắt nạt, báo cho thầy cô/người lớn khi thấy hành vi sai trái.',
          'Phòng tránh xâm hại: Ghi nhớ quy tắc 5 ngón tay và biết nói "KHÔNG" dứt khoát, chạy tới nơi an toàn, kể ngay cho người tin cậy.'
        ],
        tip: '💡 Mỗi người đều có điểm mạnh riêng — tôn trọng sự khác biệt làm thế giới thêm phong phú!',
        questions: [
          { q: 'Hành động nào thể hiện sự TÔN TRỌNG SỰ KHÁC BIỆT?', opts: ['Chế giễu bạn nói giọng địa phương khác', 'Lắng nghe ý kiến khác của bạn và cùng trao đổi lịch sự', 'Tẩy chay bạn có sở thích khác nhóm mình', 'Đặt biệt danh xấu cho bạn'], ans: 1, explain: 'Lắng nghe và tôn trọng sự đa dạng là biểu hiện của học sinh văn minh.' },
          { q: 'Khi chứng kiến một bạn nhỏ hơn đang bị bắt nạt ở sân trường, em nên làm gì?', opts: ['Đứng quay video cười đùa', 'Bỏ đi coi như không thấy', 'Can ngăn an toàn hoặc báo ngay cho thầy cô giáo gần nhất', 'Tham gia bắt nạt cùng'], ans: 2, explain: 'Báo ngay cho thầy cô giúp bảo vệ bạn an toàn và ngăn chặn hành vi sai trái.' },
          { q: 'Nếu có người lạ cố tình chạm vào vùng nhạy cảm trên cơ thể, em cần phản ứng thế nào?', opts: ['Im lặng vì sợ hãi', 'Hét to "KHÔNG!", chạy ngay đến nơi đông người và kể ngay cho bố mẹ/thầy cô', 'Giữ bí mật không nói với ai', 'Đi theo họ'], ans: 1, explain: 'Quy tắc an toàn: Phản đối dứt khoát – Chạy tới nơi an toàn – Báo ngay cho người lớn đáng tin cậy.' }
        ]
      },
      {
        id: 'kntt-g5-gdtc-1',
        grade: 5,
        subject: 'gdtc',
        subjectName: 'GDTC & Trải nghiệm',
        source: 'SGK GDTC, Âm nhạc, Mỹ thuật & HĐTN 5 • KNTT',
        isAdvanced: false,
        title: 'Sơ cứu chấn thương nhẹ, Thể thao đồng đội & Sẵn sàng vào Lớp 6',
        desc: 'Kỹ năng chơi thể thao an toàn (bóng đá, bóng rổ, cầu lông), lập kế hoạch học tập và thích nghi môi trường THCS.',
        stars: 18,
        theory: [
          'Chơi thể thao đồng đội rèn luyện sức bền, tinh thần kỷ luật, tôn trọng luật chơi và phối hợp ăn ý cùng đồng đội.',
          'Chế độ dinh dưỡng tuổi dậy thì sớm: Ăn đủ 4 nhóm chất (bột đường, đạm, béo, vitamin & khoáng chất), uống đủ nước, ngủ đủ 8–9 tiếng/đêm.',
          'Chuẩn bị vào lớp 6: Tập thói quen tự ghi chép bài, tự lập kế hoạch ôn thi và chủ động kết bạn ở ngôi trường mới.'
        ],
        tip: '💡 Ngủ đủ giấc giúp bộ não ghi nhớ kiến thức đã học ban ngày tốt gấp đôi!',
        questions: [
          { q: 'Bữa ăn cân bằng dinh dưỡng cho học sinh tiểu học cần đủ 4 nhóm chất nào?', opts: ['Chỉ cần ăn thật nhiều đồ ngọt và nước có ga', 'Chất bột đường, chất đạm, chất béo, vitamin & khoáng chất', 'Chỉ ăn thịt, không ăn rau', 'Chỉ ăn mì gói'], ans: 1, explain: 'Ăn đa dạng đủ 4 nhóm chất giúp cơ thể phát triển toàn diện cả thể chất và trí tuệ.' },
          { q: 'Trong thi đấu thể thao ở trường, tinh thần "Fair-play" (chơi đẹp) thể hiện ở điều gì?', opts: ['Cố tình phạm lỗi để thắng', 'Tuân thủ luật chơi, tôn trọng trọng tài và chúc mừng đội thắng', 'Cãi nhau khi thua cuộc', 'Chỉ chơi một mình không chuyền bóng'], ans: 1, explain: 'Chơi đẹp, trung thực và đoàn kết là giá trị cốt lõi của thể thao.' },
          { q: 'Thời lượng ngủ hợp lý mỗi đêm cho học sinh lớp 5 để trí não minh mẫn là:', opts: ['4 – 5 tiếng', '8 – 9 tiếng', '14 tiếng', '3 tiếng'], ans: 1, explain: 'Trẻ em độ tuổi tiểu học cần ngủ khoảng 8–10 tiếng mỗi đêm.' }
        ]
      }
    ]
  };

  [1, 2, 3, 4, 5].forEach(g => {
    window.CURRICULUM_DATA[g].lessons.push(...allSubjectsByGrade[g]);
  });
})();

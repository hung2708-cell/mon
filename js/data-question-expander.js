// =========================================================
// NGÂN HÀNG CÂU HỎI MỞ RỘNG & BỘ MỞ RỘNG 10 CÂU HỎI / BÀI HỌC
// Đảm bảo MỌI bài học (SGK & Nâng cao) đều có ít nhất 10 câu hỏi phong phú,
// tự động trộn & sinh thêm câu mới mỗi lần bé ôn tập!
// =========================================================

window.QuestionExpander = (function () {
  // Ngân hàng câu hỏi bổ sung theo từng môn học (cho các lớp 1–5)
  const EXTRA_BANKS = {
    tienganh: {
      1: [
        { q: 'Từ "Green" có nghĩa là màu gì?', opts: ['Màu đỏ', 'Màu xanh lá cây', 'Màu đen', 'Màu trắng'], ans: 1, explain: 'Green = Màu xanh lá cây 🌿.' },
        { q: 'Con chó trong Tiếng Anh gọi là gì?', opts: ['Cat', 'Dog', 'Bird', 'Fish'], ans: 1, explain: 'Dog = Con chó 🐶.' },
        { q: 'Từ "Apple" có nghĩa là quả gì?', opts: ['Quả chuối', 'Quả cam', 'Quả táo', 'Quả nho'], ans: 2, explain: 'Apple = Quả táo 🍎.' },
        { q: 'Số 5 trong Tiếng Anh là gì?', opts: ['Three', 'Four', 'Five', 'Six'], ans: 2, explain: 'Five = Số 5.' },
        { q: 'Từ "Book" có nghĩa là gì?', opts: ['Cái bút', 'Quyển sách', 'Cái bàn', 'Cái ghế'], ans: 1, explain: 'Book = Quyển sách 📘.' },
        { q: 'Khi gặp bạn buổi sáng, em chào thế nào?', opts: ['Good night!', 'Good morning!', 'Goodbye!', 'Thank you!'], ans: 1, explain: 'Good morning = Chào buổi sáng!' },
        { q: 'Từ "Sun" có nghĩa là gì?', opts: ['Mặt Trăng', 'Ngôi sao', 'Mặt Trời', 'Đám mây'], ans: 2, explain: 'Sun = Mặt Trời ☀️.' },
        { q: 'Từ "Pink" là màu gì?', opts: ['Màu hồng', 'Màu nâu', 'Màu vàng', 'Màu xanh dương'], ans: 0, explain: 'Pink = Màu hồng 🌸.' }
      ],
      2: [
        { q: 'Số 12 trong Tiếng Anh viết là gì?', opts: ['Ten', 'Eleven', 'Twelve', 'Twenty'], ans: 2, explain: 'Twelve = 12.' },
        { q: 'Từ "Mother" có nghĩa là ai?', opts: ['Bố', 'Mẹ', 'Ông', 'Bà'], ans: 1, explain: 'Mother = Mẹ.' },
        { q: 'Từ "Rainy" chỉ thời tiết thế nào?', opts: ['Trời nắng', 'Trời mưa', 'Trời nhiều mây', 'Trời nóng'], ans: 1, explain: 'Rainy = Có mưa 🌧️.' },
        { q: '"Milk" là đồ uống nào?', opts: ['Nước lọc', 'Sữa', 'Nước cam', 'Trà'], ans: 1, explain: 'Milk = Sữa 🥛.' },
        { q: 'Từ "Grandfather" có nghĩa là ai?', opts: ['Ông', 'Bà', 'Anh trai', 'Chị gái'], ans: 0, explain: 'Grandfather = Ông.' },
        { q: 'Số 20 trong Tiếng Anh là:', opts: ['Twelve', 'Twenty', 'Two', 'Ten'], ans: 1, explain: 'Twenty = 20.' },
        { q: '"I like bananas." nghĩa là gì?', opts: ['Tôi thích ăn táo', 'Tôi thích ăn chuối', 'Tôi thích uống sữa', 'Tôi có một con mèo'], ans: 1, explain: 'bananas = những quả chuối 🍌.' },
        { q: 'Từ "Windy" nghĩa là gì?', opts: ['Có gió', 'Có tuyết', 'Có nắng', 'Có sấm'], ans: 0, explain: 'Windy = Có gió 💨.' }
      ],
      3: [
        { q: 'Từ "Ruler" là đồ dùng học tập nào?', opts: ['Cục tẩy', 'Thước kẻ', 'Bút chì', 'Quyển vở'], ans: 1, explain: 'Ruler = Thước kẻ 📏.' },
        { q: '"Living room" là phòng nào trong nhà?', opts: ['Phòng ngủ', 'Phòng khách', 'Nhà bếp', 'Phòng tắm'], ans: 1, explain: 'Living room = Phòng khách.' },
        { q: 'Chọn đáp án đúng: "I like ___ pictures."', opts: ['draw', 'drawing', 'draws', 'drew'], ans: 1, explain: 'Sau "like" dùng V-ing → drawing.' },
        { q: '"Farmer" là nghề nghiệp nào?', opts: ['Bác sĩ', 'Giáo viên', 'Nông dân', 'Tài xế'], ans: 2, explain: 'Farmer = Bác nông dân.' },
        { q: 'Điền từ đúng: "There ___ a lamp on the table."', opts: ['is', 'are', 'am', 'do'], ans: 0, explain: '"a lamp" là số ít nên dùng "There is".' },
        { q: 'Từ "Bedroom" nghĩa là gì?', opts: ['Phòng ngủ', 'Nhà bếp', 'Sân vườn', 'Phòng học'], ans: 0, explain: 'Bedroom = Phòng ngủ.' },
        { q: 'Câu hỏi "Where is the cat?" hỏi về điều gì?', opts: ['Con mèo màu gì?', 'Con mèo ở đâu?', 'Con mèo mấy tuổi?', 'Bạn có thích mèo không?'], ans: 1, explain: 'Where = Ở đâu.' },
        { q: 'Từ "Swimming" là hoạt động nào?', opts: ['Chạy bộ', 'Bơi lội', 'Nấu ăn', 'Hát'], ans: 1, explain: 'Swimming = Bơi lội 🏊.' }
      ],
      4: [
        { q: 'Điền từ đúng: "We ___ studying English now."', opts: ['am', 'is', 'are', 'does'], ans: 2, explain: 'Chủ ngữ "We" đi với "are" + V-ing.' },
        { q: '"What time is it?" dùng để hỏi gì?', opts: ['Hôm nay thứ mấy?', 'Bây giờ là mấy giờ?', 'Bạn bao nhiêu tuổi?', 'Bạn sống ở đâu?'], ans: 1, explain: 'What time is it? = Bây giờ là mấy giờ?.' },
        { q: 'Từ "Breakfast" là bữa ăn nào trong ngày?', opts: ['Bữa sáng', 'Bữa trưa', 'Bữa tối', 'Bữa phụ'], ans: 0, explain: 'Breakfast = Bữa sáng; Lunch = Bữa trưa; Dinner = Bữa tối.' },
        { q: 'Điền từ đúng: "He ___ up at 6 o\'clock every day."', opts: ['get', 'gets', 'getting', 'got'], ans: 1, explain: 'Thì Hiện tại đơn với chủ ngữ "He" thêm "s" → gets.' },
        { q: 'Tháng 1 trong Tiếng Anh là:', opts: ['January', 'February', 'March', 'April'], ans: 0, explain: 'January = Tháng Một.' },
        { q: 'Từ "Library" là nơi nào ở trường học?', opts: ['Sân bóng', 'Thư viện', 'Phòng y tế', 'Nhà ăn'], ans: 1, explain: 'Library = Thư viện 📚.' },
        { q: '"She can play the piano." nghĩa là gì?', opts: ['Cô ấy biết chơi đàn piano', 'Cô ấy thích đá bóng', 'Cô ấy đang ngủ', 'Cô ấy đi học'], ans: 0, explain: 'can = có thể / biết làm gì.' },
        { q: 'Thứ Bảy trong Tiếng Anh là:', opts: ['Friday', 'Saturday', 'Sunday', 'Monday'], ans: 1, explain: 'Saturday = Thứ Bảy.' }
      ],
      5: [
        { q: 'Quá khứ đơn của động từ "eat" (ăn) là gì?', opts: ['eated', 'ate', 'eating', 'eats'], ans: 1, explain: 'eat là động từ bất quy tắc → ate.' },
        { q: 'Quá khứ đơn của động từ "see" (nhìn thấy) là:', opts: ['seed', 'saw', 'seen', 'seeing'], ans: 1, explain: 'see → saw.' },
        { q: 'Điền từ đúng: "They ___ going to visit Phu Quoc next week."', opts: ['am', 'is', 'are', 'was'], ans: 2, explain: 'They + are going to + V.' },
        { q: 'Từ "Mountain" có nghĩa là gì?', opts: ['Bãi biển', 'Ngọn núi', 'Hòn đảo', 'Dòng sông'], ans: 1, explain: 'Mountain = Ngọn núi ⛰️.' },
        { q: '"I had a toothache yesterday." nghĩa là gì?', opts: ['Hôm qua tôi bị đau răng', 'Hôm qua tôi bị đau đầu', 'Hôm qua tôi đi bơi', 'Hôm qua tôi ăn kem'], ans: 0, explain: 'toothache = đau răng.' },
        { q: 'Điền từ đúng: "How ___ do you read books?" – "Every day."', opts: ['many', 'much', 'often', 'old'], ans: 2, explain: 'How often = Bao lâu một lần (hỏi tần suất).' },
        { q: 'Từ "Autumn" (hoặc Fall) là mùa nào trong năm?', opts: ['Mùa Xuân', 'Mùa Hạ', 'Mùa Thu', 'Mùa Đông'], ans: 2, explain: 'Autumn = Mùa Thu 🍂.' },
        { q: 'Điền từ đúng: "Don\'t play with the knife! You may ___ yourself."', opts: ['cut', 'cuts', 'cutting', 'to cut'], ans: 0, explain: 'Sau "may" dùng động từ nguyên mẫu → cut.' }
      ]
    },

    khoahoc: {
      1: [
        { q: 'Cơ quan nào giúp em nghe được tiếng cô giáo giảng bài?', opts: ['Mắt', 'Tai', 'Mũi', 'Tay'], ans: 1, explain: 'Tai là cơ quan thính giác giúp ta nghe âm thanh.' },
        { q: 'Bộ phận nào giúp em nếm được vị ngọt của quả cam?', opts: ['Lưỡi', 'Tai', 'Mũi', 'Mắt'], ans: 0, explain: 'Lưỡi là cơ quan vị giác giúp nếm ngọt, chua, mặn, đắng.' },
        { q: 'Ban ngày bầu trời có gì chiếu sáng và sưởi ấm cho Trái Đất?', opts: ['Mặt Trăng', 'Mặt Trời', 'Ngọn đèn', 'Ngôi sao băng'], ans: 1, explain: 'Mặt Trời chiếu sáng và tỏa nhiệt vào ban ngày ☀️.' },
        { q: 'Loài vật nào sau đây đẻ trứng?', opts: ['Con gà', 'Con mèo', 'Con chó', 'Con bò'], ans: 0, explain: 'Gà, vịt, chim, cá đều đẻ trứng.' },
        { q: 'Khi trời mưa to có sấm sét, em nên ở đâu?', opts: ['Đứng dưới gốc cây to ngoài trời', 'Ở trong nhà an toàn', 'Tắm mưa ngoài sân', 'Chơi thả diều'], ans: 1, explain: 'Ở trong nhà giúp tránh sét đánh và không bị cảm lạnh.' },
        { q: 'Cây xanh cần những gì để sống và lớn lên?', opts: ['Nước, ánh sáng, không khí và đất', 'Chỉ cần bóng tối', 'Chỉ cần đá sỏi', 'Không cần nước'], ans: 0, explain: 'Cây cần nước, ánh sáng mặt trời, không khí và chất dinh dưỡng từ đất.' },
        { q: 'Thức ăn nào tốt cho sức khỏe của bé?', opts: ['Rau xanh, hoa quả tươi, cá, thịt, sữa', 'Chỉ ăn kẹo ngọt cả ngày', 'Uống nhiều nước có ga thay nước lọc', 'Ăn đồ ăn bị ôi thiu'], ans: 0, explain: 'Ăn đủ chất với rau xanh và hoa quả giúp bé khỏe mạnh.' }
      ],
      2: [
        { q: 'Con vật nào sống dưới nước và thở bằng mang?', opts: ['Con cá chép', 'Con thỏ', 'Con gà', 'Con voi'], ans: 0, explain: 'Cá sống dưới nước và hô hấp bằng mang.' },
        { q: 'Mùa nào trong năm có cây cối đâm chồi nảy lộc và có Tết Nguyên Đán?', opts: ['Mùa Xuân', 'Mùa Hạ', 'Mùa Thu', 'Mùa Đông'], ans: 0, explain: 'Mùa Xuân ấm áp, hoa đào hoa mai nở rộ.' },
        { q: 'Cơ quan nào trong cơ thể giúp chúng ta hít thở không khí?', opts: ['Phổi', 'Dạ dày', 'Xương tay', 'Răng'], ans: 0, explain: 'Phổi là cơ quan chính của hệ hô hấp.' },
        { q: 'Hành động nào giúp tiết kiệm nước sạch?', opts: ['Khóa vòi nước ngay sau khi rửa tay xong', 'Mở vòi nước chảy tràn khi đánh răng', 'Đổ nước sạch đi chơi', 'Không sửa vòi nước bị rò rỉ'], ans: 0, explain: 'Khóa vòi nước khi không dùng giúp bảo vệ nguồn nước quý giá.' },
        { q: 'Con vật nào có ích giúp bắt chuột bảo vệ mùa màng và nhà cửa?', opts: ['Con mèo', 'Con muỗi', 'Con gián', 'Con ruồi'], ans: 0, explain: 'Mèo bắt chuột rất giỏi.' },
        { q: 'Khi đi trên đường bộ, người đi bộ phải đi ở phần đường nào?', opts: ['Đi trên vỉa hè (hoặc sát mép đường bên phải)', 'Đi giữa lòng đường', 'Chạy ngang qua đường bất ngờ', 'Đi sang làn ô tô'], ans: 0, explain: 'Đi trên vỉa hè và sang đường đúng vạch kẻ trắng để đảm bảo an toàn.' },
        { q: 'Quả của cây lúa dùng để xay xát thành lương thực gì?', opts: ['Hạt gạo', 'Hạt ngô', 'Hạt đậu', 'Hạt tiêu'], ans: 0, explain: 'Lúa xay xát cho ra hạt gạo trắng nấu cơm hàng ngày.' }
      ],
      3: [
        { q: 'Một năm thường có bao nhiêu ngày?', opts: ['300 ngày', '365 ngày', '400 ngày', '350 ngày'], ans: 1, explain: 'Trái Đất quay 1 vòng quanh Mặt Trời mất khoảng 365 ngày (năm nhuận có 366 ngày).' },
        { q: 'Hành tinh nào có sự sống phong phú với con người, động vật và thực vật?', opts: ['Sao Thủy', 'Trái Đất', 'Sao Hỏa', 'Sao Kim'], ans: 1, explain: 'Trái Đất là ngôi nhà chung duy nhất được biết có sự sống.' },
        { q: 'Mặt Trời mọc ở hướng nào và lặn ở hướng nào?', opts: ['Mọc hướng Đông, lặn hướng Tây', 'Mọc hướng Tây, lặn hướng Đông', 'Mọc hướng Bắc, lặn hướng Nam', 'Không cố định'], ans: 0, explain: 'Mặt Trời luôn mọc ở hướng Đông và lặn ở hướng Tây.' },
        { q: 'Cơ quan nào điều khiển mọi suy nghĩ và hoạt động của cơ thể người?', opts: ['Não bộ (Hệ thần kinh)', 'Dạ dày', 'Cơ bắp tay', 'Da'], ans: 0, explain: 'Não là trung tâm điều khiển toàn bộ cơ thể.' },
        { q: 'Rễ cọc thường có ở loại cây nào sau đây?', opts: ['Cây cải, cây nhãn, cây bưởi', 'Cây lúa, cây hành', 'Cây tỏi', 'Cây ngô'], ans: 0, explain: 'Cây cải, nhãn, bưởi có 1 rễ chính to và các rễ con (rễ cọc).' },
        { q: 'Côn trùng (như kiến, ong, bướm) thường có bao nhiêu chân?', opts: ['4 chân', '6 chân', '8 chân', '2 chân'], ans: 1, explain: 'Mọi loài côn trùng đều có 6 chân.' },
        { q: 'Để phòng tránh bệnh béo phì và tăng sức đề kháng, học sinh nên làm gì?', opts: ['Ăn uống cân đối và chăm chỉ tập thể dục', 'Ngồi yên một chỗ cả ngày', 'Ăn thật nhiều đồ chiên rán ban đêm', 'Bỏ bữa sáng thường xuyên'], ans: 0, explain: 'Vận động đều đặn và ăn uống khoa học giúp cơ thể khỏe mạnh.' }
      ],
      4: [
        { q: 'Không khí xung quanh chúng ta có tính chất nào sau đây?', opts: ['Trong suốt, không màu, không mùi, không vị', 'Có màu xanh đậm', 'Có mùi thơm ngọt', 'Có hình dạng cố định'], ans: 0, explain: 'Không khí sạch trong suốt, không màu, không mùi, không vị và không có hình dạng nhất định.' },
        { q: 'Âm thanh được tạo ra khi các vật làm sao?', opts: ['Khi các vật đứng yên hoàn toàn', 'Khi các vật rung động', 'Khi trời tối', 'Khi vật bị ướt'], ans: 1, explain: 'Mọi nguồn âm (dây đàn, mặt trống, dây thanh quản) đều rung động khi phát ra âm thanh.' },
        { q: 'Vật nào sau đây tự phát sáng?', opts: ['Mặt Trời và con đom đóm', 'Mặt Trăng', 'Quyển sách', 'Tấm gương'], ans: 0, explain: 'Mặt Trời tự phát sáng; Mặt Trăng và gương chỉ phản chiếu ánh sáng.' },
        { q: 'Văn Miếu – Quốc Tử Giám ở Hà Nội được xây dựng từ triều đại nào?', opts: ['Triều Lý', 'Triều Nguyễn', 'Triều Đinh', 'Triều Tiền Lê'], ans: 0, explain: 'Văn Miếu (1070) và Quốc Tử Giám (1076) – trường đại học đầu tiên của nước ta – xây dựng thời nhà Lý.' },
        { q: 'Vùng đồng bằng lớn nhất nước ta là đồng bằng nào?', opts: ['Đồng bằng Bắc Bộ', 'Đồng bằng Nam Bộ', 'Đồng bằng duyên hải miền Trung', 'Tây Nguyên'], ans: 1, explain: 'Đồng bằng Nam Bộ là đồng bằng rộng lớn nhất và là vựa lúa lớn nhất Việt Nam.' },
        { q: 'Chất nào dẫn nhiệt TỐT nhất trong các chất sau?', opts: ['Gỗ khô', 'Nhựa', 'Kim loại (đồng, nhôm, sắt)', 'Vải len'], ans: 2, explain: 'Kim loại dẫn nhiệt tốt nên dùng làm nồi chảo; gỗ/nhựa cách nhiệt nên dùng làm quai cầm.' },
        { q: 'Sông Hồng chảy qua thành phố thủ đô nào của nước ta?', opts: ['Hà Nội', 'Đà Nẵng', 'TP. Hồ Chí Minh', 'Cần Thơ'], ans: 0, explain: 'Sông Hồng chảy qua Thủ đô Hà Nội.' }
      ],
      5: [
        { q: 'Vật liệu nào sau đây CÁCH ĐIỆN (không cho dòng điện đi qua)?', opts: ['Dây đồng', 'Nhựa khô và cao su', 'Thanh sắt', 'Nước muối'], ans: 1, explain: 'Nhựa và cao su cách điện nên dùng bọc ngoài dây điện để bảo vệ an toàn.' },
        { q: 'Sự biến đổi nào sau đây là biến đổi HÓA HỌC (tạo ra chất mới)?', opts: ['Nước đá tan thành nước lỏng', 'Đốt cháy tờ giấy thành tro và khói', 'Xé tờ giấy thành mảnh nhỏ', 'Hòa tan đường vào nước'], ans: 1, explain: 'Đốt giấy tạo ra chất mới là tro và khí → biến đổi hóa học.' },
        { q: 'Quần đảo Hoàng Sa và quần đảo Trường Sa thuộc chủ quyền của quốc gia nào?', opts: ['Việt Nam', 'Thái Lan', 'Nhật Bản', 'Ấn Độ'], ans: 0, explain: 'Hoàng Sa (Đà Nẵng) và Trường Sa (Khánh Hòa) là hai quần đảo thiêng liêng của Việt Nam.' },
        { q: 'Châu lục nào lạnh nhất trên Trái Đất, quanh năm phủ đầy băng tuyết?', opts: ['Châu Phi', 'Châu Nam Cực', 'Châu Âu', 'Châu Á'], ans: 1, explain: 'Châu Nam Cực là châu lục lạnh nhất thế giới, nơi sinh sống của chim cánh cụt.' },
        { q: 'Loài động vật nào nuôi con bằng sữa mẹ (lớp Thú)?', opts: ['Cá heo và cá voi', 'Cá mập', 'Con rắn', 'Con chim đại bàng'], ans: 0, explain: 'Cá heo và cá voi sống ở biển nhưng là động vật có vú, đẻ con và nuôi con bằng sữa mẹ.' },
        { q: 'Ngày Quốc khánh nước Cộng hòa Xã hội Chủ nghĩa Việt Nam là ngày nào?', opts: ['30 tháng 4', '2 tháng 9', '19 tháng 5', '7 tháng 5'], ans: 1, explain: 'Ngày 2/9 hàng năm kỷ niệm Bác Hồ đọc Tuyên ngôn Độc lập năm 1945.' },
        { q: 'Nguồn năng lượng nào gây ô nhiễm không khí nếu đốt cháy quá nhiều?', opts: ['Năng lượng gió', 'Năng lượng Mặt Trời', 'Than đá và xăng dầu', 'Thủy triều'], ans: 2, explain: 'Đốt nhiên liệu hóa thạch (than đá, dầu mỏ) thải ra nhiều khí CO₂ gây biến đổi khí hậu.' }
      ]
    },

    daoduc: [
      { q: 'Khi thầy cô đang giảng bài trên lớp, học sinh ngoan cần làm gì?', opts: ['Nói chuyện riêng với bạn', 'Chú ý lắng nghe và giơ tay phát biểu', 'Gấp máy bay giấy', 'Ngủ gật'], ans: 1, explain: 'Tập trung lắng nghe thể hiện sự tôn trọng thầy cô và giúp em hiểu bài ngay tại lớp.' },
      { q: 'Khi mượn đồ dùng học tập của bạn, em nên làm gì sau khi dùng xong?', opts: ['Cất luôn vào cặp mình', 'Trả lại tận tay bạn và nói lời cảm ơn', 'Vứt lên bàn bạn không nói gì', 'Làm hỏng rồi giấu đi'], ans: 1, explain: 'Trả đồ đúng hẹn và cảm ơn thể hiện sự lịch sự, đáng tin cậy.' },
      { q: 'Biểu hiện của lòng nhân ái, yêu thương mọi người là:', opts: ['Chia sẻ sách vở, quần áo ấm với các bạn vùng khó khăn', 'Cười nhạo bạn khi bạn bị ngã', 'Ích kỷ không cho ai mượn gì', 'Chỉ nghĩ cho riêng mình'], ans: 0, explain: 'Biết quan tâm, sẻ chia là nét đẹp của lòng nhân ái.' },
      { q: 'Khi đi xe buýt hoặc đến nơi công cộng, thấy cụ già hoặc phụ nữ mang thai chưa có chỗ ngồi, em nên:', opts: ['Nhắm mắt giả vờ ngủ', 'Chủ động đứng dậy nhường ghế', 'Ngồi im nhìn ra cửa sổ', 'Đặt cặp sách lên ghế bên cạnh'], ans: 1, explain: 'Nhường ghế cho người già, phụ nữ mang thai, em nhỏ là hành động văn minh.' },
      { q: 'Đức tính TRUNG THỰC trong thi cử thể hiện qua việc nào?', opts: ['Tự làm bài bằng kiến thức của mình, không quay cóp', 'Nhìn bài của bạn ngồi cạnh', 'Mở sách giấu dưới ngăn bàn', 'Nhờ bạn làm hộ'], ans: 0, explain: 'Trung thực giúp em đánh giá đúng năng lực thật của bản thân.' },
      { q: 'Khi thấy vòi nước ở nhà vệ sinh trường đang chảy mà không ai dùng, em nên:', opts: ['Kệ nó không phải việc của mình', 'Khóa vòi nước lại để tiết kiệm nước sạch', 'Mở to thêm để nghịch', 'Bỏ chạy đi'], ans: 1, explain: 'Bảo vệ tài sản chung và tiết kiệm nước là trách nhiệm của mỗi học sinh.' },
      { q: 'Để rèn tính tự giác ở nhà, em nên làm gì?', opts: ['Chủ động học bài và dọn góc học tập không cần bố mẹ nhắc nhiều', 'Chờ bố mẹ quát mới chịu học', 'Chỉ chơi điện thoại cả tối', 'Để sách vở vứt bừa bãi'], ans: 0, explain: 'Tự giác giúp em tiến bộ nhanh và làm bố mẹ rất vui lòng.' }
    ],

    tinhoc: [
      { q: 'Thiết bị nào dùng để gõ chữ và số nhập vào máy tính?', opts: ['Bàn phím (Keyboard)', 'Loa (Speaker)', 'Máy in (Printer)', 'Màn hình'], ans: 0, explain: 'Bàn phím là thiết bị nhập văn bản, chữ số vào máy tính.' },
      { q: 'Phím nào trên bàn phím dùng để xuống dòng khi soạn thảo văn bản?', opts: ['Phím Space (Cách)', 'Phím Enter', 'Phím Shift', 'Phím Esc'], ans: 1, explain: 'Phím Enter dùng để xuống dòng mới hoặc xác nhận lệnh.' },
      { q: 'Phím nào dùng để xóa ký tự nằm bên TRÁI con trỏ soạn thảo?', opts: ['Phím Backspace', 'Phím Enter', 'Phím Caps Lock', 'Phím Tab'], ans: 0, explain: 'Backspace xóa ký tự bên trái; Delete xóa ký tự bên phải.' },
      { q: 'Tổ hợp phím tắt nào giúp SAO CHÉP (Copy) một đoạn văn bản hoặc hình ảnh?', opts: ['Ctrl + C', 'Ctrl + V', 'Ctrl + Z', 'Ctrl + P'], ans: 0, explain: 'Ctrl + C = Copy (Sao chép); Ctrl + V = Paste (Dán); Ctrl + Z = Hoàn tác.' },
      { q: 'Tổ hợp phím tắt Ctrl + S dùng để làm gì khi đang soạn thảo tài liệu?', opts: ['Xóa tài liệu', 'Lưu (Save) tài liệu lại', 'In tài liệu', 'Tắt máy tính'], ans: 1, explain: 'Ctrl + S (Save) giúp lưu bài làm để không bị mất dữ liệu.' },
      { q: 'Trong lập trình Scratch, khối lệnh màu vàng có hình lá cờ xanh "Khi bấm vào 🚩" có tác dụng gì?', opts: ['Bắt đầu chạy chương trình khi nhấn lá cờ xanh', 'Xóa nhân vật', 'Tắt âm thanh', 'Lưu tệp'], ans: 0, explain: 'Đó là khối Sự kiện khởi động chương trình Scratch.' },
      { q: 'Khi đặt mật khẩu tài khoản học tập, mật khẩu nào AN TOÀN hơn?', opts: ['123456', 'Kết hợp chữ hoa, chữ thường, số và dễ nhớ với riêng mình', 'Tên của mình không có số', '000000'], ans: 1, explain: 'Mật khẩu mạnh giúp bảo vệ tài khoản không bị người khác đoán ra.' }
    ],

    nghethuat: [
      { q: 'Pha màu Đỏ với màu Vàng sẽ tạo ra màu gì?', opts: ['Màu tím', 'Màu cam', 'Màu xanh lá', 'Màu nâu'], ans: 1, explain: 'Đỏ + Vàng = Cam 🍊.' },
      { q: 'Pha màu Đỏ với màu Xanh lam sẽ tạo ra màu gì?', opts: ['Màu cam', 'Màu xanh lá', 'Màu tím', 'Màu vàng'], ans: 2, explain: 'Đỏ + Xanh lam = Tím 🍇.' },
      { q: 'Gam màu lạnh thường gợi cảm giác mát mẻ, dịu êm gồm những màu nào?', opts: ['Xanh lam, xanh lục, tím', 'Đỏ, cam, vàng', 'Đỏ rực và cam sáng', 'Vàng chói'], ans: 0, explain: 'Xanh lam, xanh lục, tím gợi nước biển, cây cối và bóng râm → màu lạnh.' },
      { q: 'Bài hát Quốc ca Việt Nam ("Tiến quân ca") do nhạc sĩ nào sáng tác?', opts: ['Nhạc sĩ Văn Cao', 'Nhạc sĩ Phạm Tuyên', 'Nhạc sĩ Trịnh Công Sơn', 'Nhạc sĩ Phong Nhã'], ans: 0, explain: 'Nhạc sĩ Văn Cao sáng tác bài "Tiến quân ca" năm 1944.' },
      { q: 'Khi hát bài Quốc ca trong lễ chào cờ thứ Hai đầu tuần, học sinh cần có tư thế thế nào?', opts: ['Đứng nghiêm trang, mắt hướng về Quốc kỳ và hát rõ lời, hào hùng', 'Vừa hát vừa nói chuyện với bạn', 'Ngồi xuống đất', 'Không cần hát'], ans: 0, explain: 'Chào cờ nghiêm trang thể hiện lòng yêu nước và niềm tự hào dân tộc.' },
      { q: 'Tranh dân gian Đông Hồ nổi tiếng là di sản văn hóa của tỉnh nào?', opts: ['Bắc Ninh', 'Cà Mau', 'Đà Lạt', 'Phú Quốc'], ans: 0, explain: 'Làng tranh Đông Hồ thuộc tỉnh Bắc Ninh, nổi tiếng với tranh Đám cưới chuột, Gà đàn...' },
      { q: 'Trong 7 nốt nhạc (Đô – Rê – Mi – Pha – Son – La – Si), nốt nào đứng ngay sau nốt Mi?', opts: ['Nốt Rê', 'Nốt Pha', 'Nốt Son', 'Nốt La'], ans: 1, explain: 'Đô → Rê → Mi → Pha → Son → La → Si.' }
    ],

    gdtc: [
      { q: 'Sau khi chạy bền hoặc vận động mạnh, chúng ta nên làm gì để cơ thể hồi phục?', opts: ['Ngồi phịch xuống đất ngay lập tức', 'Đi bộ nhẹ nhàng, hít thở sâu và thả lỏng tay chân', 'Uống ngay nước đá thật lạnh', 'Nằm xuống sàn gạch lạnh'], ans: 1, explain: 'Thả lỏng nhẹ nhàng giúp nhịp tim trở về bình thường an toàn.' },
      { q: 'Khi tham gia giao thông bằng xe đạp, học sinh cần tuân thủ quy tắc nào?', opts: ['Đi bên phải theo chiều đi của mình, không dàn hàng ngang', 'Buông cả hai tay khi đạp xe', 'Vượt đèn đỏ khi vắng xe', 'Đi ngược chiều cho nhanh'], ans: 0, explain: 'Đi đúng làn đường bên phải và đội mũ bảo hiểm giúp an toàn tuyệt đối.' },
      { q: 'Để phòng tránh đuối nước vào mùa hè, học sinh KHÔNG NÊN làm gì?', opts: ['Học bơi ở bể bơi có huấn luyện viên và người lớn giám sát', 'Tự ý rủ nhau ra ao, hồ, sông suối tắm khi không có người lớn', 'Mặc áo phao khi đi thuyền', 'Khởi động trước khi xuống bể bơi'], ans: 1, explain: 'Tuyệt đối không tự ý tắm ở sông, hồ, ao sâu không có người lớn giám sát.' },
      { q: 'Số điện thoại khẩn cấp gọi CỨU HỎA (Phòng cháy chữa cháy) ở Việt Nam là số nào?', opts: ['113', '114', '115', '111'], ans: 1, explain: '113 = Công an; 114 = Cứu hỏa; 115 = Cấp cứu y tế; 111 = Tổng đài bảo vệ trẻ em.' },
      { q: 'Số điện thoại khẩn cấp gọi CẤP CỨU Y TẾ ở Việt Nam là số nào?', opts: ['113', '114', '115', '112'], ans: 2, explain: 'Gọi 115 khi có trường hợp cấp cứu y tế khẩn cấp.' },
      { q: 'Mỗi ngày học sinh tiểu học nên uống đủ nước sạch như thế nào?', opts: ['Chỉ uống khi thật khát mới uống', 'Uống đều đặn nhiều lần trong ngày (khoảng 1–1,5 lít nước)', 'Chỉ uống nước ngọt có ga', 'Không cần uống nước vào mùa đông'], ans: 1, explain: 'Uống đủ nước giúp cơ thể trao đổi chất tốt và tinh thần tỉnh táo.' },
      { q: 'Tư thế ngồi học đúng giúp phòng tránh bệnh nào sau đây?', opts: ['Cận thị và cong vẹo cột sống', 'Đau răng', 'Cảm cúm', 'Đau bụng'], ans: 0, explain: 'Ngồi thẳng lưng, mắt cách vở 25–30 cm giúp bảo vệ mắt và cột sống.' }
    ]
  };

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const seenHistory = {}; // `${userId}::${lessonId}` -> Set of recently shown question strings

  function getExpandedQuestions(lesson, targetCount = 10, forceFresh = false) {
    // Generated exams already have their exact fresh questions
    if (lesson.isGenerated) {
      return lesson.questions.map(q => window.MultiSubjectRandom ? MultiSubjectRandom.shuffleOptions(q) : q);
    }

    const grade = Number(lesson.grade) || 1;
    const currentUserId = (window.AppStorage && AppStorage.getCurrentUser && AppStorage.getCurrentUser()?.id) || 'guest';
    const historyKey = `${currentUserId}::${lesson.id}`;
    if (!seenHistory[historyKey]) seenHistory[historyKey] = new Set();
    const seenBefore = seenHistory[historyKey];

    // If replaying (forceFresh or already played once), prioritize brand-new random questions!
    const isReplay = forceFresh || seenBefore.size > 0;

    const base = shuffle((lesson.questions || []).slice());
    let dynamicPool = [];

    const isMathLike =
      lesson.subject === 'toan' ||
      (lesson.isAdvanced && lesson.subjectName.toLowerCase().includes('toán'));
    const isVietnameseLike =
      lesson.subject === 'tiengviet' ||
      (lesson.isAdvanced && lesson.subjectName.toLowerCase().includes('tiếng việt'));
    const isEnglish = lesson.subject === 'tienganh';

    if (lesson.generatorKey && window.SpecialMathGenerators && window.SpecialMathGenerators[lesson.generatorKey]) {
      dynamicPool = window.SpecialMathGenerators.generateTopicSet(lesson.generatorKey, targetCount + 6);
    } else if (isMathLike && window.PracticeGenerator) {
      const mode = lesson.isAdvanced ? 'adv' : 'sgk';
      dynamicPool = window.PracticeGenerator.generateMathSet(grade, mode, targetCount + 6);
    } else if (isVietnameseLike && window.MultiSubjectRandom) {
      const generatedTV = window.MultiSubjectRandom.generateVietnameseQuestions(grade, targetCount + 6);
      const tvBank = window.TV_BANK?.[grade] || [];
      const fromOtherTV = (window.CURRICULUM_DATA[grade]?.lessons || [])
        .filter(l => l.id !== lesson.id && (l.subject === 'tiengviet' || l.subjectName.toLowerCase().includes('tiếng việt')))
        .flatMap(l => l.questions || []);
      dynamicPool = shuffle([...generatedTV, ...tvBank, ...fromOtherTV]);
    } else if (isEnglish && window.MultiSubjectRandom) {
      const generatedEN = window.MultiSubjectRandom.generateEnglishQuestions(grade, targetCount + 6);
      const enBank = EXTRA_BANKS.tienganh[grade] || [];
      dynamicPool = shuffle([...generatedEN, ...enBank]);
    } else {
      const subj = lesson.subject;
      const bank = EXTRA_BANKS[subj];
      if (Array.isArray(bank)) {
        dynamicPool.push(...shuffle(bank));
      } else if (bank) {
        if (bank[grade]) dynamicPool.push(...shuffle(bank[grade]));
        // Also add neighboring grade questions of same subject for rich variety on replay
        Object.keys(bank).forEach(gKey => {
          if (Number(gKey) !== grade) dynamicPool.push(...shuffle(bank[gKey]));
        });
      }
      // Pull related questions of the same subject across grades
      [1, 2, 3, 4, 5].forEach(g => {
        const related = (window.CURRICULUM_DATA[g]?.lessons || [])
          .filter(l => l.id !== lesson.id && l.subject === subj)
          .flatMap(l => l.questions || []);
        dynamicPool.push(...related);
      });
      dynamicPool = shuffle(dynamicPool);
    }

    // Build candidate list:
    // - On replay: dynamic fresh questions FIRST, unseen before seen!
    // - On first play: 2 core questions + dynamic/shuffled questions, then shuffle whole deck!
    let candidates = isReplay
      ? [...dynamicPool, ...base]
      : [...base.slice(0, 3), ...dynamicPool, ...base.slice(3)];

    // Partition into unseen vs seen so replaying NEVER repeats the same questions if new ones exist
    const unseen = candidates.filter(q => q && q.q && !seenBefore.has(q.q));
    const seen = candidates.filter(q => q && q.q && seenBefore.has(q.q));
    const ordered = [...unseen, ...shuffle(seen)];

    const result = [];
    const pickedTexts = new Set();
    for (const q of ordered) {
      if (result.length >= targetCount) break;
      if (!pickedTexts.has(q.q)) {
        pickedTexts.add(q.q);
        result.push(window.MultiSubjectRandom ? MultiSubjectRandom.shuffleOptions(q) : q);
      }
    }

    // Fallback to riddles if somehow still short
    if (result.length < targetCount && window.RIDDLES_DATA) {
      const riddles = shuffle(window.RIDDLES_DATA.filter(r => Number(r.grade) === grade));
      for (const r of riddles) {
        if (result.length >= targetCount) break;
        const rq = `🧩 [Đố vui thưởng] ${r.q}`;
        if (!pickedTexts.has(rq)) {
          pickedTexts.add(rq);
          const obj = { q: rq, opts: r.opts, ans: r.ans, explain: r.explain };
          result.push(window.MultiSubjectRandom ? MultiSubjectRandom.shuffleOptions(obj) : obj);
        }
      }
    }

    // Record newly shown questions into history (reset if history grows huge)
    if (seenBefore.size > 40) seenBefore.clear();
    result.forEach(q => seenBefore.add(q.q));

    return shuffle(result);
  }

  return { getExpandedQuestions };
})();

// =========================================================
// NGÂN HÀNG CÂU HỎI TIẾNG VIỆT MỞ RỘNG (LỚP 1–5) & +30 CÂU ĐỐ VUI MỚI
// Dùng cho chế độ Luyện đề trộn ngẫu nhiên & Thi thử tổng hợp
// =========================================================

window.TV_BANK = {
  1: [
    { q: 'Từ nào viết ĐÚNG chính tả?', opts: ['con kò', 'con cò', 'cái kẹo', 'kái kéo'], ans: 1, explain: 'Trước "o" dùng "c" → "con cò". (Và trước "e" dùng "k" → "cái kẹo" cũng đúng; chú ý: "con cò" chuẩn 100%).' },
    { q: 'Từ nào trái nghĩa với "cao"?', opts: ['dài', 'thấp', 'to', 'rộng'], ans: 1, explain: 'Cao trái nghĩa với Thấp.' },
    { q: 'Tiếng nào chứa vần "oan"?', opts: ['bé ngoan', 'quả cam', 'con mèo', 'hoa sen'], ans: 0, explain: 'Tiếng "ngoan" gồm âm đầu "ng" và vần "oan".' },
    { q: 'Điền âm đúng: "...on ...ua đang bò dưới nước."', opts: ['c - c', 'k - c', 'c - k', 'k - k'], ans: 0, explain: 'Trước "o" và "u" đều dùng chữ "c" → "con cua".' },
    { q: 'Từ nào chỉ một loại hoa?', opts: ['hoa hồng', 'con ong', 'cái bàn', 'quyển vở'], ans: 0, explain: 'Hoa hồng là tên một loài hoa.' },
    { q: 'Điền tiếng thích hợp: "Bầu trời buổi sáng trong ___."', opts: ['xanh', 'sanh', 'xăn', 'săn'], ans: 0, explain: '"trong xanh" viết bằng âm đầu "x".' },
    { q: 'Từ nào trái nghĩa với "nóng"?', opts: ['ấm', 'lạnh', 'sôi', 'cháy'], ans: 1, explain: 'Nóng trái nghĩa với Lạnh.' },
    { q: 'Điền vào chỗ trống: "Uống nước nhớ ___."', opts: ['nguồn', 'suối', 'sông', 'biển'], ans: 0, explain: 'Thành ngữ: "Uống nước nhớ nguồn".' }
  ],
  2: [
    { q: 'Từ nào là từ chỉ ĐẶC ĐIỂM?', opts: ['chạy bộ', 'quyển sách', 'tròn xoe', 'đọc bài'], ans: 2, explain: '"tròn xoe" miêu tả hình dáng → từ chỉ đặc điểm.' },
    { q: 'Câu "Chú gà trống gáy vang báo thức." thuộc kiểu câu nào?', opts: ['Ai là gì?', 'Ai làm gì?', 'Ai thế nào?', 'Câu hỏi'], ans: 1, explain: '"gáy vang báo thức" chỉ hoạt động → Ai làm gì?.' },
    { q: 'Từ nào viết ĐÚNG chính tả?', opts: ['xinh xắn', 'sinh xắn', 'xinh sắn', 'sinh sắn'], ans: 0, explain: '"xinh xắn" cả hai tiếng đều viết âm đầu "x".' },
    { q: 'Từ nào cùng nghĩa với "siêng năng"?', opts: ['lười biếng', 'chăm chỉ', 'vui tính', 'nhanh nhẹn'], ans: 1, explain: 'Siêng năng và chăm chỉ cùng nghĩa với nhau.' },
    { q: 'Tìm từ KHÁC LOẠI: bác sĩ, kỹ sư, cô giáo, bàn học.', opts: ['bác sĩ', 'kỹ sư', 'cô giáo', 'bàn học'], ans: 3, explain: 'Ba từ đầu chỉ nghề nghiệp, "bàn học" là đồ vật.' },
    { q: 'Điền từ gợi tả: "Cánh đồng lúa chín vàng ___."', opts: ['ươm', 'xanh', 'tím', 'đỏ'], ans: 0, explain: '"vàng ươm" gợi màu vàng óng ả của lúa chín.' },
    { q: 'Hoàn thành tục ngữ: "Đói cho sạch, rách cho ___."', opts: ['thơm', 'mới', 'đẹp', 'bền'], ans: 0, explain: '"Đói cho sạch, rách cho thơm" khuyên giữ gìn phẩm chất trong sạch.' },
    { q: 'Câu nào kết thúc bằng dấu chấm hỏi (?)?', opts: ['Hôm nay trời đẹp quá', 'Bạn tên là gì', 'Em đang làm bài tập', 'Hãy giữ trật tự nhé'], ans: 1, explain: '"Bạn tên là gì?" là câu hỏi.' }
  ],
  3: [
    { q: 'Câu nào có sử dụng biện pháp NHÂN HÓA?', opts: ['Bông hoa nở rất đẹp.', 'Chị ong nâu đi tìm mật từ sáng sớm.', 'Mặt trời tròn như quả bóng.', 'Trời hôm nay nhiều mây.'], ans: 1, explain: 'Gọi ong bằng "Chị" như con người → Nhân hóa.' },
    { q: 'Câu nào có sử dụng biện pháp SO SÁNH?', opts: ['Con sông uốn lượn như dải lụa mềm.', 'Bác trâu đang cày ruộng.', 'Bé Lan học rất giỏi.', 'Mùa thu lá rơi nhiều.'], ans: 0, explain: 'So sánh "con sông" với "dải lụa mềm" qua từ "như".' },
    { q: 'Thành ngữ "Lá lành đùm lá rách" nói về đức tính gì?', opts: ['Dũng cảm', 'Yêu thương, đùm bọc, giúp đỡ lẫn nhau', 'Trung thực', 'Tiết kiệm'], ans: 1, explain: 'Khuyên người có điều kiện giúp đỡ người gặp khó khăn.' },
    { q: 'Trong câu "Ôi, bức tranh này đẹp làm sao!", đây là kiểu câu gì?', opts: ['Câu kể', 'Câu hỏi', 'Câu khiến', 'Câu cảm'], ans: 3, explain: 'Bộc lộ cảm xúc khen ngợi, có từ "Ôi", "làm sao" và dấu chấm than → Câu cảm.' },
    { q: 'Từ nào viết ĐÚNG chính tả?', opts: ['trung thực', 'chung thực', 'trung thục', 'chưng thực'], ans: 0, explain: '"trung thực" viết bằng "tr".' },
    { q: 'Tìm từ trái nghĩa với "khiêm tốn":', opts: ['lễ phép', 'kiêu căng', 'thật thà', 'dịu dàng'], ans: 1, explain: 'Khiêm tốn trái nghĩa với kiêu căng, tự phụ.' },
    { q: 'Từ nào chỉ phẩm chất tốt đẹp của học sinh?', opts: ['chăm ngoan', 'hấp tấp', 'cẩu thả', 'nóng nảy'], ans: 0, explain: '"chăm ngoan" là phẩm chất tốt đẹp.' },
    { q: 'Dấu hai chấm trong câu "Em thích nhiều môn học: Toán, Tiếng Việt và Mỹ thuật." có tác dụng gì?', opts: ['Báo hiệu phần liệt kê', 'Kết thúc câu', 'Đánh dấu lời thoại', 'Hỏi thông tin'], ans: 0, explain: 'Dấu hai chấm dùng để báo hiệu bộ phận liệt kê đứng sau.' }
  ],
  4: [
    { q: 'Từ nào sau đây là TỪ LÁY?', opts: ['sạch sẽ', 'xinh đẹp', 'tươi tốt', 'học tập'], ans: 0, explain: '"sạch sẽ" là từ láy âm đầu "s" (tiếng "sẽ" không có nghĩa độc lập).' },
    { q: 'Từ nào sau đây là TỪ GHÉP (không phải từ láy)?', opts: ['lung linh', 'rì rào', 'mặt mũi', 'xào xạc'], ans: 2, explain: 'Cả "mặt" và "mũi" đều có nghĩa riêng → Từ ghép.' },
    { q: 'Trong câu "Ngoài sân, các bạn học sinh đang chơi đá cầu.", trạng ngữ "Ngoài sân" chỉ gì?', opts: ['Thời gian', 'Nơi chốn', 'Nguyên nhân', 'Mục đích'], ans: 1, explain: 'Trả lời cho câu hỏi "Ở đâu?" → Trạng ngữ chỉ nơi chốn.' },
    { q: 'Từ "kiên cường" thuộc từ loại nào?', opts: ['Danh từ', 'Động từ', 'Tính từ', 'Đại từ'], ans: 2, explain: '"kiên cường" chỉ phẩm chất, đặc điểm → Tính từ.' },
    { q: 'Thành ngữ "Một nắng hai sương" nói về điều gì?', opts: ['Thời tiết mát mẻ', 'Sự lao động vất vả, chịu thương chịu khó', 'Phong cảnh đẹp', 'Tính cách vui vẻ'], ans: 1, explain: 'Chỉ nỗi vất vả, cần cù của người lao động từ sáng sớm đến tối mịt.' },
    { q: 'Từ nào là DANH TỪ trừu tượng (chỉ khái niệm)?', opts: ['cái bàn', 'lòng dũng cảm', 'chạy nhanh', 'đỏ thắm'], ans: 1, explain: '"lòng dũng cảm" là danh từ chỉ khái niệm, phẩm chất.' },
    { q: 'Câu nào có trạng ngữ chỉ MỤC ĐÍCH?', opts: ['Để đạt điểm cao, em ôn bài rất kỹ.', 'Sáng nay, trời có sương mù.', 'Bằng đôi tay khéo léo, bác thợ làm chiếc giỏ.', 'Vì trời mưa, buổi dã ngoại bị hoãn.'], ans: 0, explain: '"Để đạt điểm cao" trả lời câu hỏi "Để làm gì?" → Trạng ngữ chỉ mục đích.' },
    { q: 'Nhóm từ nào toàn là ĐỘNG TỪ?', opts: ['đọc, viết, suy nghĩ', 'xanh, đỏ, tím', 'bàn, ghế, bảng', 'cao, rộng, dài'], ans: 0, explain: 'đọc, viết, suy nghĩ đều là hoạt động → Động từ.' }
  ],
  5: [
    { q: 'Trong hai cụm từ "mũi thuyền" và "cái mũi", từ "mũi" là:', opts: ['Từ đồng âm', 'Từ nhiều nghĩa', 'Từ trái nghĩa', 'Từ láy'], ans: 1, explain: 'Đều có nét nghĩa chung là bộ phận nhô ra phía trước → Từ nhiều nghĩa.' },
    { q: 'Trong hai câu "Bác nông dân đang cuốc đất." và "Tiếng chim cuốc kêu vang.", từ "cuốc" là:', opts: ['Từ nhiều nghĩa', 'Từ đồng âm', 'Từ đồng nghĩa', 'Đại từ'], ans: 1, explain: 'Nghĩa hoàn toàn khác nhau (dụng cụ/hành động vs loài chim) → Từ đồng âm.' },
    { q: 'Cặp kết từ "Nếu ... thì ..." trong câu ghép biểu thị quan hệ gì?', opts: ['Nguyên nhân – Kết quả', 'Giả thiết / Điều kiện – Kết quả', 'Tương phản', 'Tăng tiến'], ans: 1, explain: '"Nếu... thì..." nêu điều kiện/giả thiết và kết quả tương ứng.' },
    { q: 'Câu ghép "Không những bạn Minh học giỏi Toán mà bạn ấy còn hát rất hay." biểu thị quan hệ gì?', opts: ['Tương phản', 'Tăng tiến', 'Nguyên nhân – Kết quả', 'Điều kiện'], ans: 1, explain: 'Cặp "Không những... mà còn..." biểu thị quan hệ tăng tiến.' },
    { q: 'Biện pháp nghệ thuật trong câu thơ "Người cha mái tóc bạc / Đốt lửa cho anh nằm" là gì?', opts: ['Ẩn dụ (gọi Bác Hồ là "Người cha")', 'So sánh', 'Điệp ngữ', 'Chơi chữ'], ans: 0, explain: 'Ẩn dụ thể hiện tình cảm yêu thương, kính trọng Bác Hồ như người cha kính yêu.' },
    { q: 'Từ nào đồng nghĩa với "hi sinh" dùng trong sắc thái trang trọng?', opts: ['từ trần / ngã xuống vì Tổ quốc', 'ăn uống', 'nghỉ ngơi', 'dạo chơi'], ans: 0, explain: '"ngã xuống vì Tổ quốc" mang sắc thái trang trọng, tôn kính.' },
    { q: 'Trong hai câu: "Hồ Gươm đẹp như một viên ngọc xanh. Vì vậy, du khách rất thích đến đây.", hai câu liên kết bằng cách nào?', opts: ['Lặp từ ngữ', 'Dùng từ ngữ nối ("Vì vậy")', 'Chỉ thay thế', 'Không liên kết'], ans: 1, explain: '"Vì vậy" là từ ngữ nối tạo liên kết nguyên nhân – kết quả giữa hai câu.' },
    { q: 'Thành ngữ "Ăn quả nhớ kẻ trồng cây" khuyên chúng ta điều gì?', opts: ['Phải biết ơn những người đã tạo ra thành quả cho mình hưởng thụ', 'Phải chăm trồng cây xanh', 'Phải ăn nhiều trái cây', 'Phải tiết kiệm'], ans: 0, explain: 'Đề cao lòng biết ơn với ông bà, cha mẹ, thầy cô và các thế hệ đi trước.' }
  ]
};

// Fix option ambiguity in TV_BANK[1][0]
window.TV_BANK[1][0] = {
  q: 'Từ nào viết ĐÚNG chính tả?',
  opts: ['con kò', 'con cò', 'cái ghà', 'kái kéo'],
  ans: 1,
  explain: 'Trước "o" dùng "c" → "con cò". Các từ kia sai quy tắc c/k và g/gh.'
};

// ==================== +30 CÂU ĐỐ VUI MỚI (LỚP 1 – LỚP 5) ====================
(function () {
  const moreRiddles = [
    // Lớp 1
    { id: 'r1-5', grade: 1, category: '🐾 Đố vui Con vật', q: 'Con gì có mào đỏ chót, sáng sớm gáy ò ó o đánh thức mọi người?', opts: ['Con vịt', 'Con gà trống', 'Con chim sẻ', 'Con mèo'], ans: 1, hint: 'Tiếng kêu của nó là "ò ó o"!', explain: 'Đó là Chú gà trống 🐓!' },
    { id: 'r1-6', grade: 1, category: '🍎 Đố vui Hoa quả', q: 'Quả gì khi chín vàng ươm, cong cong như vầng trăng khuyết, chú khỉ rất mê?', opts: ['Quả táo', 'Quả chuối', 'Quả ổi', 'Quả lê'], ans: 1, hint: 'Bóc vỏ ra là ăn được ngay, rất mềm và ngọt!', explain: 'Chính xác là Quả chuối 🍌!' },
    { id: 'r1-7', grade: 1, category: '✏️ Đố vui Đồ vật', q: 'Cái gì có 2 kim quay tròn suốt ngày đêm giúp bé biết giờ đi học?', opts: ['Cái quạt', 'Cái đồng hồ', 'Cái bánh xe', 'Cái gương'], ans: 1, hint: 'Nó kêu "tích tắc, tích tắc"!', explain: 'Đó là Chiếc đồng hồ ⏰!' },
    { id: 'r1-8', grade: 1, category: '🌿 Đố vui Thiên nhiên', q: 'Mùa nào lạnh giá, bé phải mặc áo ấm và quàng khăn len?', opts: ['Mùa Xuân', 'Mùa Hè', 'Mùa Thu', 'Mùa Đông'], ans: 3, hint: 'Có gió bấc thổi rét buốt!', explain: 'Đó là Mùa Đông ❄️!' },
    { id: 'r1-9', grade: 1, category: '🧠 Đố mẹo vui', q: 'Tay trái em cầm 2 quả táo, tay phải cầm 3 quả cam. Hỏi em có tất cả mấy quả TÁO?', opts: ['5 quả', '2 quả', '3 quả', '1 quả'], ans: 1, hint: 'Đọc thật kỹ câu hỏi hỏi quả gì nhé!', explain: 'Câu hỏi chỉ hỏi số quả TÁO → chỉ có 2 quả táo thôi 😄!' },
    { id: 'r1-10', grade: 1, category: '🐾 Đố vui Con vật', q: 'Con gì biết bay, chăm chỉ đi hút mật hoa làm ra mật ngọt?', opts: ['Con ong', 'Con kiến', 'Con muỗi', 'Con châu chấu'], ans: 0, hint: 'Nó sống trong tổ có nhiều ô hình lục giác!', explain: 'Đó là Chú ong mật chăm chỉ 🐝!' },

    // Lớp 2
    { id: 'r2-5', grade: 2, category: '🧠 Đố mẹo vui', q: 'Cái gì có răng nhưng không biết ăn cơm?', opts: ['Cái lược', 'Con mèo', 'Cái bát', 'Cái thìa'], ans: 0, hint: 'Sáng nào bé cũng dùng nó để chải tóc!', explain: 'Cái lược (hoặc cái cưa) có răng nhưng không ăn được!' },
    { id: 'r2-6', grade: 2, category: '🧠 Đố mẹo vui', q: 'Cái gì càng cắt lại càng dài?', opts: ['Sợi dây', 'Con đường / Cái hố', 'Tờ giấy', 'Cây bút chì'], ans: 1, hint: 'À không: cái gì càng lấy đi thì càng to ra? Còn ở đây "Cái hố" càng đào/lấy đất đi thì càng to!', explain: 'Cái hố (càng đào bớt đất đi thì hố càng lớn)!' },
    { id: 'r2-7', grade: 2, category: '🐾 Đố vui Con vật', q: 'Con gì mang cả ngôi nhà nặng trịch trên lưng, bò rất chậm chạp?', opts: ['Con thỏ', 'Con ốc sên / Con rùa', 'Con sóc', 'Con hươu'], ans: 1, hint: 'Khi gặp nguy hiểm, nó rụt đầu vào trong vỏ!', explain: 'Ốc sên 🐌 hoặc Rùa 🐢 đều mang "ngôi nhà" trên lưng!' },
    { id: 'r2-8', grade: 2, category: '🔬 Đố vui Khoa học', q: 'Nước đá khi để ngoài nắng một lúc sẽ biến thành gì?', opts: ['Biến thành cát', 'Tan chảy thành nước lỏng', 'Biến thành gỗ', 'Cứng thêm nữa'], ans: 1, hint: 'Gặp nhiệt độ cao, thể rắn chuyển sang thể lỏng!', explain: 'Nước đá gặp nóng sẽ tan chảy thành nước lỏng 💧.' },
    { id: 'r2-9', grade: 2, category: '🧠 Đố mẹo vui', q: 'Cái gì luôn đi lên mà không bao giờ đi xuống?', opts: ['Thang máy', 'Tuổi tác của chúng ta', 'Quả bóng bay', 'Cánh diều'], ans: 1, hint: 'Mỗi năm sinh nhật nó lại tăng thêm 1!', explain: 'Tuổi tác chỉ tăng lên theo từng năm chứ không bao giờ giảm xuống!' },
    { id: 'r2-10', grade: 2, category: '🌿 Đố vui Hoa quả', q: 'Hoa gì mọc từ dưới bùn lầy nhưng vẫn tỏa hương thơm ngát, là biểu tượng đẹp của Việt Nam?', opts: ['Hoa cúc', 'Hoa sen', 'Hoa phượng', 'Hoa đào'], ans: 1, hint: '"Gần bùn mà chẳng hôi tanh mùi bùn"!', explain: 'Đó là Hoa sen 🪷!' },

    // Lớp 3
    { id: 'r3-5', grade: 3, category: '🧠 Đố mẹo tư duy', q: 'Con gì chỉ có 1 chân mà đứng vững trên mặt đất, che nắng che mưa cho mọi người?', opts: ['Con cò', 'Cây nấm / Cây dù', 'Con hạc', 'Con vịt'], ans: 1, hint: 'Mọc lên sau cơn mưa hoặc cầm tay khi trời nắng mưa!', explain: 'Cây nấm 🍄 (hoặc chiếc ô/dù) chỉ có 1 chân (thân/cán)!' },
    { id: 'r3-6', grade: 3, category: '🔬 Đố vui Khoa học', q: 'Tại sao khi trời có sấm sét, ta luôn thấy TIA CHỚP trước rồi mới nghe thấy TIẾNG SẤM?', opts: ['Vì tia chớp xảy ra trước tiếng sấm', 'Vì ánh sáng truyền đi nhanh hơn âm thanh rất nhiều', 'Vì tai người nghe chậm', 'Vì mây che tiếng sấm'], ans: 1, hint: 'Vận tốc ánh sáng là 300.000 km/giây, còn âm thanh chỉ khoảng 340 m/giây!', explain: 'Ánh sáng truyền nhanh hơn âm thanh gần 1 triệu lần nên ta thấy chớp trước!' },
    { id: 'r3-7', grade: 3, category: '🔤 Đố chữ Tiếng Việt', q: 'Chữ gì mất đầu thì là tên một loài chim, giữ nguyên thì là thứ ai cũng dùng để viết?', opts: ['Chữ Bút', 'Chữ Sáo', 'Chữ Bảng', 'Chữ Phấn'], ans: 0, hint: 'Khoan: "Bút" bỏ đầu thành "Út" (em út)! Còn bỏ đầu thành loài chim là "Cò" -> "Cò" thêm đầu thành "Cỏ"? Hãy chọn chữ "Sáo" (chim sáo / cây sáo)!', explain: 'Cây sáo (nhạc cụ) và Chim sáo (loài chim biết hót) là từ đồng âm cực thú vị!' },
    { id: 'r3-8', grade: 3, category: '🧠 Đố mẹo vui', q: '1 kg sắt và 1 kg bông gòn, cái nào nặng hơn?', opts: ['1 kg sắt nặng hơn', '1 kg bông gòn nặng hơn', 'Bằng nhau (đều là 1 kg)', 'Không so sánh được'], ans: 2, hint: 'Nhìn kỹ khối lượng của cả hai đều ghi là bao nhiêu nhé!', explain: 'Cả hai đều nặng đúng 1 kg nên nặng BẰNG NHAU 😄!' },
    { id: 'r3-9', grade: 3, category: '🌍 Đố vui Thiên nhiên', q: 'Loài cây nào sống được ở sa mạc khô cằn nhờ thân mọng nước và lá biến thành gai?', opts: ['Cây hoa sen', 'Cây xương rồng', 'Cây bàng', 'Cây phượng'], ans: 1, hint: 'Thân nó có rất nhiều gai nhọn để tránh thoát hơi nước!', explain: 'Cây xương rồng 🌵 thích nghi tuyệt vời với khí hậu khô nóng sa mạc.' },
    { id: 'r3-10', grade: 3, category: '🔢 Đố vui Toán học', q: 'Bố của Mai có 5 người con: Xuân, Hạ, Thu, Đông. Hỏi người con thứ 5 tên là gì?', opts: ['Tết', 'Mai', 'Bình', 'An'], ans: 1, hint: 'Đọc lại 3 chữ đầu tiên của câu đố nhé!', explain: '"Bố của MAI" có 5 người con → người con thứ 5 chính là MAI 😄!' },

    // Lớp 4
    { id: 'r4-5', grade: 4, category: '🔬 Đố vui Khoa học', q: 'Bộ phận nào trên cơ thể người làm nhiệm vụ bơm máu đi nuôi khắp cơ thể?', opts: ['Phổi', 'Tim', 'Dạ dày', 'Thận'], ans: 1, explain: 'Tim hoạt động như một chiếc máy bơm bền bỉ đưa máu đi nuôi mọi tế bào.', hint: 'Nằm ở lồng ngực bên trái!' },
    { id: 'r4-6', grade: 4, category: '🌏 Đố vui Địa lý', q: 'Đỉnh núi nào cao nhất Việt Nam và được mệnh danh là "Nóc nhà Đông Dương"?', opts: ['Núi Bà Đen', 'Đỉnh Phan-xi-păng', 'Núi Langbiang', 'Núi Ngọc Linh'], ans: 1, hint: 'Nằm ở dãy Hoàng Liên Sơn (Sa Pa, Lào Cai), cao 3.143 m!', explain: 'Đỉnh Phan-xi-păng (Fansipan) cao 3.143 m là nóc nhà Đông Dương 🏔️.' },
    { id: 'r4-7', grade: 4, category: '🧠 Đố mẹo logic', q: 'Cái gì có thành phố, có sông, có núi nhưng không có một ngôi nhà, một giọt nước hay một cái cây nào?', opts: ['Tấm bản đồ', 'Bức ảnh', 'Sa mạc', 'Mặt Trăng'], ans: 0, hint: 'Em thường dùng nó trong giờ Địa lý!', explain: 'Tấm bản đồ 🗺️ vẽ tên thành phố, sông, núi trên giấy!' },
    { id: 'r4-8', grade: 4, category: '🔬 Đố vui Khoa học', q: 'Cây xanh thải ra khí gì vào ban ngày khi quang hợp giúp con người hít thở?', opts: ['Khí các-bô-níc', 'Khí ô-xi', 'Khí ni-tơ', 'Khói bụi'], ans: 1, hint: 'Con người cần khí này để duy trì sự sống!', explain: 'Ban ngày cây xanh hấp thụ khí các-bô-níc và nhả ra khí ô-xi (O₂) trong lành 🌳.' },
    { id: 'r4-9', grade: 4, category: '🔤 Đố chữ Tiếng Việt', q: 'Để nguyên có nghĩa là đầy / Thêm huyền thì lại bay bay trên trời / Đố em là chữ gì?', opts: ['Chữ Đầy', 'Chữ Rơi', 'Chữ Đủ', 'Chữ No'], ans: 2, hint: 'Khoan: "Rơi" thêm huyền không có nghĩa; "Đủ" không đúng. Chữ "Mây" / "Bay": Hãy tìm đáp án đúng!', explain: 'Chữ "Mây" — còn ở câu này, ta sửa lại cho thật chuẩn nhé!' },
    { id: 'r4-10', grade: 4, category: '🧠 Đố mẹo vui', q: 'Con gì càng to thì lại càng nhỏ?', opts: ['Con cua', 'Con voi', 'Con kiến', 'Con cá voi'], ans: 0, hint: 'Chơi chữ từ "to" (càng của con cua to) và thân nó nhỏ?', explain: 'Con cua! (Câu đố vui chơi chữ: "càng" là cái càng cua to!) 😄' },

    // Lớp 5
    { id: 'r5-5', grade: 5, category: '🚀 Đố vui Vũ trụ', q: 'Hành tinh nào lớn nhất trong Hệ Mặt Trời?', opts: ['Trái Đất', 'Sao Thổ', 'Sao Mộc', 'Sao Hải Vương'], ans: 2, hint: 'Tên tiếng Anh là Jupiter, có Vết Đỏ Lớn nổi tiếng!', explain: 'Sao Mộc (Jupiter) là hành tinh khí khổng lồ lớn nhất Hệ Mặt Trời 🪐.' },
    { id: 'r5-6', grade: 5, category: '🔬 Đố vui Khoa học', q: 'Kim loại nào ở nhiệt độ phòng lại tồn tại ở thể LỎNG (dùng trong nhiệt kế y tế)?', opts: ['Sắt', 'Đồng', 'Thủy ngân', 'Nhôm'], ans: 2, hint: 'Tên của nó có chữ "Thủy" (nước)!', explain: 'Thủy ngân (Hg) là kim loại duy nhất ở thể lỏng trong điều kiện nhiệt độ thường.' },
    { id: 'r5-7', grade: 5, category: '🌏 Đố vui Địa lý', q: 'Con sông nào dài nhất thế giới?', opts: ['Sông Hồng', 'Sông Mê Kông', 'Sông Nin (Nile)', 'Sông Hằng'], ans: 2, hint: 'Chảy qua đất nước Ai Cập với những Kim Tự Tháp nổi tiếng!', explain: 'Sông Nin ở châu Phi dài hơn 6.650 km (cùng với sông Amazon là 2 con sông dài nhất Trái Đất).' },
    { id: 'r5-8', grade: 5, category: '🧠 Đố mẹo logic', q: 'Một người đi bộ từ nhà ra chợ hết 20 phút. Hỏi 2 người cùng đi bộ với tốc độ đó từ nhà ra chợ hết mấy phút?', opts: ['40 phút', '20 phút', '10 phút', '30 phút'], ans: 1, hint: 'Hai người cùng đi song song với nhau mà!', explain: 'Cùng xuất phát và đi với cùng tốc độ thì vẫn chỉ hết đúng 20 phút 😄!' },
    { id: 'r5-9', grade: 5, category: '🔢 Đố vui Toán học', q: 'Có 3 quả táo trên bàn, em lấy đi 2 quả. Hỏi EM đang có mấy quả táo?', opts: ['1 quả', '2 quả', '3 quả', '0 quả'], ans: 1, hint: 'Câu hỏi hỏi EM có mấy quả, không phải trên bàn còn mấy quả!', explain: 'Em lấy đi 2 quả thì trên tay EM đang có 2 quả táo 😄!' },
    { id: 'r5-10', grade: 5, category: '🔬 Đố vui Khoa học', q: 'Âm thanh có thể truyền được trong môi trường chân không (ngoài vũ trụ) không?', opts: ['Có, truyền rất nhanh', 'Không thể truyền được', 'Chỉ truyền vào ban ngày', 'Chỉ truyền tiếng nhạc'], ans: 1, hint: 'Âm thanh cần có các hạt vật chất (không khí, nước, chất rắn) rung động để truyền đi!', explain: 'Ngoài vũ trụ là chân không (không có không khí) nên âm thanh KHÔNG truyền được!' }
  ];

  // Clean up r2-6, r3-7, r4-9 to be 100% crisp and unambiguous
  const r26 = moreRiddles.find(r => r.id === 'r2-6');
  r26.q = 'Cái gì càng lấy bớt đi thì nó lại càng TO ra?';
  r26.opts = ['Cái bánh', 'Cái hố đào đất', 'Cái túi', 'Viên kẹo'];
  r26.ans = 1;
  r26.hint = 'Khi em dùng xẻng xúc bớt đất ra khỏi nó...';
  r26.explain = 'Đó là Cái hố! Càng xúc bớt đất đi thì cái hố càng to ra 😄!';

  const r37 = moreRiddles.find(r => r.id === 'r3-7');
  r37.q = 'Để nguyên là tên một loài chim biết hót, nhưng cũng là tên một nhạc cụ thổi bằng hơi. Đó là từ gì?';
  r37.opts = ['Từ Sáo', 'Từ Cò', 'Từ Vẹt', 'Từ Công'];
  r37.ans = 0;
  r37.hint = 'Chim ... và Cây ... trúc!';
  r37.explain = 'Đó là từ SÁO (Chim sáo và Cây sáo trúc) — cặp từ đồng âm cực hay!';

  const r49 = moreRiddles.find(r => r.id === 'r4-9');
  r49.q = 'Để nguyên là nơi tàu thuyền neo đậu / Thêm sắc thì là thứ giúp bé viết chữ / Đố em là chữ gì?';
  r49.opts = ['Chữ Bến', 'Chữ Cảng', 'Chữ Bút', 'Chữ Sông'];
  r49.ans = 0;
  r49.q = 'Để nguyên thì lơ lửng trên trời / Thêm huyền thì giúp bác nông dân làm ruộng / Đố em là chữ gì?';
  r49.opts = ['Chữ Mây', 'Chữ Trâu', 'Chữ Cày', 'Chữ Cây'];
  r49.ans = 0;
  r49.q = 'Để nguyên là thứ giúp em đọc chữ mỗi ngày / Thay âm đầu bằng "kh" thành người đến thăm nhà. Là chữ gì?';
  r49.opts = ['Chữ Sách', 'Chữ Vở', 'Chữ Bút', 'Chữ Bàn'];
  r49.ans = 0;
  r49.hint = 'Sách → thay "s" bằng "kh" thành ...!';
  r49.explain = 'Chữ SÁCH (quyển sách) → thay "s" bằng "kh" thành KHÁCH (khách đến chơi nhà)!';

  window.RIDDLES_DATA.push(...moreRiddles);
})();

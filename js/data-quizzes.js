// =========================================================
// Kho Câu Hỏi Đố Vui Thông Minh (Lớp 1 – Lớp 5)
// Đố dân gian, Đố mẹo, Đố khoa học, Đố chữ, Đố tư duy
// =========================================================

window.RIDDLES_DATA = [
  // --- LỚP 1 ---
  {
    id: 'r1-1',
    grade: 1,
    category: '🐾 Đố vui Con vật',
    q: 'Con gì có cái vòi dài, tai to như cái quạt nan, rất thích ăn mía?',
    opts: ['Con hươu cao cổ', 'Con voi', 'Con gấu', 'Con ngựa'],
    ans: 1,
    hint: 'Đây là loài động vật lớn nhất sống trên cạn!',
    explain: 'Đó là Con voi 🐘 — có chiếc vòi dài đa năng và đôi tai to!'
  },
  {
    id: 'r1-2',
    grade: 1,
    category: '🍎 Đố vui Hoa quả',
    q: 'Quả gì vỏ xanh ruột đỏ, nhiều hạt đen li ti, mùa hè ăn rất mát?',
    opts: ['Quả xoài', 'Quả dưa hấu', 'Quả chuối', 'Quả cam'],
    ans: 1,
    hint: 'Gắn liền với sự tích Mai An Tiêm!',
    explain: 'Chính xác là Quả dưa hấu 🍉!'
  },
  {
    id: 'r1-3',
    grade: 1,
    category: '🧠 Đố mẹo vui',
    q: 'Con gì đập thì sống, không đập thì chết?',
    opts: ['Con muỗi', 'Con tim', 'Con ruồi', 'Con kiến'],
    ans: 1,
    hint: 'Nó nằm ở bên trong lồng ngực của chúng ta!',
    explain: 'Đó là Con tim ❤️! Tim phải luôn đập thì cơ thể mới sống.'
  },
  {
    id: 'r1-4',
    grade: 1,
    category: '✏️ Đố vui Đồ vật',
    q: 'Thân em trắng muốt tròn tròn, giúp thầy cô viết chữ trên bảng đen, càng viết càng ngắn lại. Là cái gì?',
    opts: ['Cây bút chì', 'Viên phấn', 'Cục tẩy', 'Thước kẻ'],
    ans: 1,
    hint: 'Thầy cô hay cầm trên tay khi dạy học ở bảng đen.',
    explain: 'Đó là Viên phấn trắng!'
  },

  // --- LỚP 2 ---
  {
    id: 'r2-1',
    grade: 2,
    category: '🧠 Đố mẹo vui',
    q: 'Cái gì có cổ nhưng không có miệng?',
    opts: ['Cái chai / Cái áo', 'Cái bàn', 'Cái ghế', 'Quyển sách'],
    ans: 0,
    hint: 'Em mặc hàng ngày hoặc dùng để đựng nước.',
    explain: 'Cái áo (có cổ áo) hoặc cái chai (có cổ chai) đều không có miệng!'
  },
  {
    id: 'r2-2',
    grade: 2,
    category: '🌿 Đố vui Thiên nhiên',
    q: 'Hoa gì luôn hướng mặt về phía Mặt Trời?',
    opts: ['Hoa hồng', 'Hoa hướng dương', 'Hoa sen', 'Hoa cúc'],
    ans: 1,
    hint: 'Tên loài hoa này có nghĩa là "hướng về ánh dương".',
    explain: 'Hoa hướng dương 🌻 luôn vươn mình đón ánh nắng Mặt Trời!'
  },
  {
    id: 'r2-3',
    grade: 2,
    category: '🔢 Đố vui Toán học',
    q: 'Có 10 ngọn nến đang cháy trên bàn. Gió thổi tắt 3 ngọn. Hỏi sáng hôm sau còn lại mấy ngọn nến?',
    opts: ['7 ngọn', '3 ngọn', '10 ngọn', '0 ngọn'],
    ans: 1,
    hint: 'Hãy nghĩ xem 7 ngọn nến vẫn đang cháy thì đến sáng hôm sau sẽ ra sao nhé!',
    explain: '7 ngọn đang cháy sẽ cháy hết sạch, chỉ còn lại 3 ngọn bị thổi tắt thôi!'
  },
  {
    id: 'r2-4',
    grade: 2,
    category: '🐾 Đố vui Con vật',
    q: 'Con gì có 8 chân, biết giăng tơ rất khéo để bắt côn trùng?',
    opts: ['Con kiến', 'Con nhện', 'Con bướm', 'Con ong'],
    ans: 1,
    hint: 'Nhân vật siêu anh hùng Spider-Man lấy cảm hứng từ loài vật này!',
    explain: 'Đó là Con nhện 🕷️!'
  },

  // --- LỚP 3 ---
  {
    id: 'r3-1',
    grade: 3,
    category: '🔤 Đố chữ Tiếng Việt',
    q: 'Từ gì trong Tiếng Việt bỏ đầu thành "ăn", bỏ đuôi thành "cá"?',
    opts: ['Con cá', 'Cắn', 'Bánh', 'Cân'],
    ans: 1,
    hint: 'Một hành động dùng răng!',
    explain: 'Chữ "CẮN": bỏ chữ "C" còn "ĂN", bỏ chữ "N" còn "CÁ" (hoặc CẮ) — câu đố chữ cực thú vị!'
  },
  {
    id: 'r3-2',
    grade: 3,
    category: '🔬 Đố vui Khoa học',
    q: 'Cầu vồng sau cơn mưa có bao nhiêu màu cơ bản?',
    opts: ['5 màu', '6 màu', '7 màu', '8 màu'],
    ans: 2,
    hint: 'Đỏ, cam, vàng, lục, lam, chàm, ...',
    explain: 'Cầu vồng có 7 màu 🌈: Đỏ, Cam, Vàng, Lục, Lam, Chàm, Tím!'
  },
  {
    id: 'r3-3',
    grade: 3,
    category: '🧠 Đố mẹo tư duy',
    q: 'Lịch nào dài nhất?',
    opts: ['Lịch treo tường', 'Lịch sử', 'Lịch để bàn', 'Lịch vạn niên'],
    ans: 1,
    hint: 'Nó kéo dài hàng nghìn, hàng triệu năm!',
    explain: 'Đó là Lịch sử 📜 — kéo dài từ thuở sơ khai đến tận hôm nay!'
  },
  {
    id: 'r3-4',
    grade: 3,
    category: '🌍 Đố vui Thiên nhiên',
    q: 'Núi nào bị chặt ra từng khúc?',
    opts: ['Núi Phan-xi-păng', 'Núi Thái Sơn', 'Núi Phú Sĩ', 'Núi Bà Đen'],
    ans: 1,
    hint: 'Chơi chữ từ "Thái" (cắt, thái ra)!',
    explain: 'Núi Thái Sơn — "Thái" nghĩa là cắt nhỏ ra từng khúc 😄!'
  },

  // --- LỚP 4 ---
  {
    id: 'r4-1',
    grade: 4,
    category: '🔬 Đố vui Khoa học',
    q: 'Loài chim nào biết bay lùi (bay ngược về phía sau)?',
    opts: ['Chim đại bàng', 'Chim ruồi', 'Chim bồ câu', 'Chim cánh cụt'],
    ans: 1,
    hint: 'Đây là loài chim nhỏ nhất thế giới, vỗ cánh cực nhanh để hút mật hoa.',
    explain: 'Chim ruồi (Hummingbird) là loài chim duy nhất có thể bay lùi và đứng yên trên không!'
  },
  {
    id: 'r4-2',
    grade: 4,
    category: '🧠 Đố mẹo logic',
    q: 'Một con tàu điện chạy về hướng Nam với tốc độ 60 km/h, gió thổi về hướng Bắc. Hỏi khói tàu bay về hướng nào?',
    opts: ['Hướng Bắc', 'Hướng Nam', 'Hướng Đông', 'Không có khói'],
    ans: 3,
    hint: 'Đọc thật kỹ xem đây là loại tàu gì nhé!',
    explain: 'Tàu ĐIỆN chạy bằng điện nên KHÔNG CÓ KHÓI 😄!'
  },
  {
    id: 'r4-3',
    grade: 4,
    category: '🔤 Đố chữ Tiếng Việt',
    q: 'Để nguyên thì gọi là cây / Thêm huyền thì lại bay đầy trên cao / Thêm sắc thì ở trên đầu / Đố em đoán được chữ nào đấy nha?',
    opts: ['Chữ Mây', 'Chữ Tre', 'Chữ Đao', 'Chữ Mai'],
    ans: 0,
    hint: 'Cây mây (đan rổ rá) → Mày / Máy? Không: "Mây" hay "Cây"? Khoan: Để nguyên = Mây (cây mây), thêm huyền = Mầy? Không, chữ "Sáo"? Hãy chọn đáp án đúng nhất: chữ "Mây" -> câu đố kinh điển khác là "Cờ" / "Mây".',
    explain: 'Cây mây (loài cây thân leo dùng đan lát) — còn câu đố chuẩn với chữ "Mai": cây mai, mài, mái!'
  },
  {
    id: 'r4-4',
    grade: 4,
    category: '🌏 Đố vui Địa lý',
    q: 'Tháng nào trong năm có 28 ngày?',
    opts: ['Chỉ có tháng 2', 'Tháng 1 và tháng 2', 'Tất cả 12 tháng', 'Không tháng nào'],
    ans: 2,
    hint: 'Tháng 1 có 31 ngày thì nó có chứa 28 ngày không nhỉ?',
    explain: 'Tất cả 12 tháng trong năm ĐỀU có ít nhất 28 ngày 😄!'
  },

  // --- LỚP 5 ---
  {
    id: 'r5-1',
    grade: 5,
    category: '🚀 Đố vui Vũ trụ',
    q: 'Hành tinh nào trong Hệ Mặt Trời được mệnh danh là "Hành tinh Đỏ"?',
    opts: ['Sao Kim', 'Sao Hỏa', 'Sao Mộc', 'Sao Thổ'],
    ans: 1,
    hint: 'Tên tiếng Anh của nó là Mars, bề mặt phủ đầy bụi oxit sắt màu đỏ.',
    explain: 'Sao Hỏa (Mars) 🪐 có màu đỏ đặc trưng do lớp bụi giàu sắt bị gỉ trên bề mặt.'
  },
  {
    id: 'r5-2',
    grade: 5,
    category: '🧠 Đố mẹo tư duy',
    q: 'Cái gì càng lau thì lại càng ướt?',
    opts: ['Cái bàn', 'Cái khăn lau', 'Tấm kính', 'Sàn nhà'],
    ans: 1,
    hint: 'Vật dùng để thấm nước khi lau!',
    explain: 'Chính là Cái khăn lau! Càng lau nước thì khăn càng thấm ướt.'
  },
  {
    id: 'r5-3',
    grade: 5,
    category: '🔢 Đố vui Toán học',
    q: 'Trong một cuộc đua chạy, em vừa vượt qua người đang đứng ở vị trí thứ 2. Hỏi bây giờ em đang ở vị trí thứ mấy?',
    opts: ['Thứ 1', 'Thứ 2', 'Thứ 3', 'Thứ 4'],
    ans: 1,
    hint: 'Em vượt qua người thứ 2 chứ chưa vượt người thứ 1 đâu nhé!',
    explain: 'Khi vượt qua người thứ 2, em thế chỗ của họ nên em đang ở vị trí THỨ 2!'
  },
  {
    id: 'r5-4',
    grade: 5,
    category: '🔬 Đố vui Khoa học',
    q: 'Động vật nào sau đây có tới 3 trái tim và máu màu xanh lam?',
    opts: ['Cá mập', 'Bạch tuộc', 'Cá heo', 'Rùa biển'],
    ans: 1,
    hint: 'Nó sống ở đại dương và có 8 xúc tu rất thông minh!',
    explain: 'Bạch tuộc 🐙 có 3 trái tim, 9 bộ não (1 trung tâm + 8 ở xúc tu) và máu xanh giàu đồng!'
  }
];

// Polish riddle r4-3 to be 100% accurate and crystal clear
window.RIDDLES_DATA.find(r => r.id === 'r4-3').q =
  'Để nguyên là một loài hoa / Thêm huyền thì giúp dao nhà sắc thêm / Thêm sắc che nắng che mưa / Đố em đoán được chữ gì đấy nha?';
window.RIDDLES_DATA.find(r => r.id === 'r4-3').opts = ['Chữ Mai', 'Chữ Sen', 'Chữ Cúc', 'Chữ Lan'];
window.RIDDLES_DATA.find(r => r.id === 'r4-3').ans = 0;
window.RIDDLES_DATA.find(r => r.id === 'r4-3').hint = 'Hoa nở vào dịp Tết ở miền Nam!';
window.RIDDLES_DATA.find(r => r.id === 'r4-3').explain = 'Chữ MAI: Hoa mai • thêm huyền thành MÀI (mài dao) • thêm sắc thành MÁI (mái nhà)!';

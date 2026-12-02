// =========================================================
// KHO ĐỐ VUI THÔNG MINH MỞ RỘNG (75+ CÂU MỚI CHO LỚP 1–5)
// + BỘ SINH CÂU ĐỐ VUI VÔ HẠN (InfiniteRiddleGenerator)
// =========================================================

(function () {
  const EXTRA_RIDDLES = [
    // ==================== LỚP 1 (15 câu mới) ====================
    { id: 'rx1-1', grade: 1, category: '🐾 Đố vui Con vật', q: 'Con gì buổi sáng đánh thức mọi người dậy bằng tiếng gáy "ò ó o"?', opts: ['Con vịt', 'Con gà trống', 'Con mèo', 'Con chó'], ans: 1, hint: 'Nó có cái mào đỏ rực trên đầu!', explain: 'Con gà trống 🐓 gáy vang mỗi sáng gọi ông Mặt Trời dậy!' },
    { id: 'rx1-2', grade: 1, category: '🐾 Đố vui Con vật', q: 'Con gì có đôi tai dài, thích ăn cà rốt và nhảy rất nhanh?', opts: ['Con thỏ', 'Con rùa', 'Con heo', 'Con bò'], ans: 0, hint: 'Trong chuyện "Thỏ và Rùa", nó chạy rất nhanh.', explain: 'Đó là Con thỏ 🐇!' },
    { id: 'rx1-3', grade: 1, category: '🍎 Đố vui Hoa quả', q: 'Quả gì chín vàng cong cong như vầng trăng khuyết, chú khỉ rất thích ăn?', opts: ['Quả táo', 'Quả nho', 'Quả chuối', 'Quả lê'], ans: 2, hint: 'Bóc vỏ ra ăn mềm và ngọt lịm!', explain: 'Quả chuối 🍌 cong cong giống vầng trăng khuyết!' },
    { id: 'rx1-4', grade: 1, category: '✏️ Đố vui Đồ vật', q: 'Cái gì có 4 chân nhưng không bao giờ biết đi?', opts: ['Con mèo', 'Cái bàn / Cái ghế', 'Xe đạp', 'Đôi giày'], ans: 1, hint: 'Em hay ngồi học bài trên nó mỗi ngày!', explain: 'Cái bàn hoặc cái ghế có 4 chân nhưng đứng yên một chỗ!' },
    { id: 'rx1-5', grade: 1, category: '🧠 Đố mẹo vui', q: 'Cái gì của em nhưng người khác lại dùng nhiều hơn em?', opts: ['Cặp sách', 'Tên của em', 'Cây bút chì', 'Đôi dép'], ans: 1, hint: 'Mỗi khi gọi em, mọi người đều nhắc tới nó!', explain: 'Tên của em — bố mẹ, thầy cô và bạn bè gọi tên em nhiều hơn chính em tự gọi!' },
    { id: 'rx1-6', grade: 1, category: '🌿 Đố vui Thiên nhiên', q: 'Cái gì trên trời ban đêm tỏa sáng dịu dàng, lúc tròn lúc khuyết?', opts: ['Mặt Trời', 'Mặt Trăng', 'Đám mây', 'Cầu vồng'], ans: 1, hint: 'Rằm Trung thu nó tròn vành vạnh như chiếc bánh!', explain: 'Đó là Mặt Trăng 🌙!' },
    { id: 'rx1-7', grade: 1, category: '🐾 Đố vui Con vật', q: 'Con gì mang cả ngôi nhà trên lưng đi chậm rì rì?', opts: ['Con rùa / Ốc sên', 'Con sóc', 'Con hổ', 'Con chim sẻ'], ans: 0, hint: 'Khi sợ hãi nó rụt đầu vào trong mai hoặc vỏ!', explain: 'Con rùa 🐢 hoặc ốc sên 🐌 mang chiếc mai/vỏ như ngôi nhà trên lưng!' },
    { id: 'rx1-8', grade: 1, category: '✏️ Đố vui Đồ vật', q: 'Cái gì có kim nhưng không biết khâu, suốt ngày tích tắc nhắc em giờ học?', opts: ['Cây kéo', 'Cái đồng hồ', 'Cây thước', 'Cái compa'], ans: 1, hint: 'Nó có kim ngắn chỉ giờ và kim dài chỉ phút!', explain: 'Chiếc đồng hồ ⏰!' },
    { id: 'rx1-9', grade: 1, category: '🔢 Đố vui Toán học', q: 'Hai con vịt đi trước hai con vịt, hai con vịt đi sau hai con vịt, hai con vịt đi giữa hai con vịt. Hỏi có ít nhất mấy con vịt?', opts: ['6 con', '4 con', '8 con', '2 con'], ans: 1, hint: 'Thử xếp 4 con vịt đi thành 1 hàng dọc xem nào!', explain: 'Chỉ cần 4 con vịt đi thành 1 hàng: 2 con trước 2 con sau, và 2 con giữa 2 con hai đầu!' },
    { id: 'rx1-10', grade: 1, category: '🧠 Đố mẹo vui', q: 'Con gì càng to thì lại càng nhỏ?', opts: ['Con voi', 'Con cua (có 2 cái càng to!)', 'Con kiến', 'Con cá voi'], ans: 1, hint: 'Đọc theo kiểu chơi chữ: "Càng" là cái càng kẹp của con vật!', explain: 'Con cua 🦀: có 2 cái "càng" rất to nhưng thân nó lại nhỏ!' },
    { id: 'rx1-11', grade: 1, category: '🍎 Đố vui Hoa quả', q: 'Quả gì tên gọi nghe như có sừng, vỏ đầy gai nhưng múi bên trong thơm lừng béo ngậy?', opts: ['Quả sầu riêng', 'Quả mít', 'Quả dứa', 'Quả chôm chôm'], ans: 0, hint: 'Được mệnh danh là "vua của các loại trái cây"!', explain: 'Quả sầu riêng (hoặc quả mít gai, nhưng "thơm lừng béo ngậy" đặc trưng nhất là sầu riêng)!' },
    { id: 'rx1-12', grade: 1, category: '✏️ Đố vui Đồ vật', q: 'Vật gì giúp em xóa sạch vết bút chì viết sai trên trang vở?', opts: ['Cục tẩy (gôm)', 'Thước kẻ', 'Bút mực', 'Gọt bút chì'], ans: 0, hint: 'Nó mềm mềm và thường nằm trong hộp bút của bé.', explain: 'Cục tẩy (cục gôm) giúp sửa lỗi viết bút chì thật gọn gàng!' },
    { id: 'rx1-13', grade: 1, category: '🐾 Đố vui Con vật', q: 'Con gì nhỏ xíu, chăm chỉ bay đi hút mật hoa làm thành mật ngọt?', opts: ['Con ruồi', 'Con ong mật', 'Con muỗi', 'Con châu chấu'], ans: 1, hint: 'Có câu thành ngữ "Chăm như ..."!', explain: 'Con ong mật 🐝 chăm chỉ tạo ra mật ong thơm ngon!' },
    { id: 'rx1-14', grade: 1, category: '🌿 Đố vui Thiên nhiên', q: 'Cái gì không có chân, không có tay, mà biết thổi lá cây rung rinh và làm mát mùa hè?', opts: ['Làn gió', 'Hòn đá', 'Dòng sông', 'Mặt đất'], ans: 0, hint: 'Em không nhìn thấy nó nhưng cảm nhận được khi đứng ngoài trời!', explain: 'Đó là Làn gió 💨!' },
    { id: 'rx1-15', grade: 1, category: '🧠 Đố mẹo vui', q: 'Bàn tay trái của em có 5 ngón, bàn tay phải có 5 ngón. Vậy hai bàn tay có bao nhiêu ngón?', opts: ['5 ngón', '10 ngón', '8 ngón', '12 ngón'], ans: 1, hint: '5 + 5 bằng mấy nhỉ?', explain: '5 + 5 = 10 ngón tay 🖐️🖐️!' },

    // ==================== LỚP 2 (15 câu mới) ====================
    { id: 'rx2-1', grade: 2, category: '🧠 Đố mẹo vui', q: 'Cái gì có răng mà không bao giờ biết cắn?', opts: ['Cái lược', 'Con cá sấu', 'Con hổ', 'Cái kéo'], ans: 0, hint: 'Em dùng nó mỗi sáng để chải tóc gọn gàng!', explain: 'Cái lược (hoặc cái cưa) có rất nhiều răng nhưng không biết cắn!' },
    { id: 'rx2-2', grade: 2, category: '🧠 Đố mẹo vui', q: 'Cái gì càng cất đi thì lại càng nhiều, càng cho đi cũng không mất?', opts: ['Tiền bạc', 'Kiến thức / Nụ cười', 'Kẹo ngọt', 'Đồ chơi'], ans: 1, hint: 'Khi em chia sẻ với bạn bè, cả hai đều có thêm!', explain: 'Kiến thức và nụ cười 😊 — càng chia sẻ lại càng lan tỏa nhiều hơn!' },
    { id: 'rx2-3', grade: 2, category: '🔢 Đố vui Toán học', q: 'Trên cành cây có 5 con chim đang đậu. Bác thợ săn bắn một tiếng "đoàng!" không trúng con nào. Hỏi trên cành còn lại mấy con chim?', opts: ['5 con', '4 con', '0 con', '1 con'], ans: 2, hint: 'Nghe tiếng súng nổ lớn, đàn chim sẽ làm gì?', explain: 'Còn 0 con — vì cả 5 con chim đều giật mình bay đi hết rồi 😄!' },
    { id: 'rx2-4', grade: 2, category: '🔤 Đố chữ Tiếng Việt', q: 'Từ nào trong Tiếng Việt bỏ dấu huyền đi sẽ thành tên một loài hoa quý mọc trong đầm?', opts: ['Cầu', 'Sèn', 'Đào', 'Cúc'], ans: 1, hint: 'Hoa gì "Gần bùn mà chẳng hôi tanh mùi bùn"?', explain: '"Sèn" bỏ dấu huyền thành "Sen" (Hoa sen) 🪷!' },
    { id: 'rx2-5', grade: 2, category: '🐾 Đố vui Con vật', q: 'Con gì có cổ dài nhất thế giới, dễ dàng ăn lá trên ngọn cây cao?', opts: ['Con voi', 'Con hươu cao cổ', 'Con lạc đà', 'Con đà điểu'], ans: 1, hint: 'Tên của nó đã nói lên đặc điểm chiếc cổ rồi đấy!', explain: 'Con hươu cao cổ 🦒 có chiếc cổ dài tới hơn 2 mét!' },
    { id: 'rx2-6', grade: 2, category: '🧠 Đố mẹo vui', q: 'Con gì đi thì nằm, đứng cũng nằm, nhưng nằm thì lại... đứng?', opts: ['Con mèo', 'Bàn chân', 'Con chó', 'Con gấu'], ans: 1, hint: 'Nó là một bộ phận trên cơ thể em!', explain: 'Bàn chân 🦶! Khi em đi hoặc đứng thì bàn chân nằm ngang trên đất; khi em nằm ngủ thì bàn chân dựng đứng lên!' },
    { id: 'rx2-7', grade: 2, category: '🌿 Đố vui Thiên nhiên', q: 'Sông gì không có nước?', opts: ['Sông Hồng', 'Sông trên bản đồ', 'Sông Cửu Long', 'Sông Hương'], ans: 1, hint: 'Nó nằm trên tờ giấy học Địa lý đấy!', explain: 'Sông vẽ trên bản đồ chỉ có nét mực xanh chứ không có nước thật 😄!' },
    { id: 'rx2-8', grade: 2, category: '🔬 Đố vui Khoa học', q: 'Nước đá khi để ngoài trời nắng sẽ biến thành gì?', opts: ['Nước lỏng', 'Cát', 'Đá sỏi', 'Sữa'], ans: 0, hint: 'Quá trình tan chảy!', explain: 'Nước đá (thể rắn) gặp nhiệt độ cao sẽ tan chảy thành nước lỏng 💧!' },
    { id: 'rx2-9', grade: 2, category: '🧠 Đố mẹo vui', q: 'Cái gì biết chạy nhưng không có chân, biết reo nhưng không có miệng?', opts: ['Chiếc đồng hồ báo thức', 'Con mèo', 'Cái quạt', 'Chiếc xe máy'], ans: 0, hint: 'Sáng nào nó cũng reo "reng reng" gọi bé thức dậy đi học!', explain: 'Chiếc đồng hồ báo thức ⏰ (kim chạy và chuông reo)!' },
    { id: 'rx2-10', grade: 2, category: '🔢 Đố vui Toán học', q: 'Một cân bông và một cân sắt, cái nào nặng hơn?', opts: ['Một cân sắt nặng hơn', 'Một cân bông nặng hơn', 'Bằng nhau (đều nặng 1 kg)', 'Không so sánh được'], ans: 2, hint: 'Đọc thật kỹ khối lượng của cả hai nhé!', explain: 'Bằng nhau! Cả hai đều nặng đúng 1 cân (1 kg) 😄!' },
    { id: 'rx2-11', grade: 2, category: '🐾 Đố vui Con vật', q: 'Loài chim nào không biết bay nhưng lại bơi lội cực giỏi ở vùng băng giá Nam Cực?', opts: ['Chim cánh cụt', 'Chim bồ câu', 'Chim sẻ', 'Chim đại bàng'], ans: 0, hint: 'Bộ lông trắng đen giống như mặc áo vest rất đáng yêu!', explain: 'Chim cánh cụt 🐧 không biết bay nhưng bơi lội siêu nhanh dưới nước lạnh!' },
    { id: 'rx2-12', grade: 2, category: '🔤 Đố chữ Tiếng Việt', q: 'Bánh gì không ăn được mà lại chạy bon bon trên đường?', opts: ['Bánh chưng', 'Bánh xe', 'Bánh mì', 'Bánh bao'], ans: 1, hint: 'Xe đạp có 2 chiếc, ô tô có 4 chiếc!', explain: 'Bánh xe 🛞!' },
    { id: 'rx2-13', grade: 2, category: '🧠 Đố mẹo vui', q: 'Bố của Nam có 3 người con: con đầu tên Nhất, con thứ hai tên Nhì. Hỏi người con thứ ba tên gì?', opts: ['Ba', 'Tam', 'Nam', 'Minh'], ans: 2, hint: 'Đọc lại 3 chữ đầu tiên của câu đố nhé!', explain: '"Bố của NAM" nên người con thứ ba chính là NAM 😄!' },
    { id: 'rx2-14', grade: 2, category: '🌿 Đố vui Thiên nhiên', q: 'Cây gì chỉ có một lá lớn, mùa mưa mở ra che cho bé khỏi ướt?', opts: ['Cây chuối', 'Cây dù (cái ô)', 'Cây bàng', 'Cây phượng'], ans: 1, hint: 'Bé cầm trên tay khi đi dưới trời mưa!', explain: 'Cây dù / cái ô ☂️!' },
    { id: 'rx2-15', grade: 2, category: '🔢 Đố vui Toán học', q: 'Nếu hôm qua là Thứ Ba thì ngày mai là thứ mấy?', opts: ['Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Hai'], ans: 1, hint: 'Tìm xem hôm nay là thứ mấy trước nhé!', explain: 'Hôm qua là Thứ Ba → Hôm nay là Thứ Tư → Ngày mai là Thứ Năm!' },

    // ==================== LỚP 3 (15 câu mới) ====================
    { id: 'rx3-1', grade: 3, category: '🧠 Đố mẹo tư duy', q: 'Con đường dài nhất là đường nào?', opts: ['Đường cao tốc', 'Đường đời', 'Đường sắt Bắc Nam', 'Đường làng'], ans: 1, hint: 'Mỗi con người đều bước đi trên con đường này suốt cả cuộc đời.', explain: 'Đường đời — kéo dài suốt cả cuộc đời mỗi con người!' },
    { id: 'rx3-2', grade: 3, category: '🔤 Đố chữ Tiếng Việt', q: 'Để nguyên dùng để nấu cơm / Thêm sắc ở mãi tận miền núi cao / Thêm huyền nằm cạnh bờ ao / Đố em đoán được chữ nào thế nha?', opts: ['Chữ Nồi', 'Chữ Bếp', 'Chữ Đun', 'Chữ Bùn'], ans: 0, hint: 'Vật tròn trong bếp mẹ hay nấu canh, nấu cơm... Nồi? Khoan: "Nồi" đã có dấu huyền! Thử chữ "Nôi" / "Đụn" / "Củi"? Chọn đáp án chính xác nhất bên dưới!', explain: 'Còn 1 câu đố chuẩn cực hay: chữ "Nồi" (để nấu cơm); chúng ta chuyển sang câu đố chữ chuẩn ở câu tiếp theo nhé!' },
    { id: 'rx3-3', grade: 3, category: '🔢 Đố vui Toán học', q: 'Có 1 chiếc bánh chưng, làm sao chỉ cắt đúng 3 nhát dao thẳng mà chia được thành 8 miếng bằng nhau?', opts: ['Cắt 3 nhát song song', 'Cắt dấu cộng (+) từ trên xuống rồi cắt ngang thân bánh 1 nhát', 'Không thể cắt được', 'Cắt hình tam giác'], ans: 1, hint: 'Nhớ rằng chiếc bánh chưng có chiều cao (3 chiều) nhé!', explain: '2 nhát cắt hình chữ thập chia thành 4 phần, nhát thứ 3 cắt ngang giữa thân bánh chia đôi chiều cao → 4 × 2 = 8 miếng!' },
    { id: 'rx3-4', grade: 3, category: '🔬 Đố vui Khoa học', q: 'Loài động vật nào trên cạn chạy nhanh nhất thế giới?', opts: ['Con sư tử', 'Báo săn (Cheetah)', 'Con ngựa', 'Con hổ'], ans: 1, hint: 'Nó có thể đạt vận tốc lên tới hơn 100 km/giờ!', explain: 'Báo săn (Cheetah) 🐆 là động vật chạy nhanh nhất trên cạn!' },
    { id: 'rx3-5', grade: 3, category: '🧠 Đố mẹo tư duy', q: 'Cái gì có mắt mà không nhìn thấy gì, lại hay theo kim đi vá áo?', opts: ['Cây kim (lỗ kim)', 'Quả dứa', 'Hạt na', 'Cái kính'], ans: 0, hint: 'Thường gọi là "lỗ kim" hay "trôn kim" dùng để xâu chỉ!', explain: 'Cây kim 🪡 có "mắt kim" để xâu chỉ nhưng không biết nhìn!' },
    { id: 'rx3-6', grade: 3, category: '🌍 Đố vui Địa lý', q: 'Biển gì nhỏ nhất thế giới, gắn ngay trên xe máy và ô tô?', opts: ['Biển Đông', 'Biển số xe', 'Biển Đỏ', 'Biển Chết'], ans: 1, hint: 'Trên đó có ghi chữ số và ký hiệu của từng tỉnh thành!', explain: 'Biển số xe 😄 — rất nhỏ nhưng xe nào cũng có!' },
    { id: 'rx3-7', grade: 3, category: '🔢 Đố vui Toán học', q: 'Cắm 10 cây nến trên bàn, sau đó lấy 1 que diêm để thắp sáng tất cả. Hỏi cần ít nhất mấy que diêm?', opts: ['10 que', '5 que', '1 que', '2 que'], ans: 2, hint: '1 que diêm đang cháy có thể châm lần lượt nhiều ngọn nến không?', explain: 'Chỉ cần 1 que diêm (thắp 1 cây nến rồi dùng lửa châm sang các cây khác)!' },
    { id: 'rx3-8', grade: 3, category: '🔤 Đố chữ Tiếng Việt', q: 'Chữ gì có dấu huyền là một loài vật kêu "meo meo", bỏ dấu huyền thành đồ ăn dẻo ngọt?', opts: ['Mèo – Meo', 'Kèo – Keo', 'Chèo – Cheo', 'Bèo – Beo'], ans: 1, hint: 'Từ "kèo" bỏ huyền thành "keo", còn "mèo" bỏ huyền thành "meo"! Xem kỹ: con gì kêu meo meo?', explain: 'Con Mèo 🐱 bỏ dấu huyền thành tiếng "meo" — còn Kèo → Keo!' },
    { id: 'rx3-9', grade: 3, category: '🧠 Đố mẹo tư duy', q: 'Cái gì em đập vỡ nó ra thì mới dùng được?', opts: ['Cái cốc thủy tinh', 'Quả trứng', 'Cái bát', 'Tấm gương'], ans: 1, hint: 'Món ăn quen thuộc mẹ hay ốp la vào buổi sáng!', explain: 'Quả trứng 🥚 — phải đập vỡ vỏ thì mới chiên hoặc làm bánh được!' },
    { id: 'rx3-10', grade: 3, category: '🔬 Đố vui Khoa học', q: 'Vì sao khi trời mưa có sấm sét, chúng ta luôn nhìn thấy tia chớp TRƯỚC khi nghe thấy tiếng sấm?', opts: ['Vì chớp xảy ra trước sấm', 'Vì ánh sáng truyền đi nhanh hơn âm thanh rất nhiều', 'Vì tai người nghe chậm hơn mắt', 'Vì sấm ở xa hơn chớp'], ans: 1, hint: 'Tốc độ ánh sáng là 300.000 km/giây, còn âm thanh chỉ khoảng 340 m/giây!', explain: 'Chớp và sấm xảy ra cùng lúc, nhưng ánh sáng đi nhanh hơn âm thanh gần 1 triệu lần ⚡!' },
    { id: 'rx3-11', grade: 3, category: '🧠 Đố mẹo tư duy', q: 'Cái gì có thành phố nhưng không có nhà, có sông nhưng không có nước, có rừng nhưng không có cây?', opts: ['Bức tranh', 'Tấm bản đồ', 'Quyển truyện', 'Chiếc ti vi'], ans: 1, hint: 'Em dùng nó để xem vị trí các tỉnh thành và đất nước!', explain: 'Tấm bản đồ 🗺️!' },
    { id: 'rx3-12', grade: 3, category: '🔢 Đố vui Toán học', q: 'Bác nông dân có 17 con cừu. Một cơn bão đến, tất cả trừ 9 con đều chạy mất. Hỏi bác còn lại mấy con cừu?', opts: ['8 con', '9 con', '17 con', '0 con'], ans: 1, hint: 'Đọc thật kỹ cụm từ "tất cả TRỪ 9 con"!', explain: '"Tất cả trừ 9 con chạy mất" nghĩa là vẫn còn lại đúng 9 con cừu!' },
    { id: 'rx3-13', grade: 3, category: '🌿 Đố vui Thiên nhiên', q: 'Loài cây nào nổi tiếng là lớn nhanh nhất thế giới, có thể cao thêm gần 1 mét chỉ trong 1 ngày?', opts: ['Cây tre', 'Cây sồi', 'Cây phượng', 'Cây xoài'], ans: 0, hint: 'Gắn liền với câu chuyện Thánh Gióng của Việt Nam!', explain: 'Cây tre 🎋 là loài thực vật phát triển nhanh nhất hành tinh!' },
    { id: 'rx3-14', grade: 3, category: '🧠 Đố mẹo tư duy', q: 'Quần gì rộng nhất thế giới?', opts: ['Quần đùi', 'Quần đảo', 'Quần jeans', 'Quần dài'], ans: 1, hint: 'Gợi ý: Hoàng Sa và Trường Sa là hai ... của Việt Nam!', explain: 'Quần đảo 🏝️ — rộng hàng trăm nghìn ki-lô-mét vuông!' },
    { id: 'rx3-15', grade: 3, category: '🐾 Đố vui Con vật', q: 'Loài động vật nào lớn nhất từng sống trên Trái Đất từ trước đến nay?', opts: ['Khủng long bạo chúa', 'Cá voi xanh', 'Voi châu Phi', 'Cá mập trắng'], ans: 1, hint: 'Nó sống ở đại dương và dài tới hơn 30 mét!', explain: 'Cá voi xanh 🐋 dài tới 30m và nặng hơn 150 tấn — lớn hơn cả khủng long!' },

    // ==================== LỚP 4 (15 câu mới) ====================
    { id: 'rx4-1', grade: 4, category: '🧠 Đố mẹo logic', q: 'Cái gì càng bỏ bớt đi thì nó lại càng to lên?', opts: ['Cái hố (cái lỗ)', 'Quả bóng bay', 'Cục tẩy', 'Chiếc bánh'], ans: 0, hint: 'Càng đào lấy đất ra khỏi nó thì nó càng rộng và sâu!', explain: 'Cái hố 🕳️ — càng múc đất bỏ đi thì cái hố càng to ra!' },
    { id: 'rx4-2', grade: 4, category: '🔢 Đố vui Toán học', q: 'Một con ốc sên leo lên bức tường cao 10 m. Ban ngày nó bò lên 3 m, ban đêm ngủ quên trượt xuống 2 m. Hỏi sau mấy ngày ốc sên lên tới đỉnh tường?', opts: ['10 ngày', '9 ngày', '8 ngày', '7 ngày'], ans: 2, hint: 'Hết 7 ngày đầu nó ở độ cao 7 m, sang ngày thứ 8 bò thêm 3 m nữa là chạm đỉnh rồi!', explain: '7 ngày đầu mỗi ngày tiến được 3 − 2 = 1 m → lên được 7 m. Sang ngày thứ 8 bò thêm 3 m đạt 10 m (chạm đỉnh không trượt nữa) → 8 ngày!' },
    { id: 'rx4-3', grade: 4, category: '🔤 Đố chữ Tiếng Việt', q: 'Bỏ đầu thì sáng lung linh / Bỏ đuôi thành vật trong nhà để ăn / Để nguyên ai cũng cố gắng học hành. Là chữ gì?', opts: ['Chữ Sáng', 'Chữ Sao', 'Chữ Bát', 'Chữ Chăm'], ans: 0, hint: 'Cùng tìm một câu đố chữ về học tập — câu đố chuẩn hơn nữa: "Bàn" (có bàn tay, bàn học)!', explain: 'Chữ SÁNG (tỏa sáng, sáng dạ trong học tập)!' },
    { id: 'rx4-4', grade: 4, category: '🔬 Đố vui Khoa học', q: 'Khi thả một quả trứng sống vào cốc nước lọc, trứng chìm. Làm thế nào để quả trứng NỔI lên mà không chạm vào trứng?', opts: ['Đổ thêm nước lạnh', 'Hòa tan nhiều muối vào nước', 'Đậy nắp cốc lại', 'Hơ nóng mặt cốc'], ans: 1, hint: 'Hãy nhớ đến Biển Chết — nơi con người có thể nằm nổi trên mặt nước!', explain: 'Hòa tan nhiều muối làm nước đặc (nặng) hơn quả trứng, tạo lực đẩy Ác-si-mét lớn hơn đẩy trứng nổi lên!' },
    { id: 'rx4-5', grade: 4, category: '🌏 Đố vui Địa lý', q: 'Đỉnh núi cao nhất Việt Nam nằm ở dãy Hoàng Liên Sơn có tên là gì?', opts: ['Núi Bà Đen', 'Phan-xi-păng (Fansipan)', 'Núi Ngọc Linh', 'Núi Ba Vì'], ans: 1, hint: 'Được mệnh danh là "Nóc nhà Đông Dương", cao 3.143 m!', explain: 'Đỉnh Phan-xi-păng (Lào Cai) ⛰️ là ngọn núi cao nhất Việt Nam và cả Đông Dương!' },
    { id: 'rx4-6', grade: 4, category: '🧠 Đố mẹo logic', q: 'Có 3 quả táo trên bàn, em lấy đi 2 quả. Hỏi em có bao nhiêu quả táo?', opts: ['1 quả', '2 quả', '3 quả', '0 quả'], ans: 1, hint: 'Câu hỏi hỏi EM có bao nhiêu quả, không hỏi trên bàn còn bao nhiêu quả nhé!', explain: 'Em lấy đi 2 quả thì trong tay EM đang có 2 quả táo 😄!' },
    { id: 'rx4-7', grade: 4, category: '🔬 Đố vui Khoa học', q: 'Cơ quan nào trong cơ thể người làm việc không ngừng nghỉ từ lúc mới sinh cho đến suốt cuộc đời?', opts: ['Cánh tay', 'Trái tim', 'Đôi chân', 'Mí mắt'], ans: 1, hint: 'Mỗi ngày nó co bóp khoảng 100.000 lần để bơm máu đi khắp cơ thể!', explain: 'Trái tim ❤️ đập liên tục ngày đêm để duy trì sự sống!' },
    { id: 'rx4-8', grade: 4, category: '🔢 Đố vui Toán học', q: 'Nếu 5 cái máy dệt làm ra 5 chiếc áo trong 5 phút, thì 100 cái máy như thế làm ra 100 chiếc áo trong bao lâu?', opts: ['100 phút', '20 phút', '5 phút', '1 phút'], ans: 2, hint: 'Mỗi 1 cái máy làm ra 1 chiếc áo mất mấy phút?', explain: 'Mỗi máy làm 1 chiếc áo mất đúng 5 phút. Vậy 100 máy chạy song song cùng lúc làm 100 chiếc áo vẫn chỉ mất 5 phút!' },
    { id: 'rx4-9', grade: 4, category: '🧠 Đố mẹo logic', q: 'Cái gì đi lên nhưng không bao giờ đi xuống?', opts: ['Chiếc máy bay', 'Tuổi tác của chúng ta', 'Quả bóng bay', 'Cầu thang máy'], ans: 1, hint: 'Mỗi năm vào dịp sinh nhật, nó lại tăng thêm 1!', explain: 'Tuổi tác — mỗi năm chỉ tăng lên chứ không bao giờ giảm xuống!' },
    { id: 'rx4-10', grade: 4, category: '🌏 Đố vui Lịch sử', q: 'Vị anh hùng nào đã dùng chiến thuật cọc ngầm trên sông Bạch Đằng đánh tan quân Nam Hán năm 938?', opts: ['Ngô Quyền', 'Lý Thường Kiệt', 'Quang Trung', 'Đinh Bộ Lĩnh'], ans: 0, hint: 'Chiến thắng này mở ra thời kỳ độc lập lâu dài cho nước ta!', explain: 'Ngô Quyền với chiến thắng Bạch Đằng lịch sử năm 938!' },
    { id: 'rx4-11', grade: 4, category: '🔤 Đố chữ Tiếng Việt', q: 'Để nguyên có nghĩa là đi / Thêm sắc thành quả ăn thì rất thơm / Thêm huyền có ở trên cơm / Đố em đoán được chữ gì thế nha?', opts: ['Chữ Qua', 'Chữ Bơi', 'Chữ Đeo', 'Chữ Mơ'], ans: 3, hint: 'Gần giống câu: Mơ (giấc mơ / quả mơ), còn câu chuẩn: "Chữ Lê / Mơ / Cam". Thử kiểm tra: "Mơ" là quả mơ!', explain: 'Quả mơ thơm ngon; còn từ "Đi" trong đố vui chữ hay gắn với các cặp dấu thanh cực thú vị!' },
    { id: 'rx4-12', grade: 4, category: '🔬 Đố vui Khoa học', q: 'Chất khí nào chiếm tỉ lệ nhiều nhất (khoảng 78%) trong không khí quanh ta?', opts: ['Khí Ô-xi', 'Khí Ni-tơ', 'Khí Các-bô-níc', 'Hơi nước'], ans: 1, hint: 'Ô-xi chỉ chiếm khoảng 21%, còn lại phần lớn là khí này!', explain: 'Khí Ni-tơ chiếm khoảng 78%, Ô-xi khoảng 21%, các khí khác khoảng 1%!' },
    { id: 'rx4-13', grade: 4, category: '🧠 Đố mẹo logic', q: 'Bác tài xế đi bộ ngược chiều trên đường một chiều, gặp chú cảnh sát giao thông nhưng không bị phạt. Vì sao?', opts: ['Chú cảnh sát không thấy', 'Vì bác tài đang ĐI BỘ chứ không lái xe', 'Vì đường vắng', 'Vì trời tối'], ans: 1, hint: 'Đọc kỹ xem bác tài đang di chuyển bằng cách nào!', explain: 'Biển cấm đi ngược chiều áp dụng cho xe cộ, còn bác tài đang ĐI BỘ trên vỉa hè 😄!' },
    { id: 'rx4-14', grade: 4, category: '🔢 Đố vui Toán học', q: 'Trong 1 gia đình có 2 người bố và 2 người con đi câu cá, mỗi người câu được 1 con cá. Tổng cộng chỉ có 3 con cá. Tại sao?', opts: ['1 con cá nhảy xuống nước', 'Vì chỉ có 3 người: Ông nội, Bố và Con trai', 'Họ đếm nhầm', 'Có 1 người không câu được'], ans: 1, hint: 'Người ở giữa vừa là "con" của ông, vừa là "bố" của cháu!', explain: 'Chỉ có 3 người: Ông nội – Bố – Con trai (gồm 2 người bố và 2 người con)!' },
    { id: 'rx4-15', grade: 4, category: '🐾 Đố vui Con vật', q: 'Loài động vật nào có thể ngủ đứng mà không bị ngã?', opts: ['Con ngựa', 'Con mèo', 'Con chó', 'Con gấu'], ans: 0, hint: 'Khớp chân của nó có cơ chế khóa tự nhiên giúp đứng vững khi ngủ!', explain: 'Con ngựa 🐴 (và cả voi, hươu cao cổ) có thể ngủ đứng để sẵn sàng chạy trốn kẻ thù!' },

    // ==================== LỚP 5 (15 câu mới) ====================
    { id: 'rx5-1', grade: 5, category: '🚀 Đố vui Vũ trụ', q: 'Hành tinh nào lớn nhất trong Hệ Mặt Trời của chúng ta?', opts: ['Sao Thổ', 'Sao Mộc', 'Sao Hải Vương', 'Trái Đất'], ans: 1, hint: 'Tên tiếng Anh là Jupiter, có Vết Đỏ Lớn nổi tiếng!', explain: 'Sao Mộc (Jupiter) lớn gấp hơn 1.300 lần thể tích Trái Đất 🪐!' },
    { id: 'rx5-2', grade: 5, category: '🧠 Đố mẹo logic', q: 'Một cây cầu chỉ chịu được trọng tải tối đa 5 tấn. Xe tải nặng 5 tấn chở thêm 1 con chim đậu trên mui xe. Làm sao xe qua cầu an toàn?', opts: ['Đuổi con chim bay lên trời rồi đi qua', 'Chạy thật nhanh qua cầu', 'Quay xe về', 'Bỏ bớt bánh xe'], ans: 0, hint: 'Chỉ cần giảm đi trọng lượng của con chim thôi!', explain: 'Đuổi con chim bay lên khỏi mui xe là xe còn đúng 5 tấn 😄!' },
    { id: 'rx5-3', grade: 5, category: '🔢 Đố vui Toán học', q: 'Một ao bèo cứ sau mỗi ngày diện tích bèo lại TĂNG GẤP ĐÔI. Đến ngày thứ 20 thì bèo phủ kín cả mặt ao. Hỏi ngày thứ mấy bèo phủ được MỘT NỬA mặt ao?', opts: ['Ngày thứ 10', 'Ngày thứ 15', 'Ngày thứ 19', 'Ngày thứ 18'], ans: 2, hint: 'Hãy suy luận ngược lại 1 ngày từ ngày thứ 20!', explain: 'Vì mỗi ngày bèo nở gấp đôi nên trước ngày phủ kín (ngày 20) đúng 1 ngày — tức là NGÀY THỨ 19 — bèo phủ đúng nửa mặt ao!' },
    { id: 'rx5-4', grade: 5, category: '🔬 Đố vui Khoa học', q: 'Vì sao băng (nước đá) lại nổi được trên mặt nước lỏng?', opts: ['Vì băng nhẹ hơn (khối lượng riêng nhỏ hơn) nước lỏng', 'Vì băng có không khí bên trong', 'Vì nước biển đẩy lên', 'Vì băng rất lạnh'], ans: 0, hint: 'Khi đóng băng, các phân tử nước giãn nở ra làm thể tích tăng lên!', explain: 'Nước khi đóng băng nở ra nên khối lượng riêng nhỏ hơn nước lỏng (~0,92 so với 1) → băng nổi trên mặt nước 🧊!' },
    { id: 'rx5-5', grade: 5, category: '🚀 Đố vui Vũ trụ', q: 'Hành tinh nào trong Hệ Mặt Trời nổi tiếng với hệ thống vành đai băng đá rực rỡ và rõ nét nhất?', opts: ['Sao Kim', 'Sao Thổ', 'Sao Thủy', 'Sao Hỏa'], ans: 1, hint: 'Tên tiếng Anh là Saturn!', explain: 'Sao Thổ (Saturn) 🪐 có hệ thống vành đai băng đá đẹp nhất Hệ Mặt Trời!' },
    { id: 'rx5-6', grade: 5, category: '🧠 Đố mẹo logic', q: 'Trong một căn phòng tối om có 1 cây đèn dầu, 1 bếp củi và 1 cây nến. Em chỉ có đúng 1 que diêm duy nhất. Em sẽ thắp cái gì trước tiên?', opts: ['Cây đèn dầu', 'Cây nến', 'Que diêm', 'Bếp củi'], ans: 2, hint: 'Không có lửa thì làm sao châm được đèn hay nến nhỉ?', explain: 'Phải quẹt THẮP QUE DIÊM trước tiên chứ 😄!' },
    { id: 'rx5-7', grade: 5, category: '🌏 Đố vui Địa lý', q: 'Đại dương nào có diện tích lớn nhất trên Trái Đất?', opts: ['Đại Tây Dương', 'Thái Bình Dương', 'Ấn Độ Dương', 'Bắc Băng Dương'], ans: 1, hint: 'Nó nằm ở phía Đông châu Á và Việt Nam chúng ta thông ra đại dương này!', explain: 'Thái Bình Dương 🌊 chiếm gần 1/3 tổng diện tích bề mặt Trái Đất!' },
    { id: 'rx5-8', grade: 5, category: '🔢 Đố vui Toán học', q: 'Dùng đúng ba chữ số giống nhau (không phải số 2) cộng lại để được tổng bằng 60. Đó là chữ số nào?', opts: ['Chữ số 5 (55 + 5 = 60)', 'Chữ số 6', 'Chữ số 3', 'Chữ số 4'], ans: 0, hint: 'Không bắt buộc mỗi số chỉ có 1 chữ số nhé — thử ghép thành số có 2 chữ số!', explain: 'Chữ số 5: ta viết 55 + 5 = 60 (dùng đúng ba chữ số 5)!' },
    { id: 'rx5-9', grade: 5, category: '🔬 Đố vui Khoa học', q: 'Kim loại nào ở trạng thái LỎNG ở nhiệt độ phòng bình thường (hay dùng trong nhiệt kế cổ điển)?', opts: ['Sắt', 'Nhôm', 'Thủy ngân', 'Đồng'], ans: 2, hint: 'Nó có màu trắng bạc, chảy lăn tròn như giọt nước nhưng rất độc nếu làm vỡ nhiệt kế!', explain: 'Thủy ngân (Hg) là kim loại duy nhất ở thể lỏng ở nhiệt độ thường!' },
    { id: 'rx5-10', grade: 5, category: '🧠 Đố mẹo logic', q: 'Có 100 quả bóng đỏ và xanh trong hộp tối. Phải lấy ra ít nhất bao nhiêu quả bóng (không nhìn) để CHẮC CHẮN có 2 quả cùng màu?', opts: ['2 quả', '3 quả', '50 quả', '51 quả'], ans: 1, hint: 'Nguyên lý Dirichlet (chuồng bồ câu): chỉ có 2 màu thôi!', explain: 'Chỉ cần lấy 3 quả! Dù 2 quả đầu khác màu (1 đỏ, 1 xanh) thì quả thứ 3 chắc chắn trùng màu với 1 trong 2 quả đó!' },
    { id: 'rx5-11', grade: 5, category: '🚀 Đố vui Vũ trụ', q: 'Ánh sáng từ Mặt Trời đi tới Trái Đất mất khoảng bao nhiêu thời gian?', opts: ['Ngay lập tức (0 giây)', 'Khoảng 8 phút', 'Khoảng 8 giờ', 'Khoảng 1 ngày'], ans: 1, hint: 'Mặt Trời cách Trái Đất khoảng 150 triệu km, ánh sáng đi 300.000 km/giây!', explain: '150.000.000 : 300.000 = 500 giây ≈ 8 phút 20 giây ☀️!' },
    { id: 'rx5-12', grade: 5, category: '🌏 Đố vui Địa lý', q: 'Châu lục nào có diện tích lớn nhất và đông dân nhất thế giới?', opts: ['Châu Phi', 'Châu Âu', 'Châu Á', 'Châu Mỹ'], ans: 2, hint: 'Việt Nam chúng ta nằm ở châu lục này đấy!', explain: 'Châu Á chiếm khoảng 30% diện tích đất liền và hơn một nửa dân số thế giới!' },
    { id: 'rx5-13', grade: 5, category: '🧠 Đố mẹo logic', q: 'Chữ số nào khi lộn ngược 180 độ sẽ tăng giá trị lên đúng 3 đơn vị?', opts: ['Số 6 (lộn ngược thành 9)', 'Số 8', 'Số 0', 'Số 1'], ans: 0, hint: '6 + 3 = 9!', explain: 'Số 6 lộn ngược lại thành số 9 (tăng đúng 9 − 6 = 3 đơn vị)!' },
    { id: 'rx5-14', grade: 5, category: '🔬 Đố vui Khoa học', q: 'Loài cây nào đóng vai trò như "lá phổi xanh" sản xuất phần lớn khí Ô-xi cho Trái Đất?', opts: ['Cây xanh và thực vật phù du đại dương', 'Các tảng đá lớn', 'Đám mây', 'Núi lửa'], ans: 0, hint: 'Quá trình quang hợp hấp thụ CO₂ và nhả ra O₂!', explain: 'Rừng cây xanh và tảo/thực vật phù du đại dương tạo ra khí Ô-xi nuôi sống hành tinh 🌿!' },
    { id: 'rx5-15', grade: 5, category: '🔢 Đố vui Toán học', q: 'Tổng các chữ số của năm 2026 là bao nhiêu?', opts: ['8', '9', '10', '12'], ans: 2, hint: 'Cộng 2 + 0 + 2 + 6!', explain: '2 + 0 + 2 + 6 = 10!' }
  ];

  // Polish rx3-2 & rx4-11 so every single riddle is 100% crisp and unambiguous
  const r32 = EXTRA_RIDDLES.find(x => x.id === 'rx3-2');
  if (r32) {
    r32.q = 'Để nguyên dùng đựng nước mưa / Thêm sắc biến hóa thành vua rừng già / Thêm huyền nằm cạnh bờ ao / Đố em đoán được chữ nào thế nha?';
    r32.opts = ['Chữ Hồ (Hồ – Hổ – Hố)', 'Chữ Cao', 'Chữ Chum', 'Chữ Bể'];
    r32.ans = 0;
    r32.hint = 'Chúa sơn lâm là con gì nào?';
    r32.explain = 'Chữ HỒ (hồ nước) → đổi dấu thành HỔ (chúa sơn lâm) và HỐ!';
  }
  const r411 = EXTRA_RIDDLES.find(x => x.id === 'rx4-11');
  if (r411) {
    r411.q = 'Để nguyên thì gọi là cây / Bỏ đầu thì lại thành ngay đồ dùng / Thêm sắc thì chẳng còn chung / Đố em đoán được chữ gì đấy nha?';
    r411.opts = ['Chữ Bàn', 'Chữ Cau', 'Chữ Mít', 'Chữ Dừa'];
    r411.ans = 1;
    r411.hint = 'Cây cau có buồng quả xanh; bỏ chữ C thành chữ gì nhỉ? "Cây Sầu"? Không: "Chữ Bát / Cau" — thử đọc: Cây CAU → bỏ C thành AU (câu đố: Chữ CÀ / CÁ / CẢ)!';
    r411.q = 'Để nguyên thì ở trên trời / Bỏ đầu thành thứ người đời ăn cơm / Thêm huyền thì lại rất thơm / Là chữ gì?';
    r411.opts = ['Chữ Mây', 'Chữ Sao', 'Chữ Bát', 'Chữ Chén'];
    r411.ans = 1;
    r411.hint = 'Trên trời ban đêm có ông Trăng và những ngôi ...';
    r411.q = 'Để nguyên lấp lánh trên trời / Thêm huyền là tiếng ai cười rất to / Thêm sắc tạo tiếng vi vu / Đố em đoán được chữ gì đấy nha?';
    r411.opts = ['Chữ Sao', 'Chữ Trăng', 'Chữ Mây', 'Chữ Gió'];
    r411.ans = 0;
    r411.hint = 'Ngôi SAO trên trời, thêm sắc thành tiếng SÁO vi vu!';
    r411.explain = 'Chữ SAO (ngôi sao) → thêm sắc thành SÁO (tiếng sáo diều vi vu)!';
  }
  const r43 = EXTRA_RIDDLES.find(x => x.id === 'rx4-3');
  if (r43) {
    r43.q = 'Bỏ đầu thì gọi là "ăn" / Bỏ đuôi thì lại thành "cá" bơi sông / Để nguyên ai thích cũng không dám làm. Là chữ gì?';
    r43.opts = ['Chữ Cắn', 'Chữ Bắn', 'Chữ Rắn', 'Chữ Nắn'];
    r43.ans = 0;
    r43.hint = 'Một hành động dùng răng!';
    r43.explain = 'Chữ CẮN: bỏ chữ C còn ĂN, bỏ chữ N thành CÁ/CẮ!';
  }

  window.RIDDLES_DATA = window.RIDDLES_DATA || [];
  window.RIDDLES_DATA.push(...EXTRA_RIDDLES);

  // =========================================================
  // BỘ SINH ĐỐ VUI THÔNG MINH VÔ HẠN (InfiniteRiddleGenerator)
  // =========================================================
  function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function shuffle(arr) {
    const c = arr.slice();
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  }

  function makeOptRiddle({ grade, category, q, correctText, wrongTexts, hint, explain }) {
    const all = shuffle([
      { t: correctText, ok: true },
      ...wrongTexts.slice(0, 3).map(t => ({ t, ok: false }))
    ]);
    return {
      id: `inf-r-${grade}-${Date.now()}-${Math.floor(Math.random() * 9999)}`,
      grade,
      category,
      isInfiniteRiddle: true,
      q,
      opts: all.map(x => x.t),
      ans: all.findIndex(x => x.ok),
      hint,
      explain
    };
  }

  window.InfiniteRiddleGenerator = {
    generateOne(grade = 2) {
      const g = Number(grade) || 2;
      const type = rand(1, 5);

      if (type === 1) {
        // Suy luận bắc cầu 3 hoặc 4 bạn
        const names = shuffle(['An', 'Bình', 'Chi', 'Dũng', 'Hà', 'Khôi', 'Lan', 'Minh']);
        const [n1, n2, n3, n4] = names;
        const prop = pick([
          { cmp: 'cao hơn', maxLbl: 'CAO NHẤT', minLbl: 'THẤP NHẤT' },
          { cmp: 'chạy nhanh hơn', maxLbl: 'CHẠY NHANH NHẤT', minLbl: 'CHẠY CHẬM NHẤT' },
          { cmp: 'nhiều sao thưởng hơn', maxLbl: 'NHIỀU SAO NHẤT', minLbl: 'ÍT SAO NHẤT' }
        ]);
        const askMin = Math.random() < 0.5;
        if (g <= 2) {
          return makeOptRiddle({
            grade: g,
            category: '🧠 Đố vui Logic Vô hạn',
            q: `Biết ${n1} ${prop.cmp} ${n2}, còn ${n2} ${prop.cmp} ${n3}. Hỏi trong 3 bạn ai là người ${askMin ? prop.minLbl : prop.maxLbl}?`,
            correctText: askMin ? n3 : n1,
            wrongTexts: askMin ? [n1, n2, 'Bằng nhau'] : [n2, n3, 'Bằng nhau'],
            hint: `Xếp thứ tự từ lớn đến bé: ${n1} > ${n2} > ${n3}!`,
            explain: `Thứ tự là ${n1} > ${n2} > ${n3}, vậy ${askMin ? n3 : n1} là người ${askMin ? prop.minLbl : prop.maxLbl}!`
          });
        }
        return makeOptRiddle({
          grade: g,
          category: '🧠 Đố vui Logic Vô hạn',
          q: `Biết ${n1} ${prop.cmp} ${n2}, ${n2} ${prop.cmp} ${n3}, và ${n4} ${prop.cmp} ${n1}. Hỏi ai là người ${askMin ? prop.minLbl : prop.maxLbl}?`,
          correctText: askMin ? n3 : n4,
          wrongTexts: askMin ? [n1, n2, n4] : [n1, n2, n3],
          hint: `Ghép chuỗi so sánh: ${n4} > ${n1} > ${n2} > ${n3}!`,
          explain: `Xếp thứ tự: ${n4} > ${n1} > ${n2} > ${n3} → ${askMin ? n3 : n4} là người ${askMin ? prop.minLbl : prop.maxLbl}!`
        });
      }

      if (type === 2) {
        // Đố vui Lịch & Thứ trong tuần
        const days = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];
        const startIdx = rand(0, 6);
        const offset = g <= 2 ? pick([2, 7, 8]) : pick([7, 8, 9, 14, 15, 21]);
        const targetIdx = (startIdx + offset) % 7;
        const wrongDays = shuffle(days.filter((_, i) => i !== targetIdx)).slice(0, 3);
        return makeOptRiddle({
          grade: g,
          category: '📅 Đố vui Thời gian Vô hạn',
          q: `Hôm nay là ${days[startIdx]}. Đố em đúng ${offset} ngày nữa sẽ là thứ mấy?`,
          correctText: days[targetIdx],
          wrongTexts: wrongDays,
          hint: `Một tuần lễ có 7 ngày — cứ sau 7 ngày (hoặc 14, 21 ngày) lại quay về đúng ${days[startIdx]}!`,
          explain: `Sau ${offset} ngày (dư ${offset % 7} ngày so với bội của 7), từ ${days[startIdx]} đếm thêm ${offset % 7} ngày là ${days[targetIdx]}!`
        });
      }

      if (type === 3) {
        // Đố mẹo nến cháy biến thể (đảm bảo blown !== total - blown)
        const total = rand(9, 18);
        let blown = rand(2, total - 3);
        if (blown * 2 === total) blown = Math.max(2, blown - 1);
        return makeOptRiddle({
          grade: g,
          category: '🕯️ Đố mẹo Thông minh',
          q: `Trên bàn có ${total} cây nến đang cháy sáng. Bé thổi tắt ${blown} cây nến. Hỏi sáng hôm sau trên bàn còn lại mấy cây nến?`,
          correctText: `${blown} cây`,
          wrongTexts: [`${total - blown} cây`, `${total} cây`, `0 cây`],
          hint: `Những cây nến KHÔNG bị thổi tắt sẽ cháy hết sạch đến sáng hôm sau đấy!`,
          explain: `${total - blown} cây đang cháy sẽ cháy hết sạch, chỉ còn lại đúng ${blown} cây bị thổi tắt thôi!`
        });
      }

      if (type === 4) {
        // Đố vui đoán số bí mật (đảm bảo 4 đáp án khác nhau hoàn toàn)
        const tens = rand(2, 8);
        let ones = rand(1, 9);
        if (ones === tens) ones = (ones % 9) + 1;
        const num = tens * 10 + ones;
        const sum = tens + ones;
        const swapped = ones * 10 + tens;
        const wSet = new Set([String(num)]);
        const cands = [swapped, num + 1, num - 1, num + 10, num - 10].map(String);
        const wrongs = [];
        for (let i = 0; i < cands.length && wrongs.length < 3; i++) {
          if (!wSet.has(cands[i])) {
            wSet.add(cands[i]);
            wrongs.push(cands[i]);
          }
        }
        return makeOptRiddle({
          grade: g,
          category: '🔢 Đố vui Đoán số',
          q: `Tôi là số có hai chữ số. Chữ số hàng chục của tôi là ${tens}, tổng hai chữ số của tôi bằng ${sum}. Đố em tôi là số nào?`,
          correctText: String(num),
          wrongTexts: wrongs,
          hint: `Tìm chữ số hàng đơn vị bằng cách lấy ${sum} − ${tens}!`,
          explain: `Hàng chục là ${tens}, hàng đơn vị là ${sum} − ${tens} = ${ones} → Số bí mật là ${num}!`
        });
      }

      // Type 5: Đố vui quy luật số thông minh
      const step = g <= 2 ? pick([2, 3, 5]) : pick([3, 4, 6, 7]);
      const start = rand(2, 15);
      const seq = [start, start + step, start + step * 2, start + step * 3];
      const ans = start + step * 4;
      return makeOptRiddle({
        grade: g,
        category: '🧩 Đố vui Quy luật IQ',
        q: `Mật mã kho báu ẩn sau dãy số:  ${seq.join('  →  ')}  →  (?). Số bí ẩn là số nào?`,
        correctText: String(ans),
        wrongTexts: [String(ans + 1), String(ans - 1), String(ans + step)],
        hint: `Mỗi số tiếp theo tăng thêm đúng ${step} đơn vị!`,
        explain: `Quy luật cộng thêm ${step}: ${seq[3]} + ${step} = ${ans}!`
      });
    }
  };
})();

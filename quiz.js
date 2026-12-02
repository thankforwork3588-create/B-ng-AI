/**
 * Ngân hàng 45 câu hỏi trắc nghiệm môn Điện Điều Khiển Động Cơ
 * Bao quát toàn bộ 19 trang tài liệu + Engine Ôn tập & Thi thử
 */

const QUESTION_BANK = [
  // ======================== CHỦ ĐỀ 1: ĐO KIỂM & LỖI MẠCH ĐIỆN (7 câu) ========================
  {
    id: 1,
    topic: "Đo kiểm & Lỗi mạch điện",
    pageRef: "Trang 1",
    question: "Khi dùng đồng hồ VOM đo thông mạch một đoạn dây dẫn hoặc tiếp điểm công tắc, giá trị điện trở tiêu chuẩn được xem là thông mạch tốt là bao nhiêu?",
    options: [
      "R < 1 Ω (xấp xỉ 0 Ω)",
      "R từ 10 Ω đến 50 Ω",
      "R = 100 Ω",
      "R = ∞ (vô cùng)"
    ],
    answer: 0,
    steps: [
      "Bước 1: Chức năng đo thông mạch của VOM kiểm tra xem dòng điện có đi qua được dây dẫn hay không bằng cách đo điện trở R.",
      "Bước 2: Dây dẫn hoặc tiếp điểm đóng tốt có điện trở rất nhỏ, gần bằng 0 Ω (quy chuẩn R < 1 Ω).",
      "Bước 3: Nếu R = ∞ là hở mạch (đứt dây); nếu R tăng vài Ω đến vài chục Ω là tiếp xúc kém."
    ]
  },
  {
    id: 2,
    topic: "Đo kiểm & Lỗi mạch điện",
    pageRef: "Trang 1",
    question: "Trên mạch bóng đèn mắc nối tiếp với công tắc K (từ +12V qua đoạn 1 → công tắc a-b → đoạn 2 → điểm c trước đèn → bóng đèn → điểm d sau đèn → đoạn 3 → mass sườn). Khi đóng công tắc K nhưng đèn không sáng, đo điện áp tại điểm d thấy 12V. Kết luận hư hỏng nằm ở đâu?",
    options: [
      "Đứt dây đoạn 1 (trước công tắc)",
      "Hư công tắc K (tiếp điểm a-b không đóng)",
      "Đứt dây đoạn 3 (nhánh mass sau bóng đèn)",
      "Chạm mass tại điểm c"
    ],
    answer: 2,
    steps: [
      "Bước 1: Áp dụng quy tắc vàng: từ vị trí hở mạch trở về cực dương (+) luôn mang điện áp dương 12V; trở về mass sẽ là 0V.",
      "Bước 2: Đo tại điểm d (nằm phía sau bóng đèn) vẫn có 12V, chứng tỏ dòng điện đã đi từ nguồn qua đoạn 1, công tắc, đoạn 2 và dây tóc bóng đèn tới được d.",
      "Bước 3: Vì mạch hở phía sau d không thoát về mass được nên không có dòng chạy qua đèn → đứt dây đoạn 3."
    ]
  },
  {
    id: 3,
    topic: "Đo kiểm & Lỗi mạch điện",
    pageRef: "Trang 1",
    question: "Cũng trên sơ đồ mạch bóng đèn ở câu trên, khi đóng công tắc K mà đèn không sáng: đo điện áp tại điểm c (trước đèn) được 0V, sau đó đo tại điểm b (ngay sau công tắc) được 12V. Hư hỏng xảy ra ở đoạn nào?",
    options: [
      "Đứt dây đoạn 1 (từ ắc quy đến công tắc)",
      "Đứt dây đoạn 2 (từ sau công tắc b đến điểm c)",
      "Đứt dây đoạn 3 (từ sau đèn d về mass)",
      "Cháy bóng đèn"
    ],
    answer: 1,
    steps: [
      "Bước 1: Tại điểm c đo được 0V → vị trí hở mạch nằm ở phía nguồn trước điểm c (tức đoạn 1, công tắc hoặc đoạn 2).",
      "Bước 2: Đo lùi về điểm b (sau công tắc) thấy có 12V → nguồn đã đi qua đoạn 1 và công tắc K bình thường.",
      "Bước 3: Suy ra mạch bị hở giữa điểm b và điểm c → đứt dây đoạn 2."
    ]
  },
  {
    id: 4,
    topic: "Đo kiểm & Lỗi mạch điện",
    pageRef: "Trang 1",
    question: "Cho mạch gồm nguồn 12V nối tiếp khóa K, đèn 1 (R1 = 8 Ω) và đèn 2 (R2 = 4 Ω). Khi khóa K đóng, cường độ dòng điện trong mạch và rơi áp trên hai bóng đèn lần lượt là bao nhiêu?",
    options: [
      "I = 1,5 A; U_R1 = 8 V; U_R2 = 4 V",
      "I = 1 A; U_R1 = 4 V; U_R2 = 8 V",
      "I = 1 A; U_R1 = 8 V; U_R2 = 4 V",
      "I = 2 A; U_R1 = 6 V; U_R2 = 6 V"
    ],
    answer: 2,
    steps: [
      "Bước 1: Hai đèn mắc nối tiếp nên điện trở tương đương R_tđ = R1 + R2 = 8 + 4 = 12 Ω.",
      "Bước 2: Cường độ dòng điện mạch chính I = U_tđ / R_tđ = 12 / 12 = 1 A (I1 = I2 = 1 A).",
      "Bước 3: Rơi áp đèn 1: U_R1 = I · R1 = 1 · 8 = 8 V. Rơi áp đèn 2: U_R2 = I · R2 = 1 · 4 = 4 V."
    ]
  },
  {
    id: 5,
    topic: "Đo kiểm & Lỗi mạch điện",
    pageRef: "Trang 1",
    question: "Với mạch 2 bóng đèn nối tiếp ở câu trên (nguồn 12V, R1 = 8 Ω, R2 = 4 Ω), nếu khóa K đang mở thì hiệu điện thế đo giữa 2 đầu bóng đèn 1 (U_R1) bằng bao nhiêu?",
    options: [
      "12 V",
      "8 V",
      "4 V",
      "0 V"
    ],
    answer: 3,
    steps: [
      "Bước 1: Khi khóa K mở, mạch hở nên cường độ dòng điện chạy qua hai bóng đèn bằng 0 (I = 0 A).",
      "Bước 2: Áp dụng định luật Ôm trên từng bóng đèn: U_R1 = I · R1 = 0 · 8 = 0 V và U_R2 = 0 · 4 = 0 V.",
      "Bước 3: Vì vậy hiệu điện thế giữa 2 đầu bóng đèn bằng 0 V (toàn bộ 12 V rơi trên 2 đầu khóa K đang mở)."
    ]
  },
  {
    id: 6,
    topic: "Đo kiểm & Lỗi mạch điện",
    pageRef: "Trang 1 – 2",
    question: "Khi tiếp điểm công tắc K bị oxy hóa (tiếp xúc kém) tạo ra điện trở phụ R = 3 Ω nối tiếp với bóng đèn đang sáng, hiện tượng gì xảy ra trên mạch?",
    options: [
      "Cầu chì bị đứt ngay lập tức do ngắn mạch",
      "Xuất hiện sụt áp tại tiếp điểm kém (mất áp tại K), làm điện áp cấp cho bóng đèn giảm và đèn sáng mờ",
      "Điện áp trên bóng đèn tăng vọt lên trên 12 V",
      "Dòng điện qua mạch tăng lên vô cùng"
    ],
    answer: 1,
    steps: [
      "Bước 1: Tiếp xúc kém thuộc lỗi 'Điện trở tăng bất thường' trên đường dẫn dòng.",
      "Bước 2: Điện trở phụ R tại tiếp điểm K tiêu thụ một phần điện áp (U_K = I · R_tiếp_điểm, ví dụ 3 V) thay vì bằng 0 V như tiếp điểm tốt.",
      "Bước 3: Tổng điện áp nguồn 12V không đổi nên điện áp còn lại trên bóng đèn bị giảm xuống → đèn sáng yếu / mờ."
    ]
  },
  {
    id: 7,
    topic: "Đo kiểm & Lỗi mạch điện",
    pageRef: "Trang 2",
    question: "Trong mạch cảm biến 2 dây về ECU (nguồn 5V qua điện trở kéo lên R1 tới điểm a trên dây 1 → qua R2 cảm biến → điểm b trên dây 2 → mass ECU). Nếu đo VOM thấy U_a = 5V (bình thường phải nhỏ hơn 5V), nguyên nhân là gì?",
    options: [
      "Dây 1 bị chạm dương 12V bên ngoài",
      "Dây 1 bị chạm mass",
      "Đứt dây 2 (hở mạch nhánh mass sau điểm a)",
      "R1 bên trong ECU bị đứt"
    ],
    answer: 2,
    steps: [
      "Bước 1: Nguồn cấp trong mạch ECU là 5V đi qua điện trở R1 ra điểm a.",
      "Bước 2: Bình thường có dòng chạy qua R1 → R2 → dây 2 → mass nên có sụt áp trên R1 làm U_a < 5V.",
      "Bước 3: Khi đo U_a = 5V chứng tỏ không có dòng chạy qua R1 (không sụt áp trên R1) → mạch bị hở phía sau a, cụ thể là đứt dây 2 (nếu U_a = 12V mới là chạm dương 1; nếu U_a = 0V là đứt dây 1 hoặc chạm mass)."
    ]
  },

  // ======================== CHỦ ĐỀ 2: RƠ-LE & LINH KIỆN BÁN DẪN (6 câu) ========================
  {
    id: 8,
    topic: "Rơ-le & Linh kiện bán dẫn",
    pageRef: "Trang 4",
    question: "Khi đo nguội bằng VOM (không cấp điện) để phân biệt các chân của một rơ-le 4 chân, kết quả đo nào giúp xác định cặp chân cuộn dây và cặp chân tiếp điểm thường mở?",
    options: [
      "Cặp R = 0 Ω là cuộn dây; cặp R = ∞ là tiếp điểm",
      "Cặp có điện trở xác định (R = a, vài chục Ω) là cuộn dây; cặp R = ∞ là tiếp điểm thường mở",
      "Cả hai cặp đều có điện trở R = ∞",
      "Cả hai cặp đều có điện trở R = 0 Ω"
    ],
    answer: 1,
    steps: [
      "Bước 1: Cuộn dây rơ-le là dây đồng quấn nhiều vòng nên luôn có một giá trị điện trở xác định (R = a > 0 Ω).",
      "Bước 2: Tiếp điểm thường mở (NO) khi chưa cấp điện ở trạng thái hở mạch hoàn toàn nên đo thấy R = ∞.",
      "Bước 3: Khi cấp điện 12V vào cặp cuộn dây, cặp tiếp điểm thường mở sẽ đóng lại (R → 0 Ω)."
    ]
  },
  {
    id: 9,
    topic: "Rơ-le & Linh kiện bán dẫn",
    pageRef: "Trang 4",
    question: "Quy trình đúng để xác định chính xác chân chung (3 - COM), chân thường đóng (4 - NC) và chân thường mở (5 - NO) trên rơ-le 5 chân (biết 1-2 là cuộn dây) là gì?",
    options: [
      "Đo lúc chưa cấp điện: cặp thông nhau (R = 0) là (3, 4), chân dư là 5; sau đó cấp điện vào 1-2, chân nào trong cặp (3, 4) thông với chân 5 là chân 3 (COM)",
      "Đo lúc chưa cấp điện: cặp thông nhau là (3, 5), chân dư là 4",
      "Cấp điện vào 1-2 trước, cặp nào không thông là (3, 5)",
      "Không thể phân biệt được chân 3 và chân 4 bằng VOM"
    ],
    answer: 0,
    steps: [
      "Bước 1: Đo thông mạch khi chưa cấp điện: cặp thông sẵn (R = 0 Ω) là chân chung (3) và thường đóng (4). Chân không thông với chân nào là thường mở (5).",
      "Bước 2: Cấp nguồn 12V vào 2 chân cuộn dây (1-2) để rơ-le hút tiếp điểm chuyển từ 4 sang 5.",
      "Bước 3: Đo thông mạch chân 5 với 2 chân (3, 4): chân nào thông với 5 chính là chân chung (3), chân bị hở ra là thường đóng (4)."
    ]
  },
  {
    id: 10,
    topic: "Rơ-le & Linh kiện bán dẫn",
    pageRef: "Trang 3",
    question: "Điểm khác biệt đặc trưng của Đi-ốt Zener so với Đi-ốt chỉnh lưu thông thường là gì?",
    options: [
      "Zener chỉ dẫn điện khi có ánh sáng chiếu vào",
      "Zener cho dòng điện đủ lớn đi qua theo chiều ngược lại (khi đạt ngưỡng điện áp Zener)",
      "Zener hoàn toàn cách điện theo cả hai chiều",
      "Zener biến đổi điện áp một chiều 12V lên 48 kV"
    ],
    answer: 1,
    steps: [
      "Bước 1: Đi-ốt thường chỉ cho dòng đi theo 1 chiều từ Anode (+) sang Cathode (-).",
      "Bước 2: Đi-ốt Zener vẫn dẫn thuận như đi-ốt thường, nhưng được thiết kế để cho dòng điện đủ lớn đi qua theo chiều ngược lại tại một điện áp ổn định (điện áp Zener), dùng để ổn áp hoặc bảo vệ quá áp."
    ]
  },
  {
    id: 11,
    topic: "Rơ-le & Linh kiện bán dẫn",
    pageRef: "Trang 3",
    question: "Trên mạch khuếch đại thuật toán so sánh (OPAM) có 2 ngõ vào U+ và U-, ngõ ra V_out sẽ ở trạng thái nào khi U+ > U- và khi U+ < U-?",
    options: [
      "U+ > U- → ngắt (V_out mức thấp); U+ < U- → dẫn (V_out mức cao)",
      "U+ > U- → dẫn (V_out mức cao); U+ < U- → ngắt (V_out mức thấp)",
      "Luôn xuất ra điện áp cố định 2,5 V bất kể U+ và U-",
      "V_out luôn bằng 0 V trong mọi trường hợp"
    ],
    answer: 1,
    steps: [
      "Bước 1: OPAM làm việc ở chế độ so sánh giữa cực không đảo (+) và cực đảo (-).",
      "Bước 2: Khi điện áp ngõ vào dương lớn hơn ngõ vào âm (U+ > U-) → OPAM dẫn bão hòa → ngõ ra V_out lên mức cao.",
      "Bước 3: Ngược lại, khi U+ < U- → OPAM ngắt → V_out xuống mức thấp (tạo xung vuông)."
    ]
  },
  {
    id: 12,
    topic: "Rơ-le & Linh kiện bán dẫn",
    pageRef: "Trang 4",
    question: "Khi dùng Transistor thay thế cho Rơ-le để đóng ngắt dòng điện cho phụ tải, điều kiện để Transistor NPN và PNP dẫn điện là gì?",
    options: [
      "NPN kích âm (mass) chân B; PNP kích dương 0,7V chân B",
      "Cả NPN và PNP đều cần kích điện áp 12V vào chân C",
      "NPN (mũi tên đi ra) kích dương (0,7V) chân B thì dẫn; PNP (mũi tên đi vào) kích âm (mass) chân B thì dẫn",
      "Transistor không thể thay thế rơ-le trong mạch điện ô tô"
    ],
    answer: 2,
    steps: [
      "Bước 1: Với Transistor NPN (mũi tên cực E hướng ra ngoài), cực B nối chất bán dẫn P nên cần phân cực thuận bằng điện áp dương khoảng 0,7V so với cực E để dẫn dòng từ C sang E.",
      "Bước 2: Với Transistor PNP (mũi tên cực E hướng vào trong), cực B nối chất bán dẫn N nên cần kích âm (mass) ở chân B để dẫn dòng từ E sang C."
    ]
  },
  {
    id: 13,
    topic: "Rơ-le & Linh kiện bán dẫn",
    pageRef: "Trang 2",
    question: "Tại sao trong hệ thống điện ô tô phải dùng rơ-le thay vì nối trực tiếp phụ tải công suất lớn qua công tắc điều khiển trên táp-lô?",
    options: [
      "Vì rơ-le giúp tăng điện áp từ 12V lên 24V cho phụ tải",
      "Để công tắc chỉ phải đóng ngắt dòng điều khiển nhỏ qua cuộn dây rơ-le, tránh dòng tải lớn đi qua làm cháy tiếp điểm công tắc",
      "Vì rơ-le tự tạo ra dòng điện khi ắc quy yếu",
      "Để biến đổi dòng một chiều thành xoay chiều"
    ],
    answer: 1,
    steps: [
      "Bước 1: Nếu không dùng rơ-le, toàn bộ dòng tải lớn (mô-tơ quạt, bơm xăng, đèn pha...) đi thẳng qua tiếp điểm công tắc nhỏ dễ gây phát nhiệt và cháy hỏng công tắc.",
      "Bước 2: Rơ-le tách mạch thành 2 nhánh: mạch điều khiển dòng nhỏ qua cuộn dây và mạch động lực dòng lớn qua tiếp điểm chính chịu tải."
    ]
  },

  // ======================== CHỦ ĐỀ 3: HỆ THỐNG PHUN XĂNG EFI (7 câu) ========================
  {
    id: 14,
    topic: "Hệ thống Phun xăng EFI",
    pageRef: "Trang 5",
    question: "Hệ thống điều khiển động cơ xăng EFI gồm 3 khối cơ bản theo thứ tự xử lý tín hiệu nào sau đây?",
    options: [
      "Đầu ra → Đầu vào → ECU",
      "Đầu vào (Cảm biến) → ECU → Đầu ra (Cơ cấu chấp hành)",
      "ECU → Đầu vào → Đầu ra",
      "Bugi → Cảm biến → ECU"
    ],
    answer: 1,
    steps: [
      "Bước 1: Khối đầu vào là các cảm biến (MAF/MAP, TPS, THW, Oxy, Ne...) thu thập thông số vận hành gửi tín hiệu về ECU.",
      "Bước 2: ECU tính toán lượng phun và góc đánh lửa sớm tối ưu.",
      "Bước 3: Khối đầu ra (kim phun, IC đánh lửa, bơm xăng, mô-tơ bướm ga...) nhận lệnh từ ECU để thực thi."
    ]
  },
  {
    id: 15,
    topic: "Hệ thống Phun xăng EFI",
    pageRef: "Trang 5",
    question: "Theo tỉ lệ hòa khí lý tưởng (14,7 : 1), nếu cảm biến đo gió xác định được khối lượng không khí nạp là m_a, thì khối lượng nhiên liệu phun cơ bản m_f được tính theo công thức nào?",
    options: [
      "m_f = m_a × 14,7",
      "m_f = 14,7 / m_a",
      "m_f = m_a / 14,7",
      "m_f = m_a + 14,7"
    ],
    answer: 2,
    steps: [
      "Bước 1: Tỉ lệ hòa khí lý tưởng giữa không khí và xăng là 14,7 phần khối lượng không khí : 1 phần khối lượng xăng (m_a / m_f = 14,7).",
      "Bước 2: Từ đó suy ra khối lượng nhiên liệu cơ bản cần phun là m_f = m_a / 14,7."
    ]
  },
  {
    id: 16,
    topic: "Hệ thống Phun xăng EFI",
    pageRef: "Trang 5 – 6",
    question: "Trong công thức tỉ lệ phun Q = Q_cb ± Q_hc, những chế độ làm việc nào sau đây làm ECU TĂNG lượng phun hiệu chỉnh (+ Q_hc để làm đậm hòa khí)?",
    options: [
      "Chế độ khởi động (tín hiệu ST), chế độ hâm nóng (T < 80°C) và chế độ tải nặng",
      "Chế độ lao dốc đóng bướm ga ở vòng tua máy cao",
      "Khi cảm biến Oxy báo ít Oxy trong khí thải",
      "Khi nhiệt độ nước làm mát trên 90°C và chạy không tải"
    ],
    answer: 0,
    steps: [
      "Bước 1: Khi khởi động (có tín hiệu ST), xăng khó bay hơi nên ECU phải tăng phun (+ Q_hc).",
      "Bước 2: Khi hâm nóng động cơ (T < 80°C) hoặc ở vùng khí hậu lạnh, mật độ khí cao và máy nguội nên cần làm đậm.",
      "Bước 3: Khi tải nặng (leo dốc/chở nặng: đạp ga lớn nhưng tốc độ động cơ thấp) ECU cũng tăng phun để tăng mô-men."
    ]
  },
  {
    id: 17,
    topic: "Hệ thống Phun xăng EFI",
    pageRef: "Trang 6",
    question: "Trên động cơ EFI, nếu cảm biến tốc độ động cơ (cảm biến vị trí trục khuỷu) bị hư hỏng, ECU sẽ sử dụng cảm biến nào làm dự phòng?",
    options: [
      "Cảm biến nhiệt độ khí nạp (THA)",
      "Cảm biến trục cam",
      "Cảm biến áp suất đường nạp (MAP)",
      "Cảm biến Oxy"
    ],
    answer: 1,
    steps: [
      "Bước 1: Cảm biến trục khuỷu cung cấp tốc độ động cơ (Ne) và vị trí trục khuỷu.",
      "Bước 2: Khi cảm biến trục khuỷu hư hỏng, ECU chuyển sang chế độ dự phòng lấy tín hiệu từ cảm biến trục cam (vốn đồng bộ cơ khí với trục khuỷu theo tỉ số truyền 1:2) để duy trì hoạt động động cơ."
    ]
  },
  {
    id: 18,
    topic: "Hệ thống Phun xăng EFI",
    pageRef: "Trang 6",
    question: "Điều kiện để ECU thực hiện chế độ cắt nhiên liệu (giảm Q_hc đến mức Q = 0) khi xe lao dốc hoặc giảm tốc là gì?",
    options: [
      "Độ mở bướm ga = 100% và tốc độ động cơ Ne thấp",
      "Độ mở bướm ga = 0° (đóng hoàn toàn) và tốc độ động cơ Ne cao",
      "Xe về số '0' (mo) và bướm ga mở nhẹ",
      "Nhiệt độ nước làm mát dưới 40°C"
    ],
    answer: 1,
    steps: [
      "Bước 1: Khi xe lao dốc có cài số, bánh xe kéo động cơ quay nên tốc độ động cơ Ne vẫn cao dù người lái nhả hết chân ga.",
      "Bước 2: ECU nhận thấy đồng thời 2 điều kiện: độ mở bướm ga = 0° (công tắc IDL đóng) VÀ Ne cao → xác định đang giảm tốc/lao dốc → giảm Q_hc bằng đúng Q_cb → Q = 0 (ngắt phun xăng, đồng hồ báo 99,9 km/L)."
    ]
  },
  {
    id: 19,
    topic: "Hệ thống Phun xăng EFI",
    pageRef: "Trang 6",
    question: "Khi xe xuống dốc dài, so sánh Trường hợp 1 (cài số, Ne = 2500 v/p, máy gầm) và Trường hợp 2 (về số '0' - mo, Ne = 700 v/p, máy êm), trường hợp nào hao xăng hơn và vì sao?",
    options: [
      "TH1 hao xăng hơn vì vòng tua máy 2500 v/p cao hơn 700 v/p",
      "Hai trường hợp tiêu thụ xăng bằng nhau vì đều nhả chân ga",
      "TH2 (về số '0') hao xăng hơn vì xe không kéo động cơ, Ne = 700 v/p nên ECU hiểu đang chạy cầm chừng và vẫn phun xăng",
      "TH1 hao xăng hơn vì máy gầm phải phun thêm xăng để làm mát"
    ],
    answer: 2,
    steps: [
      "Bước 1: Ở TH1 (cài số), bánh xe kéo động cơ quay giúp Ne = 2500 v/p trong khi bướm ga đóng → thỏa điều kiện cắt nhiên liệu khi lao dốc → ECU ngắt phun xăng (Q = 0).",
      "Bước 2: Ở TH2 (về mo), bánh xe tách khỏi động cơ nên vòng tua tụt về 700 v/p; ECU nhận diện đây là chế độ cầm chừng (không tải) nên vẫn phải phun nhiên liệu để giữ động cơ không bị tắt máy.",
      "Bước 3: Kết luận: Về số '0' khi lao dốc vừa hao xăng hơn vừa mất phanh động cơ."
    ]
  },
  {
    id: 20,
    topic: "Hệ thống Phun xăng EFI",
    pageRef: "Trang 7",
    question: "Trong chế độ điều khiển phản hồi dựa vào cảm biến Oxy, ECU xử lý thế nào khi cảm biến báo trong khí thải có NHIỀU Oxy, và khi nào ECU KHÔNG dùng điều khiển phản hồi?",
    options: [
      "Nhiều Oxy → lần phun trước nhạt → tăng tỉ lệ phun; không điều khiển phản hồi khi nhiệt độ động cơ thấp",
      "Nhiều Oxy → lần phun trước đậm → giảm tỉ lệ phun; không điều khiển phản hồi khi xe chạy cao tốc",
      "Nhiều Oxy → lần phun trước nhạt → giảm tỉ lệ phun; luôn điều khiển phản hồi mọi lúc",
      "Nhiều Oxy → lần phun trước đậm → tăng tỉ lệ phun; không điều khiển phản hồi khi máy nóng"
    ],
    answer: 0,
    steps: [
      "Bước 1: Nhiều Oxy còn dư trong khí thải chứng tỏ hòa khí ở lần phun trước bị nhạt (thiếu xăng) → ECU tăng lượng phun (+ Q_hc).",
      "Bước 2: Ít Oxy trong khí thải chứng tỏ hòa khí bị đậm → ECU giảm lượng phun (- Q_hc).",
      "Bước 3: Khi nhiệt độ động cơ thấp, động cơ bắt buộc phải chạy hòa khí đậm để ổn định nên ECU ngắt điều khiển phản hồi (chạy vòng hở)."
    ]
  },

  // ======================== CHỦ ĐỀ 4: CẢM BIẾN ĐO GIÓ MAF / MAP (8 câu) ========================
  {
    id: 21,
    topic: "Cảm biến đo gió MAF / MAP",
    pageRef: "Trang 8",
    question: "Sự khác nhau quan trọng giữa hai chân mass E1 và E2 của ECU là gì?",
    options: [
      "E1 là nguồn 5V cấp cho cảm biến; E2 là nguồn 12V cấp cho kim phun",
      "E2 là mass cảm biến (nối về E1 bên trong ECU, không nối thẳng sườn); E1 là mass sườn nối về âm ắc quy",
      "E1 và E2 đều phải cắt bỏ và bắt trực tiếp vào vỏ máy",
      "E1 dành cho xe máy xăng, E2 dành cho xe máy dầu"
    ],
    answer: 1,
    steps: [
      "Bước 1: E1 là chân mass chính (mass thiết bị / mass sườn) của ECU nối trực tiếp về cực âm ắc quy.",
      "Bước 2: E2 là chân mass chung dành cho các cảm biến (mass hộp). E2 đi vào bên trong ECU rồi mới nối với E1 nhằm tránh nhiễu sụt áp trên sườn xe làm sai lệch tín hiệu cảm biến."
    ]
  },
  {
    id: 22,
    topic: "Cảm biến đo gió MAF / MAP",
    pageRef: "Trang 7",
    question: "Sự khác biệt cơ bản giữa hệ thống đo gió đời cũ (L-EFI) và đời mới (D-EFI) là gì?",
    options: [
      "L-EFI đặt cảm biến sau bướm ga đo áp suất (MAP); D-EFI đặt trước bướm ga đo lưu lượng (MAF)",
      "L-EFI đo gió gián tiếp qua cảm biến MAF đặt trước bướm ga; D-EFI đo áp suất đường nạp MAP đặt sau bướm ga",
      "L-EFI dùng cả MAF và MAP cùng lúc; D-EFI không cần cảm biến đo gió",
      "L-EFI không có ECU; D-EFI có ECU"
    ],
    answer: 1,
    steps: [
      "Bước 1: Đời L-EFI (đo gió gián tiếp) dùng cảm biến MAF đặt trước bướm ga (loại cánh trượt, Karman đo thể tích V_a hoặc dây nhiệt đo khối lượng m_a).",
      "Bước 2: Đời D-EFI dùng cảm biến MAP đặt sau bướm ga để đo áp suất tuyệt đối P_a đường nạp sau bướm ga.",
      "Bước 3: Một động cơ chỉ sử dụng 1 trong 2 loại cảm biến đo gió (MAF hoặc MAP)."
    ]
  },
  {
    id: 23,
    topic: "Cảm biến đo gió MAF / MAP",
    pageRef: "Trang 8 – 9",
    question: "Trên cảm biến đo gió loại Cánh trượt (chân VC, E2, VS) hoạt động theo nguyên lý cầu phân áp ngược được học, khi lượng gió vào NHIỀU hơn thì điện trở biến trở và điện áp tín hiệu U_VS thay đổi như thế nào?",
    options: [
      "R tăng → U_VS tăng lên gần 5 V",
      "R giảm → U_VS tăng lên gần 5 V",
      "R tăng → U_VS giảm xuống (thấp hơn)",
      "U_VS luôn cố định ở mức 2,5 V"
    ],
    answer: 2,
    steps: [
      "Bước 1: Theo sơ đồ cầu phân áp của cảm biến cánh trượt (Trang 8), khi gió ít → điện trở phía VC nhỏ → U_VS cao.",
      "Bước 2: Khi gió vào nhiều → cánh trượt mở lớn đẩy lưỡi gà làm R tăng → sụt áp trên nhánh trên tăng → điện áp U_VS giảm thấp.",
      "Bước 3: Khi đo kiểm (Trang 9): đẩy cánh trượt mở lớn (V_a↑) thấy U_VS giảm dần là đạt yêu cầu."
    ]
  },
  {
    id: 24,
    topic: "Cảm biến đo gió MAF / MAP",
    pageRef: "Trang 8 – 9",
    question: "Ngoài chức năng đo lưu lượng gió, trên cụm cảm biến đo gió loại cánh trượt thường tích hợp thêm hai bộ phận nào?",
    options: [
      "Cảm biến Oxy (OX) và cảm biến trục khuỷu (Ne)",
      "Công tắc điều khiển bơm xăng (FC – E1) và cảm biến nhiệt độ khí nạp (THA – E2)",
      "Van hằng nhiệt và mô-tơ bướm ga",
      "Cảm biến bàn đạp ga (APP) và bô-bin đánh lửa"
    ],
    answer: 1,
    steps: [
      "Bước 1: Cụm đo gió cánh trượt tích hợp công tắc bơm xăng (chân FC – E1) liên kết cơ khí với cánh trượt: khi có gió vào đẩy cánh trượt mở, công tắc đóng cho bơm xăng quay.",
      "Bước 2: Ngoài ra còn tích hợp cảm biến nhiệt độ khí nạp (chân THA – E2) để ECU hiệu chỉnh theo khối lượng riêng không khí."
    ]
  },
  {
    id: 25,
    topic: "Cảm biến đo gió MAF / MAP",
    pageRef: "Trang 9",
    question: "Cảm biến đo gió loại Karman quang xuất ra tín hiệu gì tại chân KS, và khi gió nạp vào tăng lên thì dạng tín hiệu này thay đổi ra sao?",
    options: [
      "Điện áp analog giảm tuyến tính từ 5V xuống 0V",
      "Điện áp xoay chiều hình sin biên độ 12V",
      "Xung vuông (0V – 5V); khi gió nhiều, gương rung mạnh nên tần số xung tăng (xung dày hơn)",
      "Điện trở thay đổi từ 100 Ω đến 5000 Ω"
    ],
    answer: 2,
    steps: [
      "Bước 1: Thanh tạo xoáy tạo dòng xoáy Karman làm gương phản xạ rung động ngắt quãng tia sáng từ đèn LED chiếu vào Photo-transistor.",
      "Bước 2: Khi LED chiếu vào Photo-transistor → transistor dẫn (U_KS mức thấp); khi bị ngắt tia sáng → transistor ngắt (U_KS = 5V mức cao) → chân KS tạo xung vuông.",
      "Bước 3: Gió vào càng nhiều → tần số xoáy Karman càng lớn → xung vuông càng dày (đèn LED thử chớp tắt càng nhanh)."
    ]
  },
  {
    id: 26,
    topic: "Cảm biến đo gió MAF / MAP",
    pageRef: "Trang 10",
    question: "Nguyên lý hoạt động và nhược điểm lớn nhất của cảm biến đo gió loại Dây nhiệt (chân B 12V, VG+, VG-) là gì?",
    options: [
      "Gió nhiều làm nguội dây sấy → mạch cầu & OPAM tăng dòng điện giữ nhiệt dây sấy → U_VG+ tăng; nhược điểm: dây sấy rất dễ đứt",
      "Gió nhiều làm nóng dây sấy → mạch ngắt dòng qua dây sấy → U_VG+ giảm về 0V; nhược điểm: kẹt cánh trượt",
      "Dùng áp suất chân không làm cong màng silicon; nhược điểm: chậm phản hồi",
      "Đo bằng tia sáng LED và gương; nhược điểm: bụi che mất tia sáng"
    ],
    answer: 0,
    steps: [
      "Bước 1: Dây sấy R_H và nhiệt điện trở âm R_a mắc trong mạch cầu phân áp nối vào OPAM.",
      "Bước 2: Khi gió tăng (m_a↑) làm nguội dây sấy (T_RH↓), cầu phân áp lệch (U_-OPAM < U_+OPAM) khiến OPAM dẫn → Transistor tăng dòng cung cấp cho dây sấy để giữ ổn định nhiệt độ.",
      "Bước 3: ECU đọc tín hiệu điện áp tương ứng dòng cấp (U_VG+ tăng theo m_a). Nhược điểm lớn nhất của loại này là dây sấy mảnh nên dễ đứt."
    ]
  },
  {
    id: 27,
    topic: "Cảm biến đo gió MAF / MAP",
    pageRef: "Trang 10",
    question: "Khi thực hiện đo kiểm sống cảm biến đo gió loại Dây nhiệt trên bàn nguội (cấp 12V vào chân B, nối mass chân VG-, đo vôn tại chân VG+), kết quả nào chứng tỏ cảm biến hoạt động tốt?",
    options: [
      "Khi thổi gió vào cảm biến, điện áp tại VG+ giảm về 0 V",
      "Khi thổi gió vào cảm biến, điện áp tại VG+ tăng lên",
      "Khi thổi gió vào cảm biến, điện áp tại VG+ luôn giữ nguyên 12 V",
      "Đo thông mạch giữa B và VG- có R = 0 Ω"
    ],
    answer: 1,
    steps: [
      "Bước 1: Khi thổi gió vào, luồng khí làm tản nhiệt dây sấy R_H.",
      "Bước 2: Mạch điều khiển bên trong cảm biến phải bơm thêm dòng điện để bù nhiệt cho dây sấy → điện áp tín hiệu tại chân VG+ tăng lên theo lưu lượng gió thổi."
    ]
  },
  {
    id: 28,
    topic: "Cảm biến đo gió MAF / MAP",
    pageRef: "Trang 3 & 11",
    question: "Cảm biến áp suất đường nạp MAP (3 chân: VC, E2, PIM) được kiểm tra bằng cách lắp mạch cấp nguồn 5V vào VC, mass vào E2 và đo điện áp tại PIM. Khi dùng ống hút nhẹ tạo chân không vào cảm biến, điện áp chân PIM thay đổi thế nào?",
    options: [
      "Tăng vọt từ 0 V lên 12 V",
      "Giảm dần từ mức cao (~3–4 V) xuống gần 0 V",
      "Giữ nguyên không đổi ở mức 5 V",
      "Phát ra xung vuông tần số 100 Hz"
    ],
    answer: 1,
    steps: [
      "Bước 1: Ở trạng thái thông khí quyển (chưa nổ máy, chưa hút), áp suất tuyệt đối P_a cao nhất (~1 at) nên điện áp PIM ở mức cao.",
      "Bước 2: Khi hút nhẹ tạo chân không (áp suất tuyệt đối giảm, màng biến dạng nhiều hơn), điện áp tín hiệu tại chân PIM giảm dần về phía 0 V."
    ]
  },

  // ======================== CHỦ ĐỀ 5: BƯỚM GA, TPS & APP (6 câu) ========================
  {
    id: 29,
    topic: "Bướm ga, TPS & APP",
    pageRef: "Trang 11",
    question: "So sánh cấu tạo giữa Bướm ga cơ, Bướm ga điện (ETCS-i) và Bướm ga ly hợp (CCS), phát biểu nào sau đây ĐÚNG?",
    options: [
      "Bướm ga điện có đường gió đi tắt qua bướm ga, còn bướm ga cơ không có",
      "Bướm ga cơ có đường gió đi tắt (van không tải), TPS 3–4 chân; bướm ga điện không có đường đi tắt, TPS 5–6 chân",
      "Trên bướm ga ly hợp (CCS), khi đạp phanh thì ly hợp đóng chặt hơn để giữ tốc độ",
      "Bướm ga cơ dùng mô-tơ điện và cảm biến bàn đạp ga"
    ],
    answer: 1,
    steps: [
      "Bước 1: Bướm ga cơ dùng cáp ga, có đường gió đi tắt qua bướm ga để chạy không tải và dùng TPS 3–4 chân.",
      "Bước 2: Bướm ga điện dùng mô-tơ + cảm biến bàn đạp ga, không cần đường đi tắt (ECU điều khiển mô-tơ mở khe nhỏ cho không tải) và dùng TPS 5–6 chân.",
      "Bước 3: Bướm ga ly hợp (CCS) khi đạp phanh sẽ NGẮT ly hợp giữa mô-tơ và bướm ga để lò xo hồi vị kéo bướm ga đóng hoàn toàn lập tức."
    ]
  },
  {
    id: 30,
    topic: "Bướm ga, TPS & APP",
    pageRef: "Trang 12",
    question: "Cho cảm biến vị trí bướm ga loại biến trở 3 chân (ký hiệu bất kỳ 1, 2, 3). Sau khi đo các cặp và thấy cặp (1–3) có điện trở lớn nhất và KHÔNG ĐỔI khi xoay bướm ga, sau đó đo chân 2 với chân 1 thấy khi mở bướm ga điện trở R GIẢM dần. Hãy xác định đúng tên 3 chân 1, 2, 3?",
    options: [
      "1 là E2, 2 là VTA, 3 là VC",
      "1 là VTA, 2 là VC, 3 là E2",
      "1 là VC, 2 là VTA, 3 là E2",
      "1 là IDL, 2 là VTA, 3 là VC"
    ],
    answer: 2,
    steps: [
      "Bước 1: Cặp có R lớn nhất và không đổi khi xoay chính là hai đầu cố định của biến trở (VC và E2) → chân còn lại (chân 2) chắc chắn là chân tín hiệu con trượt VTA.",
      "Bước 2: Khi xoay mở bướm ga, con trượt VTA dịch chuyển về phía nguồn VC nên điện trở giữa VTA và VC sẽ GIẢM dần, còn điện trở giữa VTA và E2 sẽ TĂNG dần.",
      "Bước 3: Vì đo (2–1) thấy R giảm khi mở bướm ga → chân 1 là VC, chân 2 là VTA, chân 3 là E2."
    ]
  },
  {
    id: 31,
    topic: "Bướm ga, TPS & APP",
    pageRef: "Trang 12",
    question: "Trên cảm biến vị trí bướm ga 4 chân (VC, E2, VTA, IDL), tín hiệu điện áp tại chân IDL thay đổi như thế nào khi bướm ga đóng hoàn toàn và khi bướm ga mở?",
    options: [
      "Đóng hoàn toàn: U_IDL = 0 V (nối về E2); Khi mở: U_IDL > 0 V (hở mạch tiếp điểm)",
      "Đóng hoàn toàn: U_IDL = 5 V; Khi mở: U_IDL = 0 V",
      "U_IDL tăng tuyến tính từ 0,5 V lên 4,5 V theo độ mở",
      "U_IDL luôn bằng 12 V ở mọi góc mở"
    ],
    answer: 0,
    steps: [
      "Bước 1: Chân IDL là tiếp điểm báo bướm ga đóng hoàn toàn (Idle).",
      "Bước 2: Khi bướm ga đóng hoàn toàn, tiếp điểm IDL đóng nối thông về chân mass E2 → điện áp đo được U_IDL = 0 V.",
      "Bước 3: Khi bướm ga bắt đầu mở, tiếp điểm IDL tách ra (R = ∞ với E2) nên điện áp kéo lên trong ECU xuất hiện → U_IDL > 0 V."
    ]
  },
  {
    id: 32,
    topic: "Bướm ga, TPS & APP",
    pageRef: "Trang 12",
    question: "Cảm biến vị trí bướm ga 6 chân dùng trên bướm ga điện gồm các chân VC, E2, VTA1, VTA2, M+, M-. Tại sao nhà sản xuất thiết kế tới 2 chân tín hiệu (VTA1 và VTA2)?",
    options: [
      "Một chân cho xylanh 1-2, một chân cho xylanh 3-4",
      "Để xác định hư hỏng (so sánh đối chứng 2 tín hiệu) và làm tín hiệu dự phòng an toàn",
      "VTA1 đo nhiệt độ gió, VTA2 đo áp suất gió",
      "Để tăng tốc độ quay của mô-tơ bướm ga lên gấp đôi"
    ],
    answer: 1,
    steps: [
      "Bước 1: Bướm ga điện không có dây cáp cơ khí nối trực tiếp nên đòi hỏi độ an toàn cực cao.",
      "Bước 2: ECU liên tục đối chiếu VTA1 và VTA2: nếu hai điện áp thay đổi đồng bộ đúng quy luật → bình thường; nếu nghịch nhau / sai lệch → báo lỗi hư hỏng và dùng kênh còn lại dự phòng."
    ]
  },
  {
    id: 33,
    topic: "Bướm ga, TPS & APP",
    pageRef: "Trang 13",
    question: "Cấu tạo mạch điện bên trong cảm biến vị trí bàn đạp ga (APP - 2 tín hiệu, 6 chân) có đặc điểm gì khác với cảm biến TPS 6 chân thông thường?",
    options: [
      "Dùng chung 1 chân nguồn VC và 1 chân mass E2 cho cả 2 tín hiệu, thêm 2 chân mô-tơ",
      "Mỗi bộ (2 kênh tín hiệu) đều xài riêng hoàn toàn: 2 chân nguồn riêng, 2 chân tín hiệu riêng và 2 chân mass riêng",
      "Chỉ có 3 chân nguồn và không cần chân mass",
      "Sử dụng 1 dây cáp nối thẳng tới mô-tơ bướm ga"
    ],
    answer: 1,
    steps: [
      "Bước 1: Cảm biến APP loại 2 tín hiệu – 6 chân (dạng biến trở hoặc dạng Hall) không chứa mô-tơ bên trong.",
      "Bước 2: Để tránh hư hỏng chéo khi đứt 1 dây nguồn hoặc 1 dây mass làm mất cả hai tín hiệu cùng lúc, mỗi bộ cảm biến bên trong APP dùng riêng hoàn toàn 3 chân (nguồn riêng, tín hiệu riêng, mass riêng)."
    ]
  },
  {
    id: 34,
    topic: "Bướm ga, TPS & APP",
    pageRef: "Trang 13",
    question: "Khi cảm biến vị trí bàn đạp ga (APP) bị hư hỏng mất 1 tín hiệu và khi mất cả 2 tín hiệu, ECU giới hạn tốc độ động cơ lần lượt ở mức nào?",
    options: [
      "Mất 1 tín hiệu: < 4000 rpm (25%); Mất 2 tín hiệu: < 1100 rpm (xe không chạy được)",
      "Mất 1 tín hiệu: < 1100 rpm; Mất 2 tín hiệu: động cơ tắt máy ngay lập tức",
      "Mất 1 tín hiệu: xe vẫn chạy bình thường 6000 rpm; Mất 2 tín hiệu: < 4000 rpm",
      "Cả hai trường hợp xe đều tự tăng ga lên 5000 rpm"
    ],
    answer: 0,
    steps: [
      "Bước 1: Khi mất 1 tín hiệu APP, ECU vẫn còn kênh còn lại để tham chiếu nên kích hoạt chế độ dự phòng giới hạn vòng tua < 4000 rpm (mở bướm ga giới hạn khoảng 25%).",
      "Bước 2: Khi mất cả 2 tín hiệu APP, ECU không xác định được ý muốn đạp ga của tài xế nên giới hạn tốc độ < 1100 rpm (chỉ nổ cầm chừng, xe không chạy được)."
    ]
  },

  // ======================== CHỦ ĐỀ 6: CẢM BIẾN THW & CẢM BIẾN OXY (5 câu) ========================
  {
    id: 35,
    topic: "Cảm biến THW & Cảm biến Oxy",
    pageRef: "Trang 13 – 14",
    question: "Cảm biến nhiệt độ nước làm mát (THW / ECT) sử dụng nhiệt điện trở âm (NTC) mắc vào cầu phân áp với điện trở kéo lên R1 (nguồn 5V) trong ECU. Khi nhiệt độ nước làm mát TĂNG CAO, điện trở cảm biến R2 và điện áp tín hiệu U_THW thay đổi thế nào?",
    options: [
      "R2 tăng → U_THW tăng → ECU tăng Q_hc và tắt quạt",
      "R2 giảm → U_THW giảm → ECU đưa Q_hc = 0 và bật quạt làm mát quay",
      "R2 giảm → U_THW tăng lên 5 V → ECU bật quạt làm mát",
      "R2 không đổi → U_THW luôn bằng 2,5 V"
    ],
    answer: 1,
    steps: [
      "Bước 1: Cảm biến THW dùng nhiệt điện trở âm: nhiệt độ tăng → điện trở R2 giảm (T↑ → R↓).",
      "Bước 2: Trong mạch cầu phân áp (5V → R1 → THW → R2 → E2/mass), điện áp U_THW chính là điện áp rơi trên R2 (cầu dưới).",
      "Bước 3: Khi R2 giảm → U_R2 giảm → U_THW thấp. ECU đọc thấy áp thấp biết máy nóng → ngừng làm đậm (Q_hc = 0) và điều khiển quạt làm mát quay."
    ]
  },
  {
    id: 36,
    topic: "Cảm biến THW & Cảm biến Oxy",
    pageRef: "Trang 14",
    question: "Động cơ đang chạy ở nhiệt độ cao (máy nóng), nhưng giắc cảm biến THW bị oxy hóa / tiếp xúc kém (hoặc đứt dây) làm điện trở tăng cao khiến U_THW báo về ECU ở mức cao (báo nhiệt độ thấp). Xe sẽ xuất hiện triệu chứng gì?",
    options: [
      "Đề dai khó nổ, quạt làm mát quay liên tục, hao xăng ít",
      "ECU hiểu máy đang nguội → tăng phun (òa ga, giữ rpm cao), quạt làm mát KHÔNG quay → động cơ bị quá nhiệt",
      "Động cơ ngắt phun xăng ngay lập tức và không khởi động được",
      "Hệ thống tự chuyển sang dùng cảm biến Oxy thay cho THW"
    ],
    answer: 1,
    steps: [
      "Bước 1: Đứt dây hoặc tiếp xúc kém làm tổng trở nhánh cảm biến tăng vọt → U_THW tăng lên gần 5V.",
      "Bước 2: Điện áp U_THW cao tương ứng trạng thái nước làm mát đang rất lạnh → ECU tăng lượng phun hiệu chỉnh (+ Q_hc) gây hiện tượng 'òa' ga (vòng tua đứng cao).",
      "Bước 3: Do ECU tưởng máy đang lạnh nên KHÔNG kích hoạt quạt làm mát, trong khi động cơ thực tế đang nóng → dẫn tới quá nhiệt."
    ]
  },
  {
    id: 37,
    topic: "Cảm biến THW & Cảm biến Oxy",
    pageRef: "Trang 14",
    question: "Ngược lại với câu trên, nếu dây tín hiệu cảm biến THW bị CHẠM MASS (U_THW tụt về 0V) khiến ECU luôn nhận diện động cơ đang nóng dù thực tế máy đang nguội, hiện tượng nào xảy ra?",
    options: [
      "Đề dai khó nổ khi máy nguội (do bị cắt làm đậm) và quạt làm mát quay liên tục",
      "Máy nổ rất nhạy khi nguội và quạt không bao giờ quay",
      "Xe bị òa ga lên 4000 rpm",
      "Bơm xăng bị ngắt hoàn toàn"
    ],
    answer: 0,
    steps: [
      "Bước 1: Chạm mass kéo U_THW xuống mức thấp → ECU hiểu nhầm động cơ đang rất nóng.",
      "Bước 2: Vì tưởng máy đã nóng nên ECU không kích hoạt chế độ làm đậm khi máy nguội (ngắt Q_hc) → thiếu xăng khi nguội gây đề dai, khó nổ.",
      "Bước 3: Đồng thời ECU bật quạt làm mát quay liên tục ngay cả khi máy mới khởi động còn lạnh."
    ]
  },
  {
    id: 38,
    topic: "Cảm biến THW & Cảm biến Oxy",
    pageRef: "Trang 18",
    question: "Cảm biến Oxy loại Zirconium (ZrO2) có bản chất điện học là gì và điện áp xuất ra khi hòa khí ĐẬM / NHẠT lần lượt là bao nhiêu?",
    options: [
      "Bản chất là một biến trở; Đậm: 0,1 V; Nhạt: 0,9 V",
      "Bản chất là một nguồn điện (pin điện hóa); Đậm: ~0,9 V; Nhạt: ~0,1 V",
      "Bản chất là một cuộn cảm; Đậm: 5 V; Nhạt: 0 V",
      "Bản chất là cảm biến Hall; Đậm: 0,25 V; Nhạt: 5 V"
    ],
    answer: 1,
    steps: [
      "Bước 1: Cảm biến Zirconium (ZrO2) phân ly ion tạo điện áp dựa vào chênh lệch nồng độ Oxy giữa mặt tiếp xúc khí thải và mặt tiếp xúc không khí ngoài → bản chất là một nguồn điện.",
      "Bước 2: Khi hòa khí Đậm (ít Oxy trong khí thải), chênh lệch nồng độ lớn → sinh điện áp cao U_OX ≈ 0,9 V → OPAM dẫn → ECU hiểu đậm → giảm Q_hc.",
      "Bước 3: Khi hòa khí Nghèo/Nhạt (nhiều Oxy trong khí thải), chênh lệch nhỏ → U_OX ≈ 0,1 V → OPAM ngắt → ECU tăng Q_hc."
    ]
  },
  {
    id: 39,
    topic: "Cảm biến THW & Cảm biến Oxy",
    pageRef: "Trang 18 – 19",
    question: "Phát biểu nào sau đây ĐÚNG khi phân biệt cảm biến Oxy loại Titanium (TiO2) với Zirconium (ZrO2) và phân loại số chân cảm biến Oxy?",
    options: [
      "Titanium là nguồn điện tự phát, còn Zirconium là biến trở",
      "Titanium có bản chất là biến trở (đậm → R_CB giảm → U_OX = 0,9V; nhạt → R_CB tăng → U_OX = 0,1V); loại 4 chân gồm OX, E2 và 2 chân dây sấy (HT)",
      "Cảm biến Oxy loại 3 chân không có dây sấy mà dùng để đo tốc độ động cơ",
      "Đời mới có bộ xúc tác khí thải chỉ dùng duy nhất 1 cảm biến Oxy"
    ],
    answer: 1,
    steps: [
      "Bước 1: Cảm biến Oxy Titanium (TiO2) không tự phát điện mà là biến trở thay đổi điện trở theo nồng độ Oxy (đậm → R↓ → U_OX = 0,9 V; nhạt → R↑ → U_OX = 0,1 V).",
      "Bước 2: Phân loại chân cảm biến Oxy: 1 chân (OX, mass sườn); 2 chân (OX, E2); 3 chân (OX, HT dây sấy, mass sườn); 4 chân (OX, E2, 2 chân dây sấy HT).",
      "Bước 3: Xe đời mới có bầu xúc tác dùng 2 cảm biến Oxy (trước và sau bầu xúc tác)."
    ]
  },

  // ======================== CHỦ ĐỀ 7: HỆ THỐNG ĐÁNH LỬA & BƠM XĂNG (6 câu) ========================
  {
    id: 40,
    topic: "Hệ thống Đánh lửa & Bơm xăng",
    pageRef: "Trang 15 – 16",
    question: "Trong bô-bin đánh lửa, điện áp cao (40 kV – 50 kV) ở cuộn thứ cấp W2 được sinh ra vào đúng thời điểm nào?",
    options: [
      "Ngay khi vít lửa vừa đóng lại / Transistor IC bắt đầu dẫn (ngậm điện)",
      "Ngay khi ngắt đột ngột dòng điện qua cuộn sơ cấp W1 (vít hở / Transistor ngắt)",
      "Khi công tắc máy IGSW đang ở vị trí OFF",
      "Khi dòng điện qua W1 đạt giá trị không đổi theo thời gian"
    ],
    answer: 1,
    steps: [
      "Bước 1: Ở giai đoạn ngậm điện (vít đóng / transistor dẫn), dòng qua W1 tăng lên tạo từ trường tích lũy năng lượng trong lõi thép.",
      "Bước 2: Ở giai đoạn đánh lửa (vít hở / transistor ngắt), dòng qua W1 bị ngắt đột ngột làm từ thông biến thiên cực nhanh → cảm ứng điện từ sinh ra điện áp cao 40–50 kV trên cuộn thứ cấp W2 phóng tia lửa ở bugi."
    ]
  },
  {
    id: 41,
    topic: "Hệ thống Đánh lửa & Bơm xăng",
    pageRef: "Trang 15",
    question: "Trên hệ thống đánh lửa EFI (ví dụ Toyota) có 2 dây tín hiệu nối giữa ECU và IC đánh lửa là IGT và IGF. Chức năng bảo vệ liên quan đến chân IGF là gì?",
    options: [
      "Nếu không có tín hiệu IGF sau 5 lần phun xăng liên tiếp, ECU sẽ ngắt phun xăng",
      "Chân IGF dùng để kích trực tiếp mô-tơ bướm ga khi đứt dây ga",
      "Chân IGF cấp nguồn 48 kV từ IC ngược về nuôi ECU",
      "Nếu mất IGF, ECU sẽ bật quạt làm mát ở tốc độ tối đa"
    ],
    answer: 0,
    steps: [
      "Bước 1: IGT là tín hiệu điều khiển thời điểm đánh lửa từ ECU gửi tới IC.",
      "Bước 2: IGF là tín hiệu phản hồi xác nhận đã đánh lửa từ IC gửi ngược về ECU.",
      "Bước 3: Nếu xảy ra lỗi đánh lửa khiến phun xăng 5 lần liên tiếp mà ECU không nhận được IGF, ECU sẽ ngắt phun xăng để tránh xăng sống lọt ra làm hỏng bộ xúc tác khí thải."
    ]
  },
  {
    id: 42,
    topic: "Hệ thống Đánh lửa & Bơm xăng",
    pageRef: "Trang 15 – 16",
    question: "Nhược điểm chính của hệ thống đánh lửa Vít lửa (Đời 1) và nhược điểm của hệ thống đánh lửa trực tiếp Bô-bin đơn (Đời 4) lần lượt là gì?",
    options: [
      "Đời 1: vít lửa chỉ chịu dòng nhỏ (≤ 8 A) nên tia lửa yếu; Đời 4: gộp bô-bin + dây + IC nên dễ tốn kém / khó sửa rời khi hư hỏng",
      "Đời 1: không dùng cuộn dây đánh lửa; Đời 4: vẫn còn bộ chia điện delco",
      "Đời 1: không cần ắc quy; Đời 4: dòng sơ cấp lớn hơn 100 A",
      "Cả Đời 1 và Đời 4 đều điều khiển góc đánh lửa sớm bằng ECU"
    ],
    answer: 0,
    steps: [
      "Bước 1: Đời 1 dùng cam – vít lửa đóng ngắt cơ khí nên vít chỉ chịu dòng nhỏ (≤ 8 A), mau rỗ tiếp điểm và năng lượng tia lửa yếu.",
      "Bước 2: Đời 4 (Bô-bin đơn tích hợp IC) bỏ được bộ chia điện và dây cao áp nhưng tích hợp nguyên cụm nên khi hư hỏng khó thay rời từng phần."
    ]
  },
  {
    id: 43,
    topic: "Hệ thống Đánh lửa & Bơm xăng",
    pageRef: "Trang 17 – 18",
    question: "Với cảm biến đánh lửa loại QUANG và loại HALL trong bộ chia điện, trạng thái nào tương ứng với giai đoạn NGẬM ĐIỆN và giai đoạn ĐÁNH LỬA?",
    options: [
      "Loại Quang: đĩa che tia sáng → đánh lửa; không che → ngậm điện",
      "Loại Quang: đĩa che tia sáng (T_CB ngắt, V_out cao, IC dẫn) → ngậm điện; không che tia sáng (T_CB dẫn, V_out = 0V, IC ngắt) → đánh lửa. Loại Hall: cánh chắn nằm giữa nam châm & Hall → ngậm điện; rời khỏi khe → đánh lửa",
      "Loại Hall: cánh chắn nằm giữa nam châm & Hall thì từ trường xuyên qua mạnh nhất nên đánh lửa ngay",
      "Cả loại Quang và loại Hall đều xuất ra xung hình sin"
    ],
    answer: 1,
    steps: [
      "Bước 1: Với cảm biến Quang: khi đĩa nhôm che tia sáng LED → Photo-transistor ngắt → V_out mức cao kích Transistor IC dẫn → ngậm điện; khi lỗ hở đi qua cho tia sáng chiếu vào → T_CB dẫn kéo V_out = 0V → IC ngắt → đánh lửa.",
      "Bước 2: Với cảm biến Hall: khi cánh chắn nằm giữa nam châm và phần tử Hall → chặn từ trường → Hall không tạo áp → T_CB ngắt → V_out cao kích IC dẫn (ngậm điện); khi cánh chắn rời ra → từ trường xuyên qua Hall → T_CB dẫn kéo V_out = 0V → IC ngắt → đánh lửa."
    ]
  },
  {
    id: 44,
    topic: "Hệ thống Đánh lửa & Bơm xăng",
    pageRef: "Trang 18",
    question: "Trên hệ thống đánh lửa trực tiếp (cảm biến đặt ở trục khuỷu), hai loại cảm biến được sử dụng phổ biến có số chân và dạng xung đặc trưng như thế nào?",
    options: [
      "Loại Điện từ: 3 chân → xung vuông; Loại Hall: 2 chân → xung sin",
      "Loại Điện từ: 2 chân → xung hình sin; Loại Hall: 3 chân → xung vuông",
      "Loại Quang: 4 chân → xung tam giác; Loại Biến trở: 3 chân → điện áp tuyến tính",
      "Cả loại Điện từ và Hall đều có 2 chân và phát xung hình sin"
    ],
    answer: 1,
    steps: [
      "Bước 1: Cảm biến trục khuỷu loại Điện từ gồm rô-to, nam châm vĩnh cửu và cuộn dây (không cần cấp nguồn ngoài) → chỉ có 2 chân và sinh ra xung xoay chiều hình sin.",
      "Bước 2: Cảm biến trục khuỷu loại Hall cần cấp nguồn dương, mass và chân tín hiệu (+ IC xử lý bên trong) → có 3 chân và xuất ra xung vuông rõ nét."
    ]
  },
  {
    id: 45,
    topic: "Hệ thống Đánh lửa & Bơm xăng",
    pageRef: "Trang 19",
    question: "Trên hệ thống điều khiển bơm xăng qua ECU, điều kiện để ECU đóng mạch cho bơm xăng hoạt động và cách nối tắt trên giắc chẩn đoán để kiểm tra nhanh bơm xăng mà không cần đề máy là gì?",
    options: [
      "ECU đóng bơm khi có tín hiệu THW hoặc OX; thử bơm bằng cách nối tắt E1 và E2",
      "ECU đóng bơm khi chỉ cần bật khóa IG ON; thử bơm bằng cách nối tắt VC và VTA",
      "ECU đóng bơm khi có một trong hai tín hiệu STA (khởi động) hoặc NE (động cơ quay); thử bơm nhanh bằng cách nối tắt chân +B và chân FP trên giắc chẩn đoán",
      "ECU đóng bơm khi bướm ga mở 100%; thử bơm bằng cách nối tắt IGT và IGF"
    ],
    answer: 2,
    steps: [
      "Bước 1: Để đảm bảo an toàn (tránh bơm xăng chạy khi bật khóa máy mà động cơ tắt), ECU chỉ điều khiển Transistor đóng rơ-le bơm xăng khi nhận được tín hiệu STA (đang đề) hoặc NE (động cơ đang quay).",
      "Bước 2: Khi cần kiểm tra áp suất hoặc thử sống bơm xăng mà không nổ máy, kỹ thuật viên nối tắt 2 chân +B và FP trên giắc chẩn đoán rồi bật công tắc máy (IG ON) → bơm xăng sẽ quay liên tục."
    ]
  }
];

// ============================================================================
// QUIZ ENGINE (Ôn tập & Thi thử)
// ============================================================================
(function () {
  const EXAM_DEFAULT_SECONDS = 35 * 60; // 35 phút cho 45 câu
  const LETTERS = ["A", "B", "C", "D"];

  const state = {
    mode: null, // 'practice' | 'exam'
    selectedTopic: "ALL",
    examDurationSec: EXAM_DEFAULT_SECONDS,
    questions: [], // working list with potentially shuffled options
    currentIndex: 0,
    answers: {}, // { qIndex: chosenOptionIndex }
    flagged: new Set(),
    timerId: null,
    remainingSec: 0,
    startedAt: null,
    finished: false
  };

  // DOM elements
  const el = {
    setupView: document.getElementById("setupView"),
    quizView: document.getElementById("quizView"),
    resultsView: document.getElementById("resultsView"),
    topicChips: document.getElementById("topicChips"),
    examDurationSelect: document.getElementById("examDurationSelect"),
    startPracticeBtn: document.getElementById("startPracticeBtn"),
    startExamBtn: document.getElementById("startExamBtn"),
    practiceCountBadge: document.getElementById("practiceCountBadge"),

    modeLabel: document.getElementById("modeLabel"),
    progressText: document.getElementById("progressText"),
    progressFill: document.getElementById("progressFill"),
    timerPill: document.getElementById("timerPill"),
    timerValue: document.getElementById("timerValue"),
    exitQuizBtn: document.getElementById("exitQuizBtn"),

    qNumberBadge: document.getElementById("qNumberBadge"),
    qTopicBadge: document.getElementById("qTopicBadge"),
    qPageBadge: document.getElementById("qPageBadge"),
    flagBtn: document.getElementById("flagBtn"),
    questionText: document.getElementById("questionText"),
    optionsList: document.getElementById("optionsList"),
    explanationBox: document.getElementById("explanationBox"),
    explanationTitle: document.getElementById("explanationTitle"),
    explanationSteps: document.getElementById("explanationSteps"),

    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    submitExamBtn: document.getElementById("submitExamBtn"),
    paletteSubmitBtn: document.getElementById("paletteSubmitBtn"),
    paletteGrid: document.getElementById("paletteGrid"),
    paletteStats: document.getElementById("paletteStats"),

    resultsContent: document.getElementById("resultsContent")
  };

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function cloneWithShuffledOptions(q) {
    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
    const shuffled = shuffleArray(indexed);
    return {
      ...q,
      options: shuffled.map((o) => o.text),
      answer: shuffled.findIndex((o) => o.isCorrect)
    };
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function initTopics() {
    const topics = ["ALL", ...new Set(QUESTION_BANK.map((q) => q.topic))];
    el.topicChips.innerHTML = "";
    topics.forEach((topic) => {
      const count = topic === "ALL"
        ? QUESTION_BANK.length
        : QUESTION_BANK.filter((q) => q.topic === topic).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (topic === state.selectedTopic ? " active" : "");
      btn.textContent = topic === "ALL" ? `Tất cả (${count} câu)` : `${topic} (${count})`;
      btn.addEventListener("click", () => {
        state.selectedTopic = topic;
        document.querySelectorAll("#topicChips .chip").forEach((c) => c.classList.remove("active"));
        btn.classList.add("active");
        el.practiceCountBadge.textContent = `${count} câu hỏi`;
      });
      el.topicChips.appendChild(btn);
    });
  }

  function switchScreen(screen) {
    el.setupView.classList.toggle("hidden", screen !== "setup");
    el.quizView.classList.toggle("hidden", screen !== "quiz");
    el.resultsView.classList.toggle("hidden", screen !== "results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startPractice() {
    stopTimer();
    const pool = state.selectedTopic === "ALL"
      ? QUESTION_BANK
      : QUESTION_BANK.filter((q) => q.topic === state.selectedTopic);

    state.mode = "practice";
    state.questions = pool.map((q) => ({ ...q }));
    state.currentIndex = 0;
    state.answers = {};
    state.flagged = new Set();
    state.finished = false;
    state.startedAt = Date.now();

    el.modeLabel.textContent = "Chế độ Ôn tập (Giải thích chi tiết)";
    el.modeLabel.className = "badge badge-blue";
    el.timerPill.classList.add("hidden");
    el.submitExamBtn.classList.add("hidden");
    el.paletteSubmitBtn.textContent = "Xem tổng kết ôn tập";
    el.flagBtn.classList.remove("hidden");

    switchScreen("quiz");
    renderAll();
  }

  function startExam() {
    stopTimer();
    const minutes = parseInt(el.examDurationSelect.value, 10) || 35;
    state.examDurationSec = minutes * 60;
    state.mode = "exam";
    state.questions = shuffleArray(QUESTION_BANK).map(cloneWithShuffledOptions);
    state.currentIndex = 0;
    state.answers = {};
    state.flagged = new Set();
    state.finished = false;
    state.remainingSec = state.examDurationSec;
    state.startedAt = Date.now();

    el.modeLabel.textContent = "Chế độ Thi thử (45 câu - Xáo trộn)";
    el.modeLabel.className = "badge badge-purple";
    el.timerPill.classList.remove("hidden");
    el.timerPill.classList.remove("danger");
    el.timerValue.textContent = formatTime(state.remainingSec);
    el.submitExamBtn.classList.remove("hidden");
    el.paletteSubmitBtn.textContent = "Nộp bài & Chấm điểm";
    el.flagBtn.classList.remove("hidden");

    state.timerId = setInterval(() => {
      state.remainingSec--;
      el.timerValue.textContent = formatTime(Math.max(0, state.remainingSec));
      if (state.remainingSec <= 180) {
        el.timerPill.classList.add("danger");
      }
      if (state.remainingSec <= 0) {
        stopTimer();
        finishQuiz(true);
      }
    }, 1000);

    switchScreen("quiz");
    renderAll();
  }

  function renderAll() {
    renderQuestion();
    renderPalette();
    renderProgress();
  }

  function renderProgress() {
    const total = state.questions.length;
    const answeredCount = Object.keys(state.answers).length;
    const pct = total > 0 ? Math.round((answeredCount / total) * 100) : 0;

    if (state.mode === "practice") {
      let correctCount = 0;
      Object.entries(state.answers).forEach(([idx, choice]) => {
        if (state.questions[idx].answer === choice) correctCount++;
      });
      el.progressText.textContent = `Đã làm ${answeredCount}/${total} câu • Đúng ${correctCount}/${answeredCount || 0}`;
    } else {
      el.progressText.textContent = `Đã chọn ${answeredCount}/${total} câu (${pct}%)`;
    }
    el.progressFill.style.width = `${pct}%`;
  }

  function renderQuestion() {
    const idx = state.currentIndex;
    const q = state.questions[idx];
    const userChoice = state.answers[idx];
    const isAnswered = userChoice !== undefined;

    el.qNumberBadge.textContent = `Câu ${idx + 1} / ${state.questions.length}`;
    el.qTopicBadge.textContent = q.topic;
    el.qPageBadge.textContent = q.pageRef;
    el.questionText.textContent = q.question;

    const isFlagged = state.flagged.has(idx);
    el.flagBtn.textContent = isFlagged ? "★ Đã đánh dấu" : "☆ Đánh dấu xem lại";
    el.flagBtn.className = isFlagged ? "btn btn-sm btn-warning" : "btn btn-sm btn-secondary";

    el.optionsList.innerHTML = "";
    q.options.forEach((optText, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      if (state.mode === "practice" && isAnswered) {
        if (optIdx === q.answer) btn.classList.add("correct");
        else if (optIdx === userChoice) btn.classList.add("wrong");
        btn.disabled = true;
      } else if (state.mode === "exam" && userChoice === optIdx) {
        btn.classList.add("selected");
      }

      btn.innerHTML = `
        <span class="option-letter">${LETTERS[optIdx]}</span>
        <span>${escapeHtml(optText)}</span>
      `;
      btn.addEventListener("click", () => handleSelectOption(optIdx));
      el.optionsList.appendChild(btn);
    });

    // Explanation box in Practice Mode
    if (state.mode === "practice" && isAnswered) {
      const isCorrect = userChoice === q.answer;
      el.explanationBox.className = "explanation-box " + (isCorrect ? "is-correct" : "is-wrong");
      el.explanationTitle.textContent = isCorrect
        ? `✅ Chính xác! Đáp án đúng là ${LETTERS[q.answer]}.`
        : `❌ Chưa đúng! Bạn chọn ${LETTERS[userChoice]}, đáp án đúng là ${LETTERS[q.answer]}.`;
      el.explanationSteps.innerHTML = q.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("");
      el.explanationBox.classList.remove("hidden");
    } else {
      el.explanationBox.classList.add("hidden");
    }

    el.prevBtn.disabled = idx === 0;
    el.nextBtn.disabled = idx === state.questions.length - 1;
  }

  function handleSelectOption(optIdx) {
    const idx = state.currentIndex;
    if (state.mode === "practice" && state.answers[idx] !== undefined) {
      return;
    }
    state.answers[idx] = optIdx;
    renderAll();
  }

  function renderPalette() {
    el.paletteGrid.innerHTML = "";
    state.questions.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pal-btn";
      btn.textContent = String(idx + 1);

      if (idx === state.currentIndex) btn.classList.add("current");
      if (state.flagged.has(idx)) btn.classList.add("flagged");

      const choice = state.answers[idx];
      if (choice !== undefined) {
        if (state.mode === "practice") {
          btn.classList.add(choice === q.answer ? "correct" : "wrong");
        } else {
          btn.classList.add("answered");
        }
      }

      btn.addEventListener("click", () => {
        state.currentIndex = idx;
        renderAll();
      });
      el.paletteGrid.appendChild(btn);
    });

    const total = state.questions.length;
    const answered = Object.keys(state.answers).length;
    const flaggedCount = state.flagged.size;
    el.paletteStats.textContent = `Đã trả lời: ${answered}/${total} • Đánh dấu: ${flaggedCount}`;
  }

  function finishQuiz(autoTimeOut = false) {
    if (state.mode === "exam" && !autoTimeOut) {
      const unanswered = state.questions.length - Object.keys(state.answers).length;
      if (unanswered > 0) {
        const ok = confirm(`Bạn còn ${unanswered} câu chưa trả lời. Bạn có chắc chắn muốn nộp bài ngay không?`);
        if (!ok) return;
      }
    }

    stopTimer();
    state.finished = true;

    const total = state.questions.length;
    let correct = 0;
    const topicStats = {};

    state.questions.forEach((q, idx) => {
      if (!topicStats[q.topic]) {
        topicStats[q.topic] = { total: 0, correct: 0 };
      }
      topicStats[q.topic].total++;
      if (state.answers[idx] === q.answer) {
        correct++;
        topicStats[q.topic].correct++;
      }
    });

    const score10 = total > 0 ? ((correct / total) * 10).toFixed(2) : "0.00";
    const pass = parseFloat(score10) >= 5.0;
    const elapsedSec = state.mode === "exam"
      ? state.examDurationSec - Math.max(0, state.remainingSec)
      : Math.round((Date.now() - state.startedAt) / 1000);

    const breakdownHtml = Object.entries(topicStats)
      .map(([topic, st]) => {
        const pct = Math.round((st.correct / st.total) * 100);
        return `
          <div class="breakdown-item">
            <div style="display:flex; justify-content:space-between; font-weight:700; font-size:0.9rem; margin-bottom:0.35rem;">
              <span>${escapeHtml(topic)}</span>
              <span>${st.correct}/${st.total} (${pct}%)</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    const reviewHtml = state.questions
      .map((q, idx) => {
        const userChoice = state.answers[idx];
        const isCorrect = userChoice === q.answer;
        const statusBadge = userChoice === undefined
          ? `<span class="badge badge-amber">Chưa chọn</span>`
          : isCorrect
            ? `<span class="badge badge-green">Đúng</span>`
            : `<span class="badge badge-red">Sai</span>`;

        const optionsMarkup = q.options
          .map((opt, optIdx) => {
            let cls = "option-btn";
            if (optIdx === q.answer) cls += " correct";
            else if (optIdx === userChoice) cls += " wrong";
            return `
              <div class="${cls}" style="cursor:default;">
                <span class="option-letter">${LETTERS[optIdx]}</span>
                <span>${escapeHtml(opt)}</span>
              </div>
            `;
          })
          .join("");

        return `
          <div class="question-card" data-review-status="${userChoice === undefined ? "blank" : isCorrect ? "correct" : "wrong"}">
            <div class="question-top">
              <div style="display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center;">
                <span class="badge badge-blue">Câu ${idx + 1}</span>
                <span class="badge badge-purple">${escapeHtml(q.topic)}</span>
                <span class="badge badge-amber">${escapeHtml(q.pageRef)}</span>
                ${statusBadge}
              </div>
            </div>
            <p class="question-text">${escapeHtml(q.question)}</p>
            <div class="options-list">${optionsMarkup}</div>
            <div class="explanation-box ${isCorrect ? "is-correct" : "is-wrong"}">
              <div class="explanation-title">Giải thích chi tiết (${LETTERS[q.answer]} đúng):</div>
              <ol class="explanation-steps">
                ${q.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
              </ol>
            </div>
          </div>
        `;
      })
      .join("");

    el.resultsContent.innerHTML = `
      <div class="results-card">
        <div class="score-hero">
          <div style="display:flex; align-items:center; gap:1.5rem; flex-wrap:wrap;">
            <div class="score-circle ${pass ? "pass" : "fail"}">
              <strong>${score10}</strong>
              <span>Điểm hệ 10</span>
            </div>
            <div>
              <span class="badge ${pass ? "badge-green" : "badge-red"}" style="margin-bottom:0.4rem;">
                ${autoTimeOut ? "⏰ Hết giờ tự động nộp bài • " : ""}${pass ? "ĐẠT YÊU CẦU" : "CẦN ÔN THÊM"}
              </span>
              <h2 style="margin:0 0 0.35rem;">Kết quả: Đúng ${correct} / ${total} câu</h2>
              <p style="margin:0; color:var(--text-muted);">
                Thời gian làm bài: <strong>${formatTime(elapsedSec)}</strong> &bull;
                Tỉ lệ chính xác: <strong>${Math.round((correct / total) * 100)}%</strong>
              </p>
            </div>
          </div>
          <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
            <button type="button" id="retrySameModeBtn" class="btn btn-primary">🔄 Làm lại bài này</button>
            <button type="button" id="backHomeBtn" class="btn btn-secondary">🏠 Về chọn chế độ</button>
            <a href="summary.html" class="btn btn-secondary">📘 Xem lại Tóm tắt</a>
          </div>
        </div>
        <h3 style="margin:1.25rem 0 0.5rem;">Thống kê theo từng chuyên đề</h3>
        <div class="breakdown-list">${breakdownHtml}</div>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1rem;">
        <h2 style="margin:0;">Chi tiết đáp án &amp; Giải thích từng câu</h2>
        <div class="topic-chips" id="reviewFilterChips">
          <button type="button" class="chip active" data-filter="all">Tất cả (${total})</button>
          <button type="button" class="chip" data-filter="wrong">Chỉ câu sai / bỏ trống (${total - correct})</button>
          <button type="button" class="chip" data-filter="correct">Chỉ câu đúng (${correct})</button>
        </div>
      </div>
      <div class="review-list" id="reviewList">${reviewHtml}</div>
    `;

    switchScreen("results");

    document.getElementById("retrySameModeBtn").addEventListener("click", () => {
      if (state.mode === "exam") startExam();
      else startPractice();
    });
    document.getElementById("backHomeBtn").addEventListener("click", () => {
      switchScreen("setup");
    });

    const filterBtns = document.querySelectorAll("#reviewFilterChips .chip");
    const reviewCards = document.querySelectorAll("#reviewList .question-card");
    filterBtns.forEach((b) => {
      b.addEventListener("click", () => {
        filterBtns.forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        const f = b.getAttribute("data-filter");
        reviewCards.forEach((card) => {
          const st = card.getAttribute("data-review-status");
          if (f === "all") card.style.display = "";
          else if (f === "wrong") card.style.display = st !== "correct" ? "" : "none";
          else card.style.display = st === "correct" ? "" : "none";
        });
      });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Event listeners
  el.startPracticeBtn.addEventListener("click", startPractice);
  el.startExamBtn.addEventListener("click", startExam);

  el.prevBtn.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      renderAll();
    }
  });

  el.nextBtn.addEventListener("click", () => {
    if (state.currentIndex < state.questions.length - 1) {
      state.currentIndex++;
      renderAll();
    }
  });

  el.flagBtn.addEventListener("click", () => {
    const idx = state.currentIndex;
    if (state.flagged.has(idx)) state.flagged.delete(idx);
    else state.flagged.add(idx);
    renderAll();
  });

  el.submitExamBtn.addEventListener("click", () => finishQuiz(false));
  el.paletteSubmitBtn.addEventListener("click", () => finishQuiz(false));

  el.exitQuizBtn.addEventListener("click", () => {
    if (state.mode === "exam") {
      const ok = confirm("Bạn đang thi thử, thoát ra sẽ mất tiến trình bài làm. Tiếp tục thoát?");
      if (!ok) return;
    }
    stopTimer();
    switchScreen("setup");
  });

  // Keyboard shortcuts (Left/Right arrow to navigate)
  document.addEventListener("keydown", (e) => {
    if (el.quizView.classList.contains("hidden")) return;
    if (e.key === "ArrowLeft" && state.currentIndex > 0) {
      state.currentIndex--;
      renderAll();
    } else if (e.key === "ArrowRight" && state.currentIndex < state.questions.length - 1) {
      state.currentIndex++;
      renderAll();
    }
  });

  initTopics();
})();

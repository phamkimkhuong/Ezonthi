import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  // Dạng 12 (q177 - q192)
  [177, 'A', 'Tính chất cơ bản của đường sức từ.', 'Các đường sức từ không bao giờ cắt nhau vì mỗi điểm chỉ có một hướng từ trường duy nhất.', 'Chọn A.', 'Đọc sót từ khóa "KHÔNG đúng".', 'Ôn 4 tính chất đường sức từ.'],
  [178, 'D', 'Hình ảnh phổ từ đều.', 'Đường sức song song và cách đều nhau đặc trưng cho từ trường đều.', 'Chọn D.', 'Nhầm với từ trường biến thiên.', 'Ghi nhớ hình ảnh giữa hai nhánh nam châm chữ U.'],
  [179, 'B', 'Quy ước chiều vectơ cảm ứng từ.', 'Cực Bắc (N) kim nam châm thử chỉ theo chiều $\\vec{B}$.', 'Chọn B.', 'Nhầm sang cực Nam.', 'N luôn đi cùng chiều đường sức.'],
  [180, 'D', 'Đường sức là đường cong kín.', 'Bên ngoài đi N→S thì bên trong nam châm đi S→N để khép kín.', 'Chọn D.', 'Tưởng trong và ngoài cùng chiều N→S.', 'Phân biệt rõ bên ngoài và bên trong nam châm.'],
  [181, 'B', 'Tương tác hai cực từ cùng tên.', 'Hai cực cùng tên (N–N hoặc S–S) đẩy nhau.', 'Chọn B.', 'Nhầm với hút nhau.', 'Cùng tên đẩy, khác tên hút.'],
  [182, 'C', 'Không tồn tại đơn cực từ độc lập.', 'Mỗi nửa nam châm đều tự hình thành cặp cực Bắc – Nam mới.', 'Chọn C.', 'Cho rằng tách được cực Bắc riêng biệt.', 'Nam châm luôn có lưỡng cực N–S.'],
  [183, 'C', 'Tương tác hai dòng điện song song.', 'Hai dòng cùng chiều hút nhau, ngược chiều đẩy nhau.', 'Chọn C.', 'Nhầm với hai điện tích cùng dấu đẩy nhau.', 'Phân biệt rõ điện tích tĩnh và dòng điện.'],
  [184, 'B', 'Cực Bắc kim la bàn bị hút bởi cực Nam từ.', 'Gần cực Bắc địa lí chính là cực Nam từ của Trái Đất.', 'Chọn B.', 'Nghĩ hai cực Bắc hút nhau.', 'Đường sức từ Trái Đất đi ra gần Nam cực địa lí và đi vào gần Bắc cực địa lí.'],
  [185, 'B', 'Quy tắc nắm tay phải dòng điện thẳng.', 'Ngón cái hướng lên thì bốn ngón khum quay ngược chiều kim đồng hồ khi nhìn từ trên xuống.', 'Chọn B.', 'Dùng nhầm tay trái.', 'Luôn dùng tay phải để tìm đường sức từ.'],
  [186, 'C', 'Hình dạng phổ từ dây dẫn thẳng.', 'Đường sức là các đường tròn đồng tâm trong mặt phẳng vuông góc dây dẫn.', 'Chọn C.', 'Nhầm sang các đường thẳng song song.', 'Kiểm tra bằng thí nghiệm mạt sắt quanh dây thẳng.'],
  [187, 'D', 'Quy tắc nắm tay phải cho ống dây.', 'Dòng cùng chiều kim đồng hồ nên ngón cái hướng vào trong lòng ống → cực Nam (S).', 'Chọn D.', 'Nhầm S với N.', 'Mẹo nhớ: chữ S chiều mũi tên cùng kim đồng hồ, chữ N ngược kim đồng hồ.'],
  [188, 'A', 'Cách tăng từ trường ống dây.', 'Lõi sắt non bị từ hóa mạnh làm tăng $B$ rất nhiều lần.', 'Chọn A.', 'Nghĩ lõi nhựa tăng từ tính.', 'Chỉ vật liệu sắt từ mới tăng mạnh cảm ứng từ.'],
  [189, 'C', 'Công thức $B = 4\\pi\\times 10^{-7}(N/L)I$.', 'Bên trong lòng ống dây dài, từ trường gần như đều và phụ thuộc $N/L$ và $I$.', 'Chọn C.', 'Nhầm từ trường trong lòng ống bằng $0$.', 'Đường sức song song cách đều dọc trục ống.'],
  [190, 'A', 'Thay $N/L = 1000/0{,}5 = 2000\\text{ vòng/m}$.', '$B = 4\\pi\\times 10^{-7} \\times 2000 \\times 2 \\approx 5{,}02 \\times 10^{-3}\\text{ T}$.', 'Chọn A.', 'Quên chia $0{,}5\\text{ m}$ khi tính mật độ vòng.', 'Nhớ $n = N/L$ tính theo mét.'],
  [191, 'D', 'Quy tắc nắm tay phải cho vòng dây.', 'Bốn ngón khum cùng chiều kim đồng hồ → ngón cái chỉ vào trong mặt phẳng giấy.', 'Chọn D.', 'Chọn ngược ra ngoài.', 'Đặt mặt đồng hồ trước mắt và thử nắm bàn tay phải.'],
  [192, 'A', 'Đổi chiều $I$ đảo chiều $\\vec{B}$.', 'Ngón cái đổi hướng nên cực Bắc và cực Nam hoán đổi.', 'Chọn A.', 'Nghĩ cực từ cố định theo vỏ ống dây.', 'Đó là ưu điểm linh hoạt của nam châm điện.'],

  // Dạng 13 (q193 - q208)
  [193, 'D', 'Áp dụng $F = BIL$ ($\\sin 90^\\circ = 1$).', '$F = 0{,}3 \\times 4 \\times 0{,}5 = 0{,}6\\text{ N}$.', 'Chọn D.', 'Nhân thiếu $0{,}5$.', 'Dây vuông góc $\\vec{B}$ cho lực từ cực đại.'],
  [194, 'B', 'Từ $B = F/(IL)$.', '$1\\text{ T} = 1\\text{ N/(A}\\cdot\\text{m)}$.', 'Chọn B.', 'Đảo vị trí A·m và N.', 'Suy đơn vị trực tiếp từ công thức.'],
  [195, 'A', 'Dây song song đường sức: $\\alpha = 0^\\circ$ hoặc $180^\\circ$.', '$\\sin\\alpha = 0 \\Rightarrow F = 0\\text{ N}$.', 'Chọn A.', 'Quên $\\sin 0^\\circ = 0$ nên lấy $BIL$.', 'Song song đường sức thì không chịu lực từ.'],
  [196, 'B', 'Đổi $L = 0{,}4\\text{ m}$ và dùng $\\sin 30^\\circ = 0{,}5$.', '$F = 0{,}5 \\times 3 \\times 0{,}4 \\times 0{,}5 = 0{,}30\\text{ N}$.', 'Chọn B.', 'Dùng nhầm $\\cos 30^\\circ$ hoặc quên đổi cm sang m.', 'Lực từ luôn dùng hàm sin.'],
  [197, 'C', 'Rút $B = F/(IL)$.', '$L = 0{,}2\\text{ m} \\Rightarrow B = \\frac{0{,}08}{2 \\times 0{,}2} = 0{,}2\\text{ T}$.', 'Chọn C.', 'Quên đổi $20\\text{ cm} = 0{,}2\\text{ m}$.', 'Đổi toàn bộ về SI trước khi chia.'],
  [198, 'B', '$F_{60} = F_{\\max}\\sin 60^\\circ$.', '$F = 0{,}4 \\times \\frac{\\sqrt{3}}{2} \\approx 0{,}35\\text{ N}$.', 'Chọn B.', 'Dùng nhầm $\\cos 60^\\circ = 0{,}5$.', '$\\sin 60^\\circ \\approx 0{,}866$.'],
  [199, 'C', 'Phản lực lực từ bằng độ tăng trọng lượng $\\Delta m g$.', '$F = 0{,}004 \\times 10 = 0{,}04\\text{ N} \\Rightarrow B = \\frac{0{,}04}{2 \\times 0{,}1} = 0{,}2\\text{ T}$.', 'Chọn C.', 'Quên đổi $4\\text{ g} = 0{,}004\\text{ kg}$.', 'Định luật III Newton: dây đẩy nam châm xuống đúng bằng lực từ nam châm đẩy dây lên.'],
  [200, 'A', 'Lập tỉ số $F_2/F_1 = (I_2/I_1)(\\sin 90^\\circ / \\sin 30^\\circ)$.', '$\\frac{F_2}{F_1} = 2 \\times \\frac{1}{0{,}5} = 4$ lần.', 'Chọn A.', 'Quên yếu tố $\\sin\\alpha$ tăng gấp đôi.', 'Phân tích đủ 4 thừa số $B, I, L, \\sin\\alpha$.'],
  [201, 'D', 'Phân biệt hai quy tắc bàn tay.', 'Quy tắc bàn tay trái dùng xác định chiều lực từ.', 'Chọn D.', 'Nhầm với nắm tay phải tìm từ trường.', 'Mẹo nhớ: Trái = Lực từ; Phải = Đường sức từ.'],
  [202, 'C', 'Áp dụng bàn tay trái.', '$\\vec{B}$ từ trên xuống đâm vào lòng tay (ngửa bàn tay lên), ngón tay chỉ hướng Đông, ngón cái chỉ hướng Bắc.', 'Chọn C.', 'Úp sai lòng bàn tay.', 'Kiểm tra mặt trong lòng bàn tay luôn hướng về nguồn $\\vec{B}$.'],
  [203, 'D', 'Đặt bàn tay trái ngửa ra đón $\\vec{B}$ đi vào giấy.', 'Ngón tay hướng sang phải theo $I$, ngón cái hướng lên phía trên mặt giấy.', 'Chọn D.', 'Nhầm dấu $\\times$ (đi vào) thành $\\odot$ (đi ra).', 'Dấu $\\times$ là đuôi mũi tên (đi vào trong).'],
  [204, 'A', 'Cấu trúc quy tắc bàn tay trái.', 'Ngón cái choãi $90^\\circ$ chỉ chiều lực từ $\\vec{F}$.', 'Chọn A.', 'Nhầm với ngón giữa chỉ dòng điện.', 'Học thuộc 3 thành phần: Lòng ($\\vec{B}$), Ngón ($I$), Cái ($\\vec{F}$).'],
  [205, 'A', 'Cân bằng lực từ và trọng lực: $BIL = mg$.', '$I = \\frac{0{,}02 \\times 10}{0{,}5 \\times 0{,}2} = 2\\text{ A}$.', 'Chọn A.', 'Quên đổi $20\\text{ g} = 0{,}02\\text{ kg}$.', 'Hai lực cùng độ lớn, ngược chiều.'],
  [206, 'C', 'Tính chất vuông góc của lực từ.', '$\\vec{F}$ luôn vuông góc với cả dây dẫn lẫn vectơ $\\vec{B}$.', 'Chọn C.', 'Tưởng $\\vec{F}$ song song đường sức từ.', 'Khác với lực điện song song $\\vec{E}$, lực từ luôn vuông góc $\\vec{B}$.'],
  [207, 'B', 'Cân bằng dây treo: $T = P + F$.', '$P = 0{,}05\\times 10 = 0{,}5\\text{ N}$; $F = 0{,}2\\times 2{,}5\\times 0{,}5 = 0{,}25\\text{ N} \\Rightarrow T = 0{,}75\\text{ N}$.', 'Chọn B.', 'Trừ thay vì cộng khi lực từ hướng xuống.', 'Vẽ mũi tên các lực tác dụng lên thanh kim loại.'],
  [208, 'D', 'Đảo dấu cả hai thừa số trong tích có hướng.', 'Đổi chiều cả $I$ và $\\vec{B}$ làm lực từ đổi chiều hai lần → giữ nguyên.', 'Chọn D.', 'Tưởng đổi một yếu tố làm triệt tiêu lực.', 'Tương tự $(-1)(-1) = +1$.'],

  // Dạng 14 (q209 - q224)
  [209, 'B', 'Từ thông $\\Phi = BS\\cos 0^\\circ$.', '$\\Phi = 0{,}5 \\times 0{,}02 = 0{,}01\\text{ Wb}$.', 'Chọn B.', 'Quên $\\cos 0^\\circ = 1$.', 'Khung vuông góc $\\vec{B}$ thì pháp tuyến song song $\\vec{B}$ ($\\alpha = 0^\\circ$).'],
  [210, 'C', 'Đổi $S = 40\\times 10^{-4} = 4\\times 10^{-3}\\text{ m}^2$.', '$\\Phi = 50 \\times 0{,}2 \\times 4\\times 10^{-3} \\times \\cos 60^\\circ = 0{,}02\\text{ Wb}$.', 'Chọn C.', 'Quên nhân $\\cos 60^\\circ = 0{,}5$.', 'Đổi $\\text{cm}^2 \\to \\text{m}^2$ nhân $10^{-4}$.'],
  [211, 'A', 'Tính góc giữa pháp tuyến $\\vec{n}$ và $\\vec{B}$: $\\alpha = 90^\\circ - 30^\\circ = 60^\\circ$.', '$\\Phi = 0{,}4 \\times 0{,}1 \\times \\cos 60^\\circ = 0{,}020\\text{ Wb}$.', 'Chọn A.', 'Dùng thẳng $\\cos 30^\\circ$ ra $0{,}035\\text{ Wb}$.', 'Đọc thật kỹ "mặt phẳng khung" hay "pháp tuyến".'],
  [212, 'A', 'Cảm ứng điện từ chỉ xuất hiện khi $\\Phi$ biến thiên.', 'Tịnh tiến trong từ trường đều rộng làm $B, S, \\alpha$ đều không đổi nên $\\Delta\\Phi = 0$.', 'Chọn A.', 'Nghĩ cứ chuyển động là có dòng cảm ứng.', 'Phải có sự THAY ĐỔI từ thông qua mạch kín.'],
  [213, 'B', 'Định luật Lenz: chống lại sự lại gần.', 'Tạo ra cực cùng tên (cực Bắc) hướng về nam châm để đẩy cản lại.', 'Chọn B.', 'Chọn nhầm cực Nam.', 'Lại gần thì đẩy (cùng cực), ra xa thì hút (khác cực).'],
  [214, 'B', 'Định luật Lenz: chống lại sự ra xa.', 'Mạch sinh từ trường hút giữ nam châm ngược lại.', 'Chọn B.', 'Nghĩ luôn đẩy nam châm.', 'Chiều dòng cảm ứng bảo toàn năng lượng cơ học.'],
  [215, 'A', 'So sánh $\\cos 0^\\circ = 1$ và $\\cos 90^\\circ = 0$.', 'Từ thông giảm từ $NBS$ về $0$.', 'Chọn A.', 'Đổi nhầm thành $-NBS$.', 'Song song $\\vec{B}$ nghĩa là không có đường sức xuyên qua.'],
  [216, 'D', 'Tính hiệu $\\Phi_2 - \\Phi_1$.', '$\\Phi_1 = +BS$, $\\Phi_2 = BS\\cos 180^\\circ = -BS \\Rightarrow |\\Delta\\Phi| = 2BS$.', 'Chọn D.', 'Cho rằng $\\Delta\\Phi = 0$.', 'Quay $180^\\circ$ đảo ngược hoàn toàn chiều xuyên qua khung.'],
  [217, 'C', 'Định luật Faraday: $|e_{\\text{c}}| = |\\Delta\\Phi / \\Delta t|$.', '$|e_{\\text{c}}| = \\frac{|0{,}2 - 0{,}8|}{0{,}2} = 3{,}0\\text{ V}$.', 'Chọn C.', 'Lấy nhầm $0{,}2 / 0{,}2 = 1$.', 'Dùng hiệu độ lớn $|\\Phi_2 - \\Phi_1|$.'],
  [218, 'C', 'Nhân số vòng $N = 200$.', '$|e_{\\text{c}}| = 200 \\times \\frac{0{,}01}{0{,}5} = 4\\text{ V}$.', 'Chọn C.', 'Quên nhân số vòng $200$.', 'Đọc rõ "từ thông qua mỗi vòng".'],
  [219, 'D', 'Đổi $S = 5\\times 10^{-3}\\text{ m}^2$.', '$|e_{\\text{c}}| = 100 \\times 5\\times 10^{-3} \\times \\frac{0{,}4}{0{,}1} = 2{,}0\\text{ V}$.', 'Chọn D.', 'Sai số mũ $10^{-4}$ khi đổi $\\text{cm}^2$.', 'Kiểm tra $100 \\times 0{,}005 = 0{,}5\\text{ m}^2$ tổng diện tích.'],
  [220, 'D', 'Tính $|e_{\\text{c}}|$ rồi chia $R$.', '$|e_{\\text{c}}| = 50 \\times \\frac{0{,}04}{0{,}2} = 10\\text{ V} \\Rightarrow I_{\\text{c}} = \\frac{10}{4} = 2{,}5\\text{ A}$.', 'Chọn D.', 'Quên chia $R = 4\\,\\Omega$.', 'Áp dụng định luật Ohm $I_{\\text{c}} = |e_{\\text{c}}|/R$.'],
  [221, 'C', 'Nội dung định luật Faraday.', 'Suất điện động cảm ứng tỉ lệ với tốc độ biến thiên từ thông $|\\Delta\\Phi/\\Delta t|$.', 'Chọn C.', 'Nghĩ tỉ lệ với giá trị lớn nhất của $\\Phi$.', 'Từ thông rất lớn nhưng không đổi thì $e_{\\text{c}} = 0$.'],
  [222, 'A', 'Suất điện động chuyển động $e = BLv$.', '$e = 0{,}4 \\times 0{,}5 \\times 5 = 1{,}0\\text{ V}$.', 'Chọn A.', 'Quên nhân tốc độ $v$.', 'Kiểm tra đơn vị $\\text{T}\\cdot\\text{m}\\cdot\\text{m/s} = \\text{V}$.'],
  [223, 'B', 'Ý nghĩa dấu trừ trong Faraday.', 'Dấu trừ biểu thị định luật Lenz về chiều dòng cảm ứng.', 'Chọn B.', 'Nhầm với định luật Ohm.', 'Dấu trừ chỉ chiều chống lại nguyên nhân.'],
  [224, 'D', 'Tính $N \\cdot S \\cdot |\\Delta B / \\Delta t|$.', '$S = 0{,}01\\text{ m}^2 \\Rightarrow |e_{\\text{c}}| = 500 \\times 0{,}01 \\times 0{,}2 = 1{,}0\\text{ V}$.', 'Chọn D.', 'Quên đổi $100\\text{ cm}^2 = 0{,}01\\text{ m}^2$.', 'Tốc độ biến thiên $\\Delta B / \\Delta t$ nhân $NS$ ra ngay vôn.'],

  // Dạng 15 (q225 - q240)
  [225, 'D', 'Nguyên lí chung của máy phát điện.', 'Cơ năng quay khung dây/nam châm biến thành điện năng qua cảm ứng điện từ.', 'Chọn D.', 'Nhầm sang hiện tượng quang điện.', 'Pin mặt trời mới dùng quang điện.'],
  [226, 'B', 'Dùng $f = np$ ($n$ vòng/giây).', '$f = 25 \\times 2 = 50\\text{ Hz}$.', 'Chọn B.', 'Chia thêm $60$ không cần thiết.', 'Kiểm tra đơn vị tốc độ quay: vòng/s hay vòng/phút.'],
  [227, 'D', 'Rút $n = 60f/p$.', '$n = \\frac{60 \\times 50}{5} = 600$ vòng/phút.', 'Chọn D.', 'Quên nhân $60$.', 'Thử lại: $600/60 \\times 5 = 50\\text{ Hz}$.'],
  [228, 'B', 'Áp dụng $E_0 = NBS\\omega$.', '$E_0 = 100 \\times \\frac{1}{\\pi} \\times 0{,}02 \\times 100\\pi = 200\\text{ V}$.', 'Chọn B.', 'Quên nhân $\\omega$.', 'Số $\\pi$ triệt tiêu rất gọn.'],
  [229, 'C', 'Thiết kế công nghiệp máy phát lớn.', 'Cho nam châm quay (roto) để tránh lấy điện áp cao qua bộ góp điện chổi than.', 'Chọn C.', 'Nghĩ luôn phải quay cuộn dây.', 'Lấy điện trực tiếp từ cuộn stato cố định an toàn và bền hơn.'],
  [230, 'D', '$f = np \\propto n$ và $E_0 = NBS\\omega \\propto n$.', 'Cả tần số lẫn biên độ suất điện động đều tăng gấp đôi.', 'Chọn D.', 'Tưởng $f$ không đổi như khi qua máy biến áp.', 'Quay nhanh hơn thay đổi cả tần số lẫn điện áp phát.'],
  [231, 'C', 'Đặc điểm dòng điện xoay chiều 3 pha.', 'Ba cuộn dây đặt lệch nhau $120^\\circ = \\frac{2\\pi}{3}$ trên stato.', 'Chọn C.', 'Nhầm sang vuông pha $\\pi/2$.', 'Một vòng $360^\\circ$ chia đều $3$ cuộn được $120^\\circ$.'],
  [232, 'B', 'Tính $f = np/60$ rồi $\\omega = 2\\pi f$.', '$f = \\frac{1000 \\times 3}{60} = 50\\text{ Hz} \\Rightarrow \\omega = 100\\pi\\text{ rad/s}$.', 'Chọn B.', 'Nhầm $f$ với $\\omega$.', '$50\\text{ Hz}$ tương ứng $\\omega = 100\\pi\\text{ rad/s}$.'],
  [233, 'C', 'Liên hệ $U_0 = U\\sqrt{2}$.', '$U_0 = 220\\sqrt{2} \\approx 311\\text{ V}$.', 'Chọn C.', 'Chia cho $\\sqrt{2}$ thay vì nhân.', 'Giá trị cực đại luôn lớn hơn hiệu dụng.'],
  [234, 'C', 'Đọc từ $i = I_0\\cos(\\omega t + \\varphi)$.', '$I = 4\\sqrt{2}/\\sqrt{2} = 4\\text{ A}$; $T = 2\\pi/(100\\pi) = 0{,}02\\text{ s}$.', 'Chọn C.', 'Quên chia $\\sqrt{2}$ cho $I_0$.', 'Tần số $50\\text{ Hz}$ luôn có chu kì $T = 0{,}02\\text{ s}$.'],
  [235, 'A', 'Thiết bị đo xoay chiều chuẩn.', 'Ampe kế và vôn kế xoay chiều đo giá trị hiệu dụng.', 'Chọn A.', 'Nhầm sang giá trị cực đại.', 'Chỉ dao động kí mới đọc trực tiếp đỉnh $I_0$.'],
  [236, 'A', 'Dùng $P = I^2R$ với $I = 2\\text{ A}$.', '$P = 2^2 \\times 50 = 200\\text{ W}$.', 'Chọn A.', 'Dùng nhầm $I_0 = 2\\sqrt{2}$ ra $400\\text{ W}$.', 'Công suất nhiệt luôn dùng giá trị hiệu dụng.'],
  [237, 'D', 'Thay $t = 0$ vào biểu thức $i$.', '$i(0) = 5\\cos(-\\pi/3) = 5 \\times 0{,}5 = 2{,}5\\text{ A}$.', 'Chọn D.', 'Nhầm $\\cos(-\\pi/3) = -0{,}5$.', 'Hàm $\\cos$ là hàm chẵn: $\\cos(-\\alpha) = \\cos\\alpha$.'],
  [238, 'A', 'Dùng $I = P/U$ và $R = U^2/P$.', '$I = 1100/220 = 5\\text{ A}$; $R = 220/5 = 44\\,\\Omega$.', 'Chọn A.', 'Chia sai $U$ và $P$.', 'Kiểm tra lại $I^2R = 25 \\times 44 = 1100\\text{ W}$.'],
  [239, 'B', 'Mỗi chu kì dòng đổi chiều $2$ lần.', 'Với $f = 50\\text{ Hz}$: $2 \\times 50 = 100$ lần mỗi giây.', 'Chọn B.', 'Trả lời $50$ lần.', 'Nửa chu kì dương, nửa chu kì âm → 2 lần đổi chiều/chu kì.'],
  [240, 'A', 'Tính $Q = (U^2/R)\\cdot t$ với $U = 100\\text{ V}$.', '$P = 100^2/100 = 100\\text{ W} \\Rightarrow Q = 100 \\times 60 = 6000\\text{ J}$.', 'Chọn A.', 'Dùng nhầm $U_0$ ra $12000\\text{ J}$ hoặc quên đổi $1$ phút $= 60\\text{ s}$.', 'Luôn dùng hiệu dụng và thời gian tính bằng giây.'],

  // Dạng 16 (q241 - q256)
  [241, 'B', 'Dùng $U_2 = U_1(N_2/N_1)$.', '$U_2 = 220 \\times \\frac{50}{1000} = 11\\text{ V}$.', 'Chọn B.', 'Đảo ngược tỉ số $N_1/N_2$.', 'Máy hạ áp ($N_2 < N_1$) cho $U_2 < U_1$.'],
  [242, 'A', 'Tỉ số $N_2/N_1 = U_2/U_1$.', '$N_2/N_1 = 220/11 = 20 \\Rightarrow N_2 = 20N_1$.', 'Chọn A.', 'Chọn máy hạ áp.', 'Truyền tải xa luôn cần tăng áp trước rồi mới hạ áp gần nơi tiêu thụ.'],
  [243, 'D', 'Dòng một chiều không đổi tạo từ thông không đổi.', '$\\Delta\\Phi = 0 \\Rightarrow U_2 = 0\\text{ V}$.', 'Chọn D.', 'Áp dụng công thức tỉ số cho nguồn 1 chiều.', 'Máy biến áp CHỈ hoạt động với dòng điện xoay chiều.'],
  [244, 'B', 'Máy lí tưởng: $U_1I_1 = U_2I_2$.', '$I_1 = \\frac{11 \\times 4}{220} = 0{,}2\\text{ A}$.', 'Chọn B.', 'Dùng nhầm tỉ số thuận $I_1/I_2 = U_1/U_2$.', 'Điện áp tăng thì cường độ dòng giảm tương ứng.'],
  [245, 'B', 'Bảo toàn công suất và giữ nguyên tần số.', 'Tăng áp $5$ lần thì dòng điện giảm $5$ lần và tần số giữ nguyên.', 'Chọn B.', 'Tưởng máy biến áp tự tạo thêm năng lượng.', 'Không có thiết bị thụ động nào tăng công suất.'],
  [246, 'C', 'Hao phí $\\Delta P = R P^2 / U^2$.', 'Tăng $U$ lên $5$ lần giúp giảm hao phí $5^2 = 25$ lần.', 'Chọn C.', 'Nhầm giảm tuyến tính $5$ lần.', 'Bình phương ở mẫu $U^2$ là lí do dùng lưới $500\\text{ kV}$ Bắc – Nam.'],
  [247, 'C', 'Tính $I = P/U$ rồi $\\Delta P = I^2R$.', '$I = 100000/10000 = 10\\text{ A} \\Rightarrow \\Delta P = 10^2 \\times 5 = 500\\text{ W}$.', 'Chọn C.', 'Quên đổi kW, kV về W, V.', 'Hao phí chỉ chiếm $0{,}5\\%$ công suất phát.'],
  [248, 'D', 'Dùng $N_2 = N_1(U_2/U_1)$.', '$N_2 = 2200 \\times \\frac{5}{220} = 50$ vòng.', 'Chọn D.', 'Chia nhầm $220/5$.', 'Kiểm tra mỗi vòng ứng $0{,}1\\text{ V}$.'],
  [249, 'D', 'Nguyên lí bếp từ.', 'Từ trường biến thiên tạo dòng điện Foucault trực tiếp làm nóng đáy nồi sắt từ.', 'Chọn D.', 'Nhầm với bếp hồng ngoại.', 'Mặt kính bếp từ bản thân không phát nhiệt đỏ.'],
  [250, 'A', 'Điều kiện sinh dòng Foucault.', 'Thủy tinh và gốm là chất cách điện nên không thể hình thành dòng điện xoáy bên trong.', 'Chọn A.', 'Nghĩ do khối lượng nhẹ.', 'Nồi nấu bếp từ cần có đáy dẫn điện nhiễm từ.'],
  [251, 'B', 'Sạc cảm ứng từ trường biến thiên.', 'Cấu tạo tương đương một máy biến áp có lõi là không khí.', 'Chọn B.', 'Nhầm với pin mặt trời.', 'Đế sạc truyền năng lượng qua từ thông biến thiên.'],
  [252, 'A', 'Nguyên lí pickup ghi ta điện.', 'Dây sắt từ rung trước nam châm làm đổi từ thông trong cuộn pickup sinh tín hiệu điện.', 'Chọn A.', 'Nhầm với ghi ta thùng cộng hưởng không khí.', 'Nhờ đó ghi ta điện cần dây kim loại nhiễm từ.'],
  [253, 'A', 'Giảm tổn hao do dòng Foucault.', 'Các lá thép mỏng cách điện làm giảm diện tích vòng kín của dòng Foucault và tăng điện trở.', 'Chọn A.', 'Chọn ngược lại là tăng dòng Foucault.', 'Phân biệt khi nào cần tận dụng (bếp từ) và khi nào cần hạn chế (biến áp).'],
  [254, 'D', 'Ứng dụng phanh từ không tiếp xúc.', 'Lực từ do dòng Foucault luôn chống lại chuyển động giúp hãm êm không mòn má phanh.', 'Chọn D.', 'Nhầm với phanh ma sát cơ khí.', 'Định luật Lenz quyết định chiều lực hãm ngược chiều chạy.'],
  [255, 'C', 'Ứng dụng dòng Foucault trong đo lường.', 'Đĩa nhôm chuyển động cắt đường sức nam châm sinh dòng Foucault tạo mô-men hãm.', 'Chọn C.', 'Nghĩ do ma sát ổ trục.', 'Càng quay nhanh lực hãm Foucault càng lớn.'],
  [256, 'C', 'Cần tốc độ biến thiên từ thông lớn.', 'Dòng xoay chiều tần số cao tạo $|\\Delta\\Phi/\\Delta t|$ rất lớn, nung nóng kim loại cực nhanh.', 'Chọn C.', 'Chọn dòng một chiều không đổi.', 'Nếu dùng dòng không đổi sẽ không có dòng cảm ứng nào.'],

  // Dạng 17 (q257 - q272)
  [257, 'D', 'Hai đặc tính cốt lõi của sóng điện từ.', 'Sóng điện từ là sóng ngang và truyền tốt trong chân không.', 'Chọn D.', 'Nhầm với sóng âm là sóng dọc cần môi trường vật chất.', 'Ánh sáng Mặt Trời truyền qua vũ trụ chân không chính là sóng điện từ.'],
  [258, 'B', 'Quan hệ vuông góc tam diện thuận.', '$\\vec{E}, \\vec{B}, \\vec{v}$ luôn đôi một vuông góc với nhau.', 'Chọn B.', 'Nghĩ $\\vec{E}$ và $\\vec{B}$ song song.', 'Vì vuông góc hướng truyền $\\vec{v}$ nên sóng điện từ là sóng ngang.'],
  [259, 'D', 'Pha của điện trường và từ trường sóng điện từ.', 'Trong sóng điện từ lan truyền, $\\vec{E}$ và $\\vec{B}$ luôn dao động cùng pha.', 'Chọn D.', 'Nhầm sang mạch LC lệch pha $\\pi/2$.', 'Cùng cực đại và cùng bằng $0$ tại cùng một thời điểm.'],
  [260, 'D', 'Giả thuyết Maxwell.', 'Từ trường biến thiên sinh ra điện trường xoáy (đường sức khép kín).', 'Chọn D.', 'Nhầm với điện trường tĩnh xuất phát từ điện tích.', 'Hai trường biến thiên luôn sinh ra nhau tạo sóng điện từ.'],
  [261, 'B', 'Tốc độ ánh sáng chân không.', '$c \\approx 3 \\times 10^8\\text{ m/s}$ ($300000\\text{ km/s}$).', 'Chọn B.', 'Nhầm $3 \\times 10^5\\text{ m/s}$ thay vì km/s.', 'Chú ý phân biệt mét và kilômét.'],
  [262, 'B', 'Bất biến khi qua mặt phân cách.', 'Tần số sóng luôn không đổi khi truyền giữa các môi trường khác nhau.', 'Chọn B.', 'Nhầm bước sóng không đổi.', 'Vào nước tốc độ giảm nên bước sóng giảm tương ứng.'],
  [263, 'A', 'Tam diện thuận $(\\vec{E}, \\vec{B}, \\vec{v})$.', 'Áp dụng $\\vec{E} \\times \\vec{B}$ cùng hướng $\\vec{v}$ ($+x \\times +y = +z$): $\\vec{B}$ hướng Bắc ($+y$).', 'Chọn A.', 'Xác định ngược dấu sang Nam.', 'Dùng quy tắc bàn tay phải xoay từ $\\vec{E}$ sang $\\vec{B}$ ngón cái chỉ $\\vec{v}$.'],
  [264, 'A', 'Phân biệt sóng điện từ và sóng cơ.', 'Sóng điện từ lan truyền được trong chân không, sóng âm thì không.', 'Chọn A.', 'Đảo ngược hai vế.', 'Sóng điện từ là trường biến thiên, không cần hạt vật chất truyền dao động.'],
  [265, 'C', 'Dùng $\\lambda = c/f$.', '$f = 6\\times 10^7\\text{ Hz} \\Rightarrow \\lambda = \\frac{3\\times 10^8}{6\\times 10^7} = 5\\text{ m}$.', 'Chọn C.', 'Đổi sai $\\text{MHz} = 10^6\\text{ Hz}$.', 'Luôn viết rõ số mũ $10^6$ cho MHz.'],
  [266, 'A', 'Đổi $2{,}5\\text{ GHz} = 2{,}5\\times 10^9\\text{ Hz}$.', '$\\lambda = \\frac{3\\times 10^8}{2{,}5\\times 10^9} = 0{,}12\\text{ m} = 12\\text{ cm}$.', 'Chọn A.', 'Nhầm $\\text{GHz} = 10^6\\text{ Hz}$.', '$1\\text{ GHz} = 10^9\\text{ Hz}$; $0{,}12\\text{ m} = 12\\text{ cm}$.'],
  [267, 'C', 'Thang sóng điện từ chuẩn.', 'Vô tuyến > hồng ngoại > nhìn thấy > tử ngoại > tia X > gamma.', 'Chọn C.', 'Đọc ngược chiều tăng/giảm.', 'Bước sóng giảm thì tần số và năng lượng photon tăng.'],
  [268, 'A', 'Ứng dụng tia X.', 'Tia X đâm xuyên mô mềm mạnh nhưng bị xương và kim loại cản lại.', 'Chọn A.', 'Nhầm sang tia hồng ngoại.', 'Hồng ngoại dùng sưởi ấm và đo thân nhiệt.'],
  [269, 'C', 'Đổi $600\\text{ nm} = 6\\times 10^{-7}\\text{ m}$.', '$f = \\frac{3\\times 10^8}{6\\times 10^{-7}} = 5 \\times 10^{14}\\text{ Hz}$.', 'Chọn C.', 'Đổi sai $\\text{nm} = 10^{-9}\\text{ m}$.', 'Ánh sáng nhìn thấy luôn có tần số cỡ $10^{14}\\text{ Hz}$.'],
  [270, 'D', 'Ứng dụng tia hồng ngoại.', 'Remote dùng LED phát tia hồng ngoại không nhìn thấy được.', 'Chọn D.', 'Nhầm với tia tử ngoại.', 'Tia tử ngoại có hại cho mắt nên không dùng chiếu trong phòng khách.'],
  [271, 'C', 'Dùng $t = s/c$.', '$s = 3{,}6\\times 10^7\\text{ m} \\Rightarrow t = \\frac{3{,}6\\times 10^7}{3\\times 10^8} = 0{,}12\\text{ s}$.', 'Chọn C.', 'Quên đổi $36000\\text{ km} = 3{,}6\\times 10^7\\text{ m}$.', 'Sóng điện từ đi từ vệ tinh địa tĩnh xuống mất khoảng $0{,}12\\text{ s}$.'],
  [272, 'B', 'Tính $\\lambda = cT$ và $f = 1/T$.', '$\\lambda = 3\\times 10^8 \\times 10^{-7} = 30\\text{ m}$; $f = 10^7\\text{ Hz} = 10\\text{ MHz}$.', 'Chọn B.', 'Đổi nhầm $10^7\\text{ Hz}$ thành $1\\text{ MHz}$.', 'Thử lại: $30 \\times 10^7 = 3\\times 10^8$.']
];

export const g12PhysicsModule3Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `phy12-s${suffix}`,
      courseId: 'grade12:physics',
      moduleId: 'phy12-m3',
      questionId: `phy12-q${suffix}`,
      recognition,
      detailedSteps: [
        { order: 1, title: 'Phân tích & tính toán', explanation: calculation },
        { order: 2, title: 'Kết luận', explanation: conclusion }
      ],
      finalAnswer: answer,
      commonMistakes: [mistake],
      reviewSuggestions: [review]
    };
  }
);

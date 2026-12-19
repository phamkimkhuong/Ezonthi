import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [161, 'C', 'Dạng khử mạnh nhất ứng với $E^\\circ$ nhỏ nhất.', 'Vì $-2{,}36 < -0{,}76 < +0{,}34 < +0{,}80$, nên Mg dễ nhường electron nhất (tính khử mạnh nhất).', 'Chọn C.', 'Chọn nhầm kim loại có $E^\\circ$ lớn nhất là Ag.', '$E^\\circ$ càng nhỏ (âm càng lớn) → kim loại khử càng mạnh.'],
  [162, 'A', 'Ion oxi hoá mạnh nhất nằm ở cặp có $E^\\circ$ lớn nhất.', 'Giá trị $+0{,}80\\text{ V}$ lớn nhất nên $\\text{Ag}^+$ nhận electron mạnh nhất.', 'Chọn A.', 'Nhầm lẫn tính oxi hoá của ion với tính khử của kim loại.', '$E^\\circ$ lớn → ion oxi hoá mạnh.'],
  [163, 'D', 'Điện cực chuẩn dùng làm mốc đo $E^\\circ$ của mọi cặp khác.', 'Ở mọi nhiệt độ chuẩn, $E^\\circ_{2\\text{H}^+/\\text{H}_2}$ được quy ước đúng bằng $0{,}00\\text{ V}$.', 'Chọn D.', 'Nhầm với giá trị $+0{,}34\\text{ V}$ của đồng.', 'Mốc chuẩn hydrogen luôn là $0{,}00\\text{ V}$.'],
  [164, 'B', 'Áp dụng quy tắc alpha: oxi hoá mạnh + khử mạnh → yếu hơn.', 'Vì $+0{,}77 > +0{,}34$, $\\text{Fe}^{3+}$ oxi hoá được Cu thành $\\text{Cu}^{2+}$; còn $+0{,}80 > +0{,}77$ nên $\\text{Fe}^{3+}$ không oxi hoá được Ag.', 'Chọn B.', 'Nghĩ đồng không tan được trong dung dịch muối sắt(III).', 'Cu tan trong $\\text{FeCl}_3$ tạo $\\text{CuCl}_2$ và $\\text{FeCl}_2$.'],
  [165, 'D', '$E^\\circ$ là đại lượng cường độ, không phụ thuộc hệ số tỉ lượng.', 'Do $\\Delta G^\\circ = -nFE^\\circ$, khi tăng $n$ gấp đôi thì $\\Delta G^\\circ$ tăng gấp đôi nhưng $E^\\circ$ không đổi.', 'Chọn D.', 'Nhân $E^\\circ$ với hệ số 2 như biến thiên enthalpy $\\Delta H$.', 'Hệ số cân bằng KHÔNG bao giờ nhân vào $E^\\circ$.'],
  [166, 'A', 'Ion có $E^\\circ$ cao hơn (tính oxi hoá mạnh hơn) phản ứng trước.', 'Vì $-0{,}13 > -0{,}14 > -0{,}26$, nên $\\text{Pb}^{2+}$ bị Ni khử thành Pb trước tiên.', 'Chọn A.', 'Chọn nhầm $\\text{Sn}^{2+}$ do gần Ni hơn.', 'Cách xa nhau nhất về $E^\\circ$ → ưu tiên phản ứng trước.'],
  [167, 'C', 'Vì $\\text{AgNO}_3$ dư và $E^\\circ_{\\text{Ag}^+/\\text{Ag}} > E^\\circ_{\\text{Fe}^{3+}/\\text{Fe}^{2+}}$, $\\text{Fe}^{2+}$ tiếp tục bị oxi hoá lên $\\text{Fe}^{3+}$.', 'Ban đầu Fe $\\to \\text{Fe}^{2+}$; do dư $\\text{Ag}^+$, xảy ra tiếp $\\text{Fe}^{2+} + \\text{Ag}^+ \\to \\text{Fe}^{3+} + \\text{Ag}$.', 'Chọn C.', 'Dừng lại ở muối $\\text{Fe}^{2+}$.', '$\\text{AgNO}_3$ dư + Fe → tạo $\\text{Fe}^{3+}$.'],
  [168, 'B', 'Kiểm tra điều kiện $E^\\circ_{\\text{oxi hoá}} > E^\\circ_{\\text{khử}}$.', 'Với Cu + $\\text{Fe}^{2+}$: $E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = -0{,}44 < +0{,}34 = E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}}$ nên không tự xảy ra.', 'Chọn B.', 'Nhầm $\\text{Fe}^{2+}$ với $\\text{Fe}^{3+}$ đều oxi hoá được Cu.', 'Cu tan trong $\\text{Fe}^{3+}$ nhưng KHÔNG tan trong $\\text{Fe}^{2+}$.'],
  [169, 'A', '$E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$.', '$E^\\circ_{\\text{pin}} = 0{,}34 - (-0{,}76) = 1{,}10\\text{ V}$.', 'Chọn A.', 'Cộng đại số thành $-0{,}42\\text{ V}$ rồi đổi dấu.', 'Pin Galvani luôn có $E^\\circ_{\\text{pin}} > 0$.'],
  [170, 'B', 'Anode giải phóng electron nên e đi từ cực âm (−) sang cực dương (+).', 'Tại Zn: $\\text{Zn} \\to \\text{Zn}^{2+} + 2e$. Electron theo dây dẫn ngoài sang Cu để khử $\\text{Cu}^{2+}$.', 'Chọn B.', 'Nhầm chiều electron với chiều dòng điện quy ước (từ + sang −).', 'e⁻ đi từ Anode (−) → Cathode (+) ở mạch ngoài.'],
  [171, 'A', 'Ion âm di chuyển về cốc anode, ion dương về cốc cathode.', 'Cầu muối cho phép ion dịch chuyển qua lại, bù đắp lượng $\\text{Zn}^{2+}$ tăng ở anode và $\\text{Cu}^{2+}$ giảm ở cathode.', 'Chọn A.', 'Cho rằng electron chạy bên trong cầu muối.', 'Dây dẫn dẫn electron; cầu muối dẫn ion.'],
  [172, 'D', 'Lấy hiệu $E^\\circ_{\\text{Cu}} - E^\\circ_{\\text{Mg}}$.', '$E^\\circ_{\\text{pin}} = 0{,}34 - (-2{,}36) = 2{,}70\\text{ V}$.', 'Chọn D.', 'Quên trừ số âm thành $2{,}02\\text{ V}$.', 'Hiệu độ lệch từ $-2{,}36$ đến $+0{,}34$ là $2{,}70$.'],
  [173, 'B', 'Bảo toàn electron: $n_{\\text{Cu}} = n_{\\text{Zn}}$.', '$n_{\\text{Zn}} = 6{,}5/65 = 0{,}1\\text{ mol} \\Rightarrow n_{\\text{Cu}} = 0{,}1\\text{ mol} \\Rightarrow m_{\\text{Cu}} = 6{,}4\\text{ g}$.', 'Chọn B.', 'Cho rằng khối lượng Cu bám bằng đúng $6{,}5\\text{ g}$.', 'Khối lượng mol Cu (64) khác Zn (65).'],
  [174, 'C', '$E^\\circ_X = E^\\circ_{\\text{pin}} + E^\\circ_{\\text{Ni}}$.', '$E^\\circ_X = 1{,}06 + (-0{,}26) = +0{,}80\\text{ V}$ (tương ứng cặp $\\text{Ag}^+/\\text{Ag}$).', 'Chọn C.', 'Trừ nhầm $1{,}06 - (-0{,}26) = 1{,}32\\text{ V}$.', 'Cathode = Pin + Anode.'],
  [175, 'C', 'Phương trình tổng hợp: $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$.', 'Pin nhiên liệu chuyển hoá thẳng năng lượng phản ứng oxi hoá $\\text{H}_2$ thành điện năng với hiệu suất cao và sạch.', 'Chọn C.', 'Nhầm pin nhiên liệu với động cơ nhiệt thông thường.', 'Pin nhiên liệu $\\text{H}_2$–$\\text{O}_2$ → chỉ thải nước.'],
  [176, 'D', 'Cộng đại số các khoảng thế điện cực liên tiếp.', '$E^\\circ_{\\text{Zn-Ag}} = (E^\\circ_{\\text{Ag}} - E^\\circ_{\\text{Pb}}) + (E^\\circ_{\\text{Pb}} - E^\\circ_{\\text{Zn}}) = 0{,}93 + 0{,}63 = 1{,}56\\text{ V}$.', 'Chọn D.', 'Lấy hiệu hai giá trị ra $0{,}30\\text{ V}$.', 'Zn < Pb < Ag nên cộng hai đoạn thế.'],
  [177, 'B', 'Điện phân nóng chảy không có nước; cathode luôn là nơi xảy ra sự khử.', 'Tại cathode (−): $\\text{Na}^+ + 1e \\to \\text{Na}$ (sự khử).', 'Chọn B.', 'Đưa $\\text{H}_2$ vào dù đề là nóng chảy khan.', 'Nóng chảy $\\text{NaCl}$: (−) ra Na, (+) ra $\\text{Cl}_2$.'],
  [178, 'C', 'Tên gọi anode luôn gắn với quá trình oxi hoá.', 'Pin Galvani tự sinh dòng nên cực oxi hoá dư e là (−); bình điện phân dùng nguồn ngoài hút e ra khỏi cực oxi hoá nên là (+).', 'Chọn C.', 'Nhầm dấu điện tích với bản chất oxi hoá/khử.', 'Luôn nhớ câu thần chú: Anode = Oxi hoá, Cathode = Khử.'],
  [179, 'A', 'Cathode khử $\\text{Cu}^{2+}$; anode oxi hoá $\\text{H}_2\\text{O}$ (vì $\\text{SO}_4^{2-}$ bền).', '$2\\text{CuSO}_4 + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{đpdd}} 2\\text{Cu} + \\text{O}_2\\uparrow + 2\\text{H}_2\\text{SO}_4$.', 'Chọn A.', 'Cho rằng $\\text{SO}_4^{2-}$ bị oxi hoá thành $\\text{SO}_2$.', 'Ion gốc acid chứa O ($\\text{SO}_4^{2-}, \\text{NO}_3^-$) không điện phân.'],
  [180, 'B', 'Không có màng ngăn sẽ tạo nước Javel ($\\text{NaClO}$) thay vì $\\text{NaOH}$ tinh khiết.', '$\\text{Cl}_2 + 2\\text{NaOH} \\to \\text{NaCl} + \\text{NaClO} + \\text{H}_2\\text{O}$.', 'Chọn B.', 'Nghĩ màng ngăn giúp thu được Na kim loại.', 'Có màng ngăn → $\\text{NaOH}$; không màng ngăn → Javel.'],
  [181, 'B', 'Sự oxi hoá nước tại anode sinh ra ion $\\text{H}^+$.', 'Tại anode: $2\\text{H}_2\\text{O} \\to \\text{O}_2\\uparrow + 4\\text{H}^+ + 4e$. Nồng độ $\\text{H}^+$ tăng nên pH giảm.', 'Chọn B.', 'Tưởng có $\\text{OH}^-$ sinh ra nên pH tăng.', 'Tạo $\\text{H}_2\\text{SO}_4$ → pH giảm.'],
  [182, 'D', 'Khai thác hiện tượng anode tan để chuyển Cu từ cực thô sang cực sạch.', 'Tại anode (+): Cu tan thành $\\text{Cu}^{2+}$; tại cathode (−): $\\text{Cu}^{2+}$ kết tủa thành Cu tinh khiết.', 'Chọn D.', 'Lắp ngược cực anode và cathode.', 'Tinh luyện/mạ điện: vật cần mạ luôn gắn ở Cathode (−).'],
  [183, 'C', 'Ion có $E^\\circ$ lớn hơn (oxi hoá mạnh hơn) bị khử trước.', '$E^\\circ$: $\\text{Ag}^+/\\text{Ag}$ ($+0{,}80$) > $\\text{Cu}^{2+}/\\text{Cu}$ ($+0{,}34$) > $\\text{Fe}^{2+}/\\text{Fe}$ ($-0{,}44$).', 'Chọn C.', 'Xếp theo chiều tăng tính khử kim loại.', 'Cathode khử theo thứ tự tính oxi hoá giảm dần.'],
  [184, 'A', 'Cả $\\text{Na}^+$ và $\\text{SO}_4^{2-}$ đều không bị điện phân trong dung dịch nước.', 'Phương trình chung: $2\\text{H}_2\\text{O} \\xrightarrow{\\text{đp}} 2\\text{H}_2\\uparrow + \\text{O}_2\\uparrow$. Lượng nước giảm dần nên dung dịch đặc dần.', 'Chọn A.', 'Tưởng có Na kim loại xuất hiện ở cực âm.', '$\\{Na}_2\\text{SO}_4$, $\\text{KNO}_3$ → bản chất chỉ là điện phân nước.'],
  [185, 'C', 'Ion $\\text{Ag}^+$ trao đổi $n = 1$ electron.', '$n_e = \\frac{2\\times 965}{96500} = 0{,}02\\text{ mol} = n_{\\text{Ag}} \\Rightarrow m_{\\text{Ag}} = 0{,}02\\times 108 = 2{,}16\\text{ g}$.', 'Chọn C.', 'Chia nhầm $n = 2$ như đồng.', '$\\{Ag}^+$ chỉ nhận $1e$ ($n=1$).'],
  [186, 'C', 'Dùng $m = \\frac{AIt}{nF}$ với $A = 64, n = 2$.', '$n_e = \\frac{5\\times 1930}{96500} = 0{,}1\\text{ mol} \\Rightarrow n_{\\text{Cu}} = 0{,}05\\text{ mol} \\Rightarrow m_{\\text{Cu}} = 3{,}2\\text{ g}$.', 'Chọn C.', 'Quên chia 2 cho hoá trị Cu.', '$\\{Cu}^{2+}$ nhận $2e$ nên $n_{\\text{Cu}} = n_e / 2$.'],
  [187, 'D', 'Bán phản ứng: $2\\text{Cl}^- \\to \\text{Cl}_2 + 2e$ ($n_{\\text{Cl}_2} = n_e / 2$).', '$n_e = \\frac{10\\times 1930}{96500} = 0{,}2\\text{ mol} \\Rightarrow n_{\\text{Cl}_2} = 0{,}1\\text{ mol} \\Rightarrow V = 0{,}1\\times 24{,}79 = 2{,}479\\text{ L}$.', 'Chọn D.', 'Dùng sai hằng số $22{,}4$ hoặc quên chia $2$.', 'Ở đkc GDPT 2018: $V_m = 24{,}79\\text{ L/mol}$.'],
  [188, 'A', '$\\{Al}^{3+} + 3e \\to \\text{Al}$, nên $n_e = 3n_{\\text{Al}}$.', '$n_{\\text{Al}} = 5{,}4/27 = 0{,}2\\text{ mol} \\Rightarrow n_e = 0{,}6\\text{ mol} \\Rightarrow t = \\frac{0{,}6\\times 96500}{10} = 5790\\text{ s}$.', 'Chọn A.', 'Quên nhân hệ số $3$ của electron.', '1 mol Al tương ứng 3 mol electron.'],
  [189, 'B', 'Tại anode: $2\\text{H}_2\\text{O} \\to \\text{O}_2 + 4\\text{H}^+ + 4e$ ($n_{\\text{O}_2} = n_e / 4$).', '$n_{\\text{O}_2} = 0{,}2/4 = 0{,}05\\text{ mol} \\Rightarrow V_{\\text{O}_2} = 0{,}05\\times 24{,}79 = 1{,}2395\\text{ L}$.', 'Chọn B.', 'Chia nhầm cho $2$ thay vì $4$.', '1 mol $\\text{O}_2$ ứng với **4** mol electron.'],
  [190, 'D', 'Đổi $32\\text{ phút } 10\\text{ giây} = 32\\times 60 + 10 = 1930\\text{ s}$.', '$n_e = \\frac{0{,}5\\times 1930}{96500} = 0{,}01\\text{ mol} \\Rightarrow m_{\\text{Ag}} = 0{,}01\\times 108 = 1{,}08\\text{ g}$.', 'Chọn D.', 'Quên đổi phút sang giây.', '$1930\\text{ s}$ và $965\\text{ s}$ là các bội đẹp của $96500$.'],
  [191, 'D', 'Mắc nối tiếp nên cường độ và thời gian bằng nhau → $n_e$ hai bình bằng nhau.', '$n_{\\text{Cu}} = 0{,}05 \\Rightarrow n_e = 0{,}1\\text{ mol} \\Rightarrow n_{\\text{Ag}} = 0{,}1\\text{ mol} \\Rightarrow m_{\\text{Ag}} = 10{,}8\\text{ g}$.', 'Chọn D.', 'Cho rằng số mol kim loại hai bình bằng nhau.', 'Bình nối tiếp: bằng nhau về $n_e$, không phải số mol kim loại.'],
  [192, 'A', 'Kiểm tra lượng $\\text{Cu}^{2+}$ tối đa có thể bị khử trước khi điện phân nước.', '$0{,}1\\text{ mol Cu}^{2+}$ chỉ nhận tối đa $0{,}2\\text{ mol } e$ tạo $6{,}4\\text{ g}$ Cu. Còn dư $0{,}1\\text{ mol } e$ khử nước tạo $0{,}05\\text{ mol } \\text{H}_2$.', 'Chọn A.', 'Lấy luôn $0{,}3 / 2 = 0{,}15\\text{ mol}$ Cu vượt lượng muối ban đầu.', 'Luôn so sánh $n_e$ với $2n_{\\text{Cu}^{2+}}$ để biết nước có điện phân hay không.']
];

export const g12ChemistryModule5Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `chem12-s${suffix}`,
      courseId: 'grade12:chemistry',
      moduleId: 'chem12-m5',
      questionId: `chem12-q${suffix}`,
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

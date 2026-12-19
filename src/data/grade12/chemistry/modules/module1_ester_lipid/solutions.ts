import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [1, 'A', 'Đọc gốc alcohol $\\text{CH}_3-$ trước, gốc acid $\\text{CH}_3\\text{COO}-$ sau.', 'Gốc $\\text{CH}_3-$ là methyl, $\\text{CH}_3\\text{COO}-$ là acetate → methyl acetate.', 'Chọn A.', 'Đọc nhầm từ trái sang phải.', 'Luôn đọc gốc gắn với O đơn trước.'],
  [2, 'D', 'Ester đơn chức no có 1 liên kết $\\pi$ ở nhóm $\\text{C}=\\text{O}$.', 'Độ bất bão hòa $k = 1 \\Rightarrow \\text{C}_n\\text{H}_{2n}\\text{O}_2$, nhỏ nhất là $\\text{HCOOCH}_3$ ($n = 2$).', 'Chọn D.', 'Nhầm $n \\ge 1$ của carboxylic acid.', 'Acid bắt đầu từ $\\text{HCOOH}$ ($n=1$); ester từ $\\text{HCOOCH}_3$ ($n=2$).'],
  [3, 'A', 'Liên kết hydrogen liên phân tử làm tăng mạnh nhiệt độ sôi.', 'Ester không còn nguyên tử H linh động gắn với O nên không tự tạo liên kết hydrogen giữa các phân tử.', 'Chọn A.', 'Cho rằng ester không tan trong nước vì có khối lượng lớn.', 'Không có $-\\text{OH}$ → không tạo H-bond liên phân tử.'],
  [4, 'C', 'Cắt liên kết acyl–oxy ở nhóm $-\\text{COO}-$.', '$\\text{CH}_3\\text{COOCH}_2\\text{CH}_2\\text{CH}_3 + \\text{KOH} \\to \\text{CH}_3\\text{COOK} + \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}$.', 'Chọn C.', 'Đưa $\\text{K}$ gắn vào gốc alcohol.', 'Kim loại kiềm luôn đi vào muối acid.'],
  [5, 'C', 'Alcohol có nhóm $-\\text{OH}$ gắn trên C nối đôi không bền.', '$\\text{CH}_2=\\text{CH}-\\text{OH}$ tự chuyển vị ngay thành $\\text{CH}_3\\text{CHO}$ (acetaldehyde).', 'Chọn C.', 'Viết sản phẩm giữ nguyên vinyl alcohol.', 'Vinyl ester thủy phân tạo aldehyde.'],
  [6, 'D', 'Tính số mol $\\text{HCOOC}_2\\text{H}_5$ ($M = 74$) rồi nhân $M_{\\text{HCOONa}} = 68$.', '$n = 14{,}8/74 = 0{,}2\\text{ mol} \\Rightarrow m_{\\text{HCOONa}} = 0{,}2 \\times 68 = 13{,}6\\text{ g}$.', 'Chọn D.', 'Dùng nhầm $M_{\\text{CH}_3\\text{COONa}} = 82$.', 'Kiểm tra kỹ công thức acid formate $\\text{HCOONa}$ ($M=68$).'],
  [7, 'C', 'Phản ứng ester hoá từ carboxylic acid và alcohol tương ứng.', '$\\text{CH}_3\\text{COOH} + (\\text{CH}_3)_2\\text{CHCH}_2\\text{CH}_2\\text{OH} \\xrightleftharpoons{\\text{H}_2\\text{SO}_4\\text{ đặc}, t^\\circ} \\text{isoamyl acetate} + \\text{H}_2\\text{O}$.', 'Chọn C.', 'Chọn nhầm formic acid.', 'Đuôi acetate bắt nguồn từ acetic acid.'],
  [8, 'C', 'Liệt kê lần lượt theo mạch acid: HCOO–, $\\text{CH}_3\\text{COO}$–, $\\text{C}_2\\text{H}_5\\text{COO}$–.', 'Gồm: $\\text{HCOOCH}_2\\text{CH}_2\\text{CH}_3$, $\\text{HCOOCH(CH}_3)_2$, $\\text{CH}_3\\text{COOC}_2\\text{H}_5$, $\\text{C}_2\\text{H}_5\\text{COOCH}_3$ (đúng 4 ester).', 'Chọn C.', 'Đếm lẫn cả carboxylic acid ($2$ đồng phân).', 'Đề chỉ hỏi ester thì công thức nhanh $2^{n-2}$ ($n \\le 4$).'],
  [9, 'A', 'Định nghĩa chất béo (triglyceride).', 'Chất béo được cấu tạo từ glycerol $\\text{C}_3\\text{H}_5(\\text{OH})_3$ và các gốc acid béo (thường $12$–$24$ carbon, số C chẵn).', 'Chọn A.', 'Nhầm chất béo với protein cấu tạo từ amino acid.', 'Lipid gồm chất béo, sáp, steroid, phospholipid.'],
  [10, 'B', 'Stearic acid là acid béo no có $18$ carbon.', 'Stearic: $\\text{C}_{17}\\text{H}_{35}\\text{COOH}$; palmitic: $\\text{C}_{15}\\text{H}_{31}\\text{COOH}$; oleic: $\\text{C}_{17}\\text{H}_{33}\\text{COOH}$; linoleic: $\\text{C}_{17}\\text{H}_{31}\\text{COOH}$.', 'Chọn B.', 'Lẫn tristearin với triolein.', 'Số H giảm 2 mỗi khi thêm 1 nối đôi C=C.'],
  [11, 'D', 'Nối đôi cis làm gấp khúc mạch carbon, giảm tương tác van der Waals.', 'Các gốc acid béo không no khiến phân tử chất béo khó xếp chặt, dẫn tới nhiệt độ nóng chảy thấp (thể lỏng).', 'Chọn D.', 'Cho rằng dầu ăn tan tốt trong nước.', 'Không no → lỏng; no → rắn.'],
  [12, 'A', 'Môi trường kiềm luôn tạo **muối** của acid béo và **glycerol**.', '$(\\text{C}_{17}\\text{H}_{33}\\text{COO})_3\\text{C}_3\\text{H}_5 + 3\\text{NaOH} \\to 3\\text{C}_{17}\\text{H}_{33}\\text{COONa} + \\text{C}_3\\text{H}_5(\\text{OH})_3$.', 'Chọn A.', 'Ghi sản phẩm tự do là oleic acid (đó là môi trường acid).', 'Môi trường kiềm → muối + glycerol.'],
  [13, 'B', 'Làm no các liên kết đôi $\\text{C}=\\text{C}$ trong gốc acid béo.', '$(\\text{C}_{17}\\text{H}_{33}\\text{COO})_3\\text{C}_3\\text{H}_5 + 3\\text{H}_2 \\xrightarrow{\\text{Ni}, t^\\circ} (\\text{C}_{17}\\text{H}_{35}\\text{COO})_3\\text{C}_3\\text{H}_5$.', 'Chọn B.', 'Chọn nhầm phản ứng xà phòng hoá.', 'Hydrogen hoá biến dầu lỏng thành mỡ/bơ rắn.'],
  [14, 'B', 'Kí hiệu omega đánh số từ đầu mạch đối diện nhóm carboxyl.', 'Đầu methyl ($-\\text{CH}_3$) là vị trí $\\omega$-1; nối đôi đầu tiên ở C số 3 gọi là omega-3 (ở C số 6 là omega-6).', 'Chọn B.', 'Đánh số từ nhóm carboxyl (đó là vị trí thông thường).', 'Omega-3 = đếm 3 từ đuôi $-\\text{CH}_3$.'],
  [15, 'D', 'Mỗi mol chất béo luôn tạo đúng $1$ mol glycerol ($M = 92$).', '$n_{\\text{tristearin}} = 17{,}8/890 = 0{,}02\\text{ mol} \\Rightarrow m_{\\text{glycerol}} = 0{,}02 \\times 92 = 1{,}84\\text{ g}$.', 'Chọn D.', 'Nhân nhầm hệ số 3 vào số mol glycerol.', '1 mol triester → 3 mol muối nhưng chỉ 1 mol glycerol.'],
  [16, 'B', 'Dùng bảo toàn khối lượng không cần tìm công thức chất béo.', '$m_{\\text{muối}} = 8{,}58 + 1{,}20 - 0{,}92 = 8{,}86\\text{ kg}$.', 'Chọn B.', 'Cộng luôn khối lượng glycerol vào vế phải.', '$m_{\\text{béo}} + m_{\\text{NaOH}} = m_{\\text{muối}} + m_{\\text{glycerol}}$.'],
  [17, 'B', 'Xà phòng là muối Na/K của acid béo.', 'Sodium stearate là muối Na của stearic acid ($\\text{C}_{17}\\text{H}_{35}\\text{COOH}$).', 'Chọn B.', 'Chọn nhầm glycerol (chỉ là sản phẩm phụ).', 'Đuôi mạch dài C15–C17 + $-\\text{COONa}$ là xà phòng.'],
  [18, 'A', 'Nhóm ion phân cực luôn tương tác tốt với nước.', 'Ion carboxylate $-\\text{COO}^-$ mang điện tích âm nên tạo lực hút tĩnh điện mạnh với phân tử nước phân cực.', 'Chọn A.', 'Đảo ngược vai trò đầu ưa nước và đuôi kị nước.', 'Đuôi C-H kị nước; đầu ion ưa nước.'],
  [19, 'C', 'Giống tan trong giống: hydrocarbon ưa dầu, ion ưa nước.', 'Sự sắp xếp này cô lập vết dầu thành nhũ tương ổn định và dễ dàng bị nước cuốn trôi.', 'Chọn C.', 'Cho đầu phân cực tan vào dầu.', 'Dầu ở lõi → đuôi kị nước hướng vào tâm.'],
  [20, 'B', 'Xà phòng là chất hoạt động bề mặt.', 'Các phân tử hoạt động bề mặt làm giảm sức căng bề mặt của nước, giúp nước len lỏi sâu vào kẽ vải.', 'Chọn B.', 'Nghĩ xà phòng tăng sức căng bề mặt.', 'Chất hoạt động bề mặt = giảm sức căng bề mặt.'],
  [21, 'D', 'Nguyên tắc hòa tan “giống tan trong giống”.', 'Chất béo không phân cực không tạo tương tác đủ mạnh với nước phân cực nên cần chất hoạt động bề mặt làm cầu nối.', 'Chọn D.', 'Nghĩ dầu nặng hơn nước (thực tế dầu nhẹ hơn nước).', 'Chất giặt rửa là “cầu nối” giữa dầu và nước.'],
  [22, 'C', 'Nhận diện nhóm chức sulfate $-\\text{OSO}_3\\text{Na}$.', '$\\text{CH}_3[\\text{CH}_2]_{11}\\text{OSO}_3\\text{Na}$ (sodium lauryl sulfate) là thành phần quen thuộc trong dầu gội, kem đánh răng.', 'Chọn C.', 'Nhầm $-\\text{COONa}$ là chất giặt rửa tổng hợp.', '$-\\text{COO}^-$ → xà phòng; $-\\text{OSO}_3^-$ / $-\\text{SO}_3^-$ → tổng hợp.'],
  [23, 'A', 'Xà phòng rất ít tan trong dung dịch $\\text{NaCl}$ bão hòa.', 'Muối NaCl làm giảm độ tan của muối acid béo nên xà phòng đông đặc nổi lên trên, dễ vớt tách khỏi glycerol.', 'Chọn A.', 'Cho rằng NaCl phản ứng hóa học tạo xà phòng.', 'Thêm NaCl bão hòa để kết tinh/tách lớp xà phòng.'],
  [24, 'D', 'Nắm đúng điểm giống và khác về nguồn gốc, nhóm chức, độ phân hủy.', 'Điểm chung cốt lõi là phân tử lưỡng cực (ưa nước + kị nước); khác nhau ở bản chất nhóm ưa nước và độ tan muối $\\text{Ca}^{2+}, \\text{Mg}^{2+}$.', 'Chọn D.', 'Đảo ngược nhóm chức giữa hai loại.', 'Chung cơ chế hoạt động bề mặt, khác nhóm đầu ion.'],
  [25, 'C', 'Kiến thức thực tiễn SGK Hóa học 12 về chất giặt rửa tự nhiên.', 'Bồ hòn, bồ kết giàu saponin — tạo bọt tự nhiên, làm sạch dịu nhẹ và phân hủy sinh học nhanh.', 'Chọn C.', 'Nhầm với cellulose trong bã thực vật.', 'Bồ kết/bồ hòn → Saponin.'],
  [26, 'B', 'Phản ứng trao đổi ion tạo kết tủa muối acid béo.', '$2\\text{RCOO}^- + \\text{Ca}^{2+} \\to (\\text{RCOO})_2\\text{Ca}\\downarrow$, làm hao phí xà phòng và đóng cặn.', 'Chọn B.', 'Nghĩ xà phòng giặt tốt hơn trong nước cứng.', 'Nước cứng + xà phòng → cặn trắng không tan.'],
  [27, 'D', 'Muối $\\text{Ca/Mg}$ của nhóm sulfate/sulfonate vẫn tan.', 'Chất giặt rửa tổng hợp hoạt động tốt ngay cả trong nước cứng hoặc môi trường hơi acid.', 'Chọn D.', 'Nhầm ưu điểm với tính phân hủy sinh học.', 'Dùng tốt với nước cứng là ưu điểm số 1 của tổng hợp.'],
  [28, 'B', 'Đuôi hydrocarbon phân nhánh rất bền với enzyme vi khuẩn.', 'Ngày nay công nghiệp ưu tiên gốc hydrocarbon mạch không nhánh để tăng khả năng phân hủy sinh học.', 'Chọn B.', 'Nghĩ mọi chất giặt rửa tổng hợp đều tự tan mất.', 'Mạch không nhánh dễ phân hủy sinh học hơn mạch nhánh.'],
  [29, 'A', 'Quy trình tổng hợp acid béo từ hydrocarbon dầu mỏ.', 'Oxi hóa alkane mạch dài $\\xrightarrow{O_2, t^\\circ, xt}$ acid béo rồi trung hòa bằng $\\text{NaOH}$.', 'Chọn A.', 'Nghĩ xà phòng chỉ làm được từ dầu mỡ động thực vật.', 'Dầu mỏ → alkane → acid béo → xà phòng.'],
  [30, 'A', 'Liên hệ thực tiễn chất giặt rửa tổng hợp.', 'Sodium lauryl sulfate làm sạch và tạo bọt, đồng thời ức chế tạm thời cảm nhận vị ngọt và phá vỡ phospholipid gây vị đắng.', 'Chọn A.', 'Nhầm SLS với đường hóa học.', 'SLS = chất tạo bọt/làm sạch an toàn ở liều lượng kiểm soát.'],
  [31, 'C', 'Nguyên tắc hóa học xanh.', 'Gốc mạch thẳng và chất tẩy rửa sinh học phân hủy nhanh trong tự nhiên, giảm hiện tượng phú dưỡng (nếu giảm phosphate).', 'Chọn C.', 'Cho rằng thêm phosphate giúp bảo vệ ao hồ (ngược lại gây phú dưỡng).', 'Phosphate nhiều → tảo nở hoa (phú dưỡng).'],
  [32, 'D', 'Khai thác tính chất đặc trưng với ion nước cứng $\\text{Ca}^{2+}$.', 'Muối calcium của acid béo không tan tạo vẩn trắng; muối calcium của alkylsulfate/sulfonate vẫn tan.', 'Chọn D.', 'Chọn quỳ tím (cả hai dung dịch thương mại đều khó phân biệt rõ bằng quỳ).', 'Thuốc thử nhận diện xà phòng vs tổng hợp là $\\text{Ca}^{2+}$ / $\\text{Mg}^{2+}$.']
];

export const g12ChemistryModule1Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `chem12-s${suffix}`,
      courseId: 'grade12:chemistry',
      moduleId: 'chem12-m1',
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

import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [81, 'B', 'Đếm số gốc hydrocarbon gắn trực tiếp vào N.', 'Nguyên tử N liên kết với 2 gốc ($-\\text{CH}_3$ và $-\\text{C}_2\\text{H}_5$) nên là amine bậc hai.', 'Chọn B.', 'Đếm theo số carbon kế cận.', '$-\\text{NH}_2$: bậc 1; $-\\text{NH}-$: bậc 2; $-\\text{N}<$: bậc 3.'],
  [82, 'B', 'Bậc amine tính theo N, không tính theo C.', 'Dù nhóm tert-butyl là gốc C bậc ba, N vẫn chỉ gắn với 1 gốc hydrocarbon (còn 2 nguyên tử H) nên là amine bậc một.', 'Chọn B.', 'Nhầm bậc 3 như tert-butyl alcohol.', 'Còn 2 H trên N thì luôn là bậc một.'],
  [83, 'A', 'Đọc tên gốc hydrocarbon + amine.', 'Gốc $\\text{CH}_3\\text{CH}_2-$ là ethyl → ethylamine (tên thay thế: ethanamine).', 'Chọn A.', 'Nhầm thành dimethylamine.', '$-\\text{C}_2\\text{H}_5$: ethyl.'],
  [84, 'D', 'Gốc đẩy e (alkyl) làm tăng base; vòng thơm hút e làm giảm base.', 'Aniline yếu hơn $\\text{NH}_3$, methylamine mạnh hơn $\\text{NH}_3$.', 'Chọn D.', 'Xếp ngược chiều tăng/giảm.', 'Arylamine < $\\text{NH}_3$ < Alkylamine.'],
  [85, 'C', '4 alkylamine đầu ở thể khí.', 'Aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$) là chất lỏng sánh như dầu, ít tan trong nước, dễ hóa nâu trong không khí.', 'Chọn C.', 'Chọn nhầm methylamine (thể khí, tan tốt).', 'C1–C2 amine là khí; aniline là lỏng.'],
  [86, 'B', 'Amine có tính base nên phản ứng với acid yếu tạo muối không bay hơi.', 'Citric acid (chanh) hoặc acetic acid (giấm) trung hòa amine thành muối ammonium dễ rửa trôi.', 'Chọn B.', 'Dùng dung dịch kiềm làm amine càng bay hơi.', 'Mùi tanh cá = amine → khử bằng acid nhẹ.'],
  [87, 'D', 'Liệt kê 2 bậc một, 1 bậc hai, 1 bậc ba.', 'Gồm: propan-1-amine, propan-2-amine, ethylmethylamine, trimethylamine (tổng 4).', 'Chọn D.', 'Quên đồng phân mạch nhánh propan-2-amine.', 'Số đồng phân $\\text{C}_3\\text{H}_9\\text{N}$ = 4.'],
  [88, 'C', 'Chia $4$ carbon thành hai gốc khác rỗng gắn hai bên $-\\text{NH}-$.', 'Gồm: (1) $\\text{C}_2\\text{H}_5\\text{NHC}_2\\text{H}_5$; (2) $\\text{CH}_3\\text{NHCH}_2\\text{CH}_2\\text{CH}_3$; (3) $\\text{CH}_3\\text{NHCH(CH}_3)_2$.', 'Chọn C.', 'Quên gốc isopropyl.', 'Nhớ kiểm tra cả mạch thẳng và nhánh cho gốc C3.'],
  [89, 'A', 'Nhóm $-\\text{NH}_2$ hoạt hóa mạnh các vị trí ortho và para.', '$\\text{C}_6\\text{H}_5\\text{NH}_2 + 3\\text{Br}_2 \\to \\text{C}_6\\text{H}_2\\text{Br}_3\\text{NH}_2\\downarrow\\text{ (trắng)} + 3\\text{HBr}$.', 'Chọn A.', 'Nhầm mất màu không tạo kết tủa như alkene.', 'Aniline/Phenol + $\\text{Br}_2$ → kết tủa trắng.'],
  [90, 'A', 'Alkylamine có tính base mạnh hơn $\\text{NH}_3$.', '$\\text{CH}_3\\text{NH}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{CH}_3\\text{NH}_3^+ + \\text{OH}^-$ làm môi trường có tính base yếu.', 'Chọn A.', 'Nhầm với aniline không đổi màu.', 'Methylamine/Ethylamine → quỳ xanh.'],
  [91, 'D', 'Phản ứng đặc trưng của alkylamine bậc một.', '$\\text{C}_2\\text{H}_5\\text{NH}_2 + \\text{HNO}_2 \\to \\text{C}_2\\text{H}_5\\text{OH} + \\text{N}_2\\uparrow + \\text{H}_2\\text{O}$.', 'Chọn D.', 'Chọn amine bậc hai hoặc bậc ba.', 'Bậc 1 mạch hở + $\\text{HNO}_2$ → sủi bọt $\\text{N}_2$.'],
  [92, 'B', 'Chuyển aniline ít tan thành muối $\\text{C}_6\\text{H}_5\\text{NH}_3\\text{Cl}$ tan tốt trong nước.', '$\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{HCl} \\to \\text{C}_6\\text{H}_5\\text{NH}_3\\text{Cl}$ (tan hoàn toàn trong nước).', 'Chọn B.', 'Rửa bằng nước lạnh hoặc NaOH không hòa tan được aniline.', 'Rửa aniline dính lọ → dùng HCl.'],
  [93, 'C', 'Bảo toàn khối lượng $m_{\\text{muối}} = m_{\\text{amine}} + m_{\\text{HCl}}$.', '$n = 3{,}1/31 = 0{,}1\\text{ mol} \\Rightarrow m_{\\text{muối}} = 3{,}1 + 0{,}1\\times 36{,}5 = 6{,}75\\text{ g}$.', 'Chọn C.', 'Quên cộng khối lượng amine.', 'Cộng thẳng $36{,}5\\cdot n$ vào khối lượng amine.'],
  [94, 'C', 'Phản ứng hóa hợp giữa hơi amine và hơi HCl.', '$\\text{C}_2\\text{H}_5\\text{NH}_2 + \\text{HCl} \\to \\text{C}_2\\text{H}_5\\text{NH}_3\\text{Cl}$ (rắn dạng khói trắng).', 'Chọn C.', 'Nghĩ đó là hơi nước sôi.', 'Giống thí nghiệm $\\text{NH}_3 + \\text{HCl}$ tạo khói trắng.'],
  [95, 'D', 'Tính $M = m/n = 14n_C + 17$.', '$n_{\\text{amine}} = 0{,}1\\text{ mol} \\Rightarrow M = 59 \\Rightarrow 14n_C + 17 = 59 \\Rightarrow n_C = 3 \\Rightarrow \\text{C}_3\\text{H}_9\\text{N}$.', 'Chọn D.', 'Dùng sai $M = 14n_C + 16$.', 'Amine no đơn chức: $M = 14n + 17$.'],
  [96, 'A', 'Tỉ lệ mol aniline : kết tủa là $1:1$.', '$n_{\\text{aniline}} = 9{,}3/93 = 0{,}1\\text{ mol} \\Rightarrow m_{\\text{kt}} = 0{,}1\\times 330 = 33{,}0\\text{ g}$.', 'Chọn A.', 'Nhân nhầm hệ số 3 của $\\text{Br}_2$ vào kết tủa.', 'Aniline ($M=93$) + 3 $\\text{Br}_2$ → 1 kết tủa ($M=330$).'],
  [97, 'D', 'Đếm tỉ lệ nhóm $-\\text{COOH}$ và $-\\text{NH}_2$.', 'Glutamic acid có 2 nhóm $-\\text{COOH}$ và 1 nhóm $-\\text{NH}_2$ nên dung dịch có tính acid nhẹ.', 'Chọn D.', 'Nhầm sang lysine (2 $-\\text{NH}_2$, hóa xanh).', 'Glu → đỏ; Lys → xanh; Gly/Ala/Val → không đổi.'],
  [98, 'B', 'Amino acid đơn giản nhất.', 'Glycine (2-aminoethanoic acid) là amino acid duy nhất không có tính quang hoạt.', 'Chọn B.', 'Nhầm với alanine ($M = 89$).', 'Gly=75, Ala=89, Val=117.'],
  [99, 'A', 'Chuyển proton nội phân tử tạo $\\text{H}_3\\text{N}^+-\\text{R}-\\text{COO}^-$.', 'Lực hút tĩnh điện giữa các ion lưỡng cực mạnh hơn nhiều lực liên phân tử thông thường.', 'Chọn A.', 'Nghĩ do kích thước phân tử quá lớn.', 'Ion lưỡng cực → rắn, nóng chảy cao, tan tốt.'],
  [100, 'A', 'So sánh pH với pI: $\\text{pH} > \\text{pI} \\to$ dạng anion.', 'Ở $\\text{pH} = 12$, nhóm $-\\text{NH}_3^+$ mất $\\text{H}^+$ tạo $\\text{H}_2\\text{N}-\\text{CH}_2-\\text{COO}^-$ mang điện âm nên bị hút về anode (+).', 'Chọn A.', 'Nhầm sang di chuyển về cực âm.', 'pH thấp (acid) → (+), về cực (−); pH cao (base) → (−), về cực (+).'],
  [101, 'D', 'Tại $\\text{pH} = \\text{pI}$, điện tích tổng bằng $0$.', 'Ở pH = 6, Gly trung hòa điện nên đứng yên; Glu âm (về anode +); Lys dương (về cathode −).', 'Chọn D.', 'Chọn nhầm Lys hoặc Glu.', 'pH = pI → ion lưỡng cực đứng yên.'],
  [102, 'C', 'Mỗi phân tử glycine cộng 1 $\\text{HCl}$.', '$n_{\\text{Gly}} = 0{,}1\\text{ mol} \\Rightarrow m_{\\text{muối}} = 7{,}5 + 0{,}1\\times 36{,}5 = 11{,}15\\text{ g}$.', 'Chọn C.', 'Cộng nhầm $22\\times 0{,}1 = 9{,}7\\text{ g}$ (đó là phản ứng với NaOH).', '+ HCl: cộng 36,5; + NaOH: cộng 22 (mỗi nhóm).'],
  [103, 'D', 'Glutamic acid có **2** nhóm $-\\text{COOH}$.', 'Mỗi nhóm $-\\text{COOH}$ tác dụng 1 $\\text{NaOH}$ nên $n_{\\text{NaOH}} = 2\\times 0{,}1 = 0{,}2\\text{ mol}$.', 'Chọn D.', 'Chỉ lấy tỉ lệ $1:1$.', 'Glu (2 COOH) → ăn 2 NaOH; Lys (2 NH2) → ăn 2 HCl.'],
  [104, 'C', 'Monomer $\\omega$-amino acid có 6 carbon.', '$n\\text{H}_2\\text{N}[\\text{CH}_2]_5\\text{COOH} \\xrightarrow{t^\\circ, xt} (-\\text{NH}[\\text{CH}_2]_5\\text{CO}-)_n + n\\text{H}_2\\text{O}$ (nylon-6).', 'Chọn C.', 'Nhầm sang nylon-6,6 (đồng trùng ngưng).', '6 C → nylon-6 (capron).'],
  [105, 'A', 'Số liên kết peptide = số gốc $\\alpha$-amino acid trừ $1$.', 'Có $4$ gốc amino acid nối tiếp nhau bằng $4 - 1 = 3$ liên kết $-\\text{CO}-\\text{NH}-$.', 'Chọn A.', 'Đếm bằng đúng số gốc là 4.', 'Tetra = 4 gốc → 3 liên kết peptide.'],
  [106, 'B', 'Cần từ 2 liên kết peptide trở lên (tripeptide+).', 'Ala-Gly là dipeptide chỉ có 1 liên kết peptide nên không tạo phức tím biuret.', 'Chọn B.', 'Chọn nhầm Gly-Ala-Val (tripeptide có phản ứng).', 'Dipeptide → KHÔNG màu biuret.'],
  [107, 'A', 'Trừ đi đúng $1$ phân tử nước ($M=18$).', '$M_{\\text{Gly-Ala}} = 75 + 89 - 18 = 146$.', 'Chọn A.', 'Quên trừ 18 nên chọn $164$.', 'Cứ 1 lk peptide → trừ 18.'],
  [108, 'B', 'Hoán vị $3!$ thứ tự đầu N đến đầu C.', 'Vì đầu N ($-\\text{NH}_2$) và đầu C ($-\\text{COOH}$) khác nhau nên Gly-Ala-Val khác Val-Ala-Gly → có $3! = 6$ tripeptide.', 'Chọn B.', 'Nghĩ chỉ có 1 tổ hợp.', 'Tripeptide chứa 3 gốc khác nhau → $3! = 6$.'],
  [109, 'B', 'Mỗi phân tử tripeptide cắt ra $3$ gốc Gly.', '$\\text{Gly}_3 + 3\\text{NaOH} \\to 3\\text{Gly-Na} + \\text{H}_2\\text{O} \\Rightarrow 0{,}3\\text{ mol}$ muối.', 'Chọn B.', 'Lấy nhầm $0{,}2\\text{ mol}$ theo số liên kết.', 'Tripeptide từ Gly/Ala ăn $3$ NaOH, tạo $3$ muối và $1\\text{ H}_2\\text{O}$.'],
  [110, 'C', 'Nhận diện dấu hiệu phản ứng biuret.', 'Ion $\\text{Cu}^{2+}$ tạo phức vòng chelate màu tím đặc trưng với các nhóm peptide.', 'Chọn C.', 'Nhầm sang màu xanh lam (glucose) hoặc vàng (protein + $\\text{HNO}_3$).', 'Biuret → tím.'],
  [111, 'C', '$\\text{Gly-Ala} + 2\\text{NaOH} \\to \\text{muối} + 1\\text{ H}_2\\text{O}$.', '$n_{\\text{dipeptide}} = 14{,}6/146 = 0{,}1\\text{ mol}$. BTKL: $m_{\\text{muối}} = 14{,}6 + 0{,}2\\times 40 - 0{,}1\\times 18 = 20{,}8\\text{ g}$.', 'Chọn C.', 'Trừ nhầm $2\\text{ H}_2\\text{O}$ thay vì $1\\text{ H}_2\\text{O}$.', 'Mạch hở không chứa Glu/Lys: $n_{\\text{H}_2\\text{O}} = n_{\\text{peptide}}$.'],
  [112, 'D', 'Ghép chồng các đoạn trùng nhau từ đầu N tới đầu C.', 'Ghép: Gly-Ala + Ala-Val + Val-Gly + Gly-Lys = Gly-Ala-Val-Gly-Lys (đủ 5 gốc, khớp cả 4 mảnh).', 'Chọn D.', 'Ghép ngược thứ tự Val-Gly.', 'Viết đè hai đoạn có chung 1 gốc ở giữa.'],
  [113, 'A', 'Đun nóng phá vỡ cấu trúc không gian của protein hình cầu.', 'Nhiệt làm phân tử albumin duỗi ra và liên kết với nhau tạo khối rắn đông tụ.', 'Chọn A.', 'Nhầm sang phản ứng thủy phân tạo amino acid.', 'Luộc trứng, nấu riêu cua = đông tụ protein.'],
  [114, 'B', 'Phản ứng màu đặc trưng của protein chứa nhân thơm với $\\text{HNO}_3$ đặc.', 'Phản ứng nitro hoá vòng thơm trong gốc amino acid (như tyrosine, phenylalanine) cho màu vàng.', 'Chọn B.', 'Nhầm sang màu tím của phản ứng biuret.', 'Biuret → tím; $\\text{HNO}_3$ đặc → vàng.'],
  [115, 'B', 'Phân biệt protein hình sợi (không tan) và hình cầu (tan).', 'Keratin, collagen, fibroin (tơ tằm) có cấu trúc sợi dài bền chắc không tan trong nước.', 'Chọn B.', 'Chọn nhầm albumin.', 'Tóc, móng, tơ → sợi (không tan).'],
  [116, 'A', 'Đơn vị cấu tạo nền tảng của protein.', 'Mọi chuỗi polypeptide trong protein đều do các gốc $\\alpha$-amino acid liên kết tạo nên.', 'Chọn A.', 'Nhầm sang glucose (tinh bột) hoặc acid béo (lipid).', 'Protein → $\\alpha$-amino acid.'],
  [117, 'D', 'Ứng dụng tính đông tụ protein bởi ion kim loại nặng.', 'Albumin/casein kết hợp trực tiếp với $\\text{Pb}^{2+}, \\text{Hg}^{2+}, \\text{Cu}^{2+}$ tạo khối đông tụ khó thấm qua thành ruột.', 'Chọn D.', 'Nghĩ sữa cung cấp vitamin làm hết độc ngay.', 'Muối kim loại nặng → đông tụ protein (giải độc sơ cứu).'],
  [118, 'C', 'Hiện tượng ẩm thực quen thuộc của protein.', 'Protein hòa tan trong nước cua gặp nhiệt độ cao (và vị chua nhẹ) sẽ đông tụ nổi thành gạch riêu.', 'Chọn C.', 'Nghĩ do dầu mỡ đóng băng.', 'Gạch riêu cua, đậu phụ → đông tụ protein.'],
  [119, 'B', 'Protein cho phức tím; glucose cho phức xanh lam.', 'Cùng thuốc thử $\\text{Cu(OH)}_2/\\text{OH}^-$, lòng trắng trứng chuyển tím, glucose chuyển xanh lam thẫm.', 'Chọn B.', 'Chọn lọc thường (cả hai đều qua được giấy lọc).', 'Trứng vs Glucose → $\\text{Cu(OH)}_2/\\text{OH}^-$ (tím vs xanh lam).'],
  [120, 'C', 'Rà soát ngoại lệ hình sợi vs hình cầu.', 'Protein hình sợi (tóc, móng, tơ) không tan trong nước; protein hình cầu chỉ tạo dung dịch keo.', 'Chọn C.', 'Tưởng mọi protein đều tan hoàn toàn.', 'Protein tan tạo dung dịch keo, không phải dung dịch thật.'],
  [121, 'D', 'Định nghĩa enzyme.', 'Hầu hết enzyme là protein hình cầu thực hiện chức năng xúc tác sinh học.', 'Chọn D.', 'Nhầm sang lipid.', 'Đa số enzyme là protein.'],
  [122, 'B', 'Enzyme nhạy cảm nhiệt độ giống các protein khác.', 'Nhiệt độ cao làm mất cấu trúc không gian của tâm hoạt động enzyme khiến nó mất tác dụng xúc tác.', 'Chọn B.', 'Áp dụng quy tắc van ’t Hoff vô cơ cho enzyme ở $100^\\circ\\text{C}$.', 'Quá nóng → enzyme biến tính, mất hoạt tính.'],
  [123, 'C', 'Mô hình ổ khóa – chìa khóa của enzyme và cơ chất.', 'Ví dụ amylase chỉ thủy phân tinh bột chứ không thủy phân protein hay lipid.', 'Chọn C.', 'Nghĩ xúc tác sinh học không chọn lọc.', 'Mỗi enzyme = một chìa khóa riêng cho cơ chất.'],
  [124, 'C', 'Nhiệt độ tối ưu phù hợp thân nhiệt người.', 'Enzyme người tiến hóa để đạt hoạt tính tối ưu gần $37^\\circ\\text{C}$.', 'Chọn C.', 'Chọn nhiệt độ quá thấp hoặc quá cao.', 'Enzyme người tối ưu ~37°C.'],
  [125, 'D', 'Tên enzyme gắn với cơ chất nó thủy phân (đuôi -ase).', 'Protease cắt liên kết peptide trong vết bẩn protein giúp giặt sạch ngay ở nhiệt độ nước thường.', 'Chọn D.', 'Nhầm protease với lipase (phân hủy dầu mỡ).', 'Protease: protein; Lipase: lipid; Amylase: tinh bột.'],
  [126, 'D', 'Nhiệt độ làm hỏng hoạt tính xúc tác sinh học.', 'Phản ứng sinh hóa sống còn đều phụ thuộc enzyme nên biến tính enzyme gây nguy cơ đe dọa tính mạng.', 'Chọn D.', 'Nghĩ $41^\\circ\\text{C}$ chưa ảnh hưởng gì đến protein.', 'Thân nhiệt cao quá → hỏng hệ enzyme.'],
  [127, 'A', 'Ứng dụng ẩm thực của enzyme protease thực vật.', 'Tương tự papain trong đu đủ xanh, bromelain cắt một phần chuỗi protein dai của thịt.', 'Chọn A.', 'Nghĩ bromelain làm thịt chín nhờ sinh nhiệt mạnh.', 'Đu đủ xanh/dứa ướp thịt = protease làm mềm.'],
  [128, 'A', 'Tính chất chung của mọi chất xúc tác.', 'Enzyme mở đường phản ứng có năng lượng hoạt hóa thấp hơn; không làm đổi $\\Delta H$ và không dịch chuyển cân bằng.', 'Chọn A.', 'Cho rằng enzyme thay đổi được $\\Delta H$ của phản ứng.', 'Mọi xúc tác: giảm $E_a$, không đổi $\\Delta H$, không tiêu hao.']
];

export const g12ChemistryModule3Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `chem12-s${suffix}`,
      courseId: 'grade12:chemistry',
      moduleId: 'chem12-m3',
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

import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [129, 'D', 'Đọc tên polymer: poly + tên monomer.', 'Ethylene ($\\text{CH}_2=\\text{CH}_2$) trùng hợp tạo PE $(-\\text{CH}_2-\\text{CH}_2-)_n$.', 'Chọn D.', 'Chọn nhầm vinyl chloride (PVC).', 'PE: ethylene; PP: propylene; PVC: vinyl chloride.'],
  [130, 'D', 'Ghi nhớ 2 polymer mạch nhánh điển hình: amylopectin và glycogen.', 'Amylopectin có nhánh tại liên kết $\\alpha$-1,6; PE/PVC không nhánh; cao su lưu hóa có mạng không gian.', 'Chọn D.', 'Nhầm sang cao su lưu hóa.', 'Phân nhánh = Amylopectin, Glycogen.'],
  [131, 'C', 'Trùng ngưng cần monomer có ít nhất 2 nhóm chức và tách $\\text{H}_2\\text{O}$.', 'Nylon-6,6 tạo từ adipic acid ($2$ $-\\text{COOH}$) và hexamethylenediamine ($2$ $-\\text{NH}_2$), giải phóng nước.', 'Chọn C.', 'Nhầm nylon-6,6 là phản ứng trùng hợp.', 'PE, PP, PVC, PS, PMMA → trùng hợp; Nylon-6,6, PET → trùng ngưng.'],
  [132, 'D', 'Điều kiện monomer trùng hợp.', 'Liên kết $\\pi$ hoặc vòng căng mở ra để ghép nối liên tiếp thành mạch dài.', 'Chọn D.', 'Nhầm điều kiện trùng ngưng.', 'Trùng hợp = nối đôi hoặc vòng kém bền.'],
  [133, 'D', 'Lưu huỳnh tạo cầu nối $-\\text{S}-\\text{S}-$ giữa các mạch.', 'Các mạch rời rạc nối chéo thành mạng không gian làm cao su đàn hồi, chịu nhiệt và bền hơn.', 'Chọn D.', 'Nhầm sang cắt mạch.', 'Lưu hóa = tăng mạch (cầu nối S–S).'],
  [134, 'B', 'Tính chất đặc trưng của mạng không gian 3D.', 'Liên kết cộng hóa trị chéo giữ chặt các mạch, ngăn chúng trượt lên nhau khi gia nhiệt.', 'Chọn B.', 'Tưởng mọi nhựa đều nấu chảy đúc lại được.', 'Nhựa nhiệt dẻo (PE, PVC) tái chế nhiệt được; nhiệt rắn thì không.'],
  [135, 'C', 'Phân biệt nguồn gốc thiên nhiên vs tổng hợp.', 'Tinh bột, cellulose, tơ tằm, len, cao su thiên nhiên đều có sẵn trong tự nhiên.', 'Chọn C.', 'Chọn nhầm cao su buna (tổng hợp).', 'Thiên nhiên: Tinh bột, cellulose, tơ tằm, len.'],
  [136, 'B', 'Chỉ biến đổi nhóm chức nhánh, không cắt/nối mạch chính $-\\text{C}-\\text{C}-$.', 'Nhóm ester ở nhánh bị cắt thành $-\\text{OH}$, nhưng chiều dài khung carbon mạch chính giữ nguyên.', 'Chọn B.', 'Chọn thủy phân tinh bột (cắt mạch chính).', 'Cắt nhánh → giữ mạch chính.'],
  [137, 'A', 'Tính khối lượng mol nhóm $-\\text{CH}_2-\\text{CH}_2-$.', '$M = 2\\times 12 + 4\\times 1 = 28\\text{ g/mol}$.', 'Chọn A.', 'Chỉ tính 1 nhóm $-\\text{CH}_2-$.', 'PE=28, PP=42, PVC=62,5, PS=104.'],
  [138, 'A', 'Chia cho $M_{\\text{PVC}} = 62{,}5$.', '$n = 187500 / 62{,}5 = 3000$.', 'Chọn A.', 'Chia nhầm cho $28$ của PE.', 'PVC: $\\text{C}_2\\text{H}_3\\text{Cl} = 62{,}5$.'],
  [139, 'C', 'Do polymer là hỗn hợp các đại phân tử có độ dài khác nhau.', 'Các mạch không đều nhau nên khi đun nóng polymer mềm dần trong một khoảng nhiệt độ, không nóng chảy tại 1 điểm cố định.', 'Chọn C.', 'Nghĩ polymer có nhiệt độ nóng chảy sắc nét như tinh thể muối.', 'Không có $t^\\circ_{\\text{nc}}$ xác định; thường cách điện.'],
  [140, 'A', 'Công thức mắt xích $\\text{C}_8\\text{H}_8$.', '$M = 8\\times 12 + 8 = 104\\text{ g/mol}$.', 'Chọn A.', 'Tính nhầm vòng benzene $78$.', 'Styrene = $\\text{C}_6\\text{H}_5\\text{CH}=\\text{CH}_2$ ($M=104$).'],
  [141, 'C', 'Monomer buta-1,3-diene là $\\text{C}_4\\text{H}_6$ ($M = 54$).', '$n = 54000 / 54 = 1000$.', 'Chọn C.', 'Dùng nhầm $M = 68$ (của isoprene).', 'Buna=54; Isoprene=68.'],
  [142, 'B', '$\\overline{M} = n\\cdot M_{\\text{mắt xích}}$.', '$\\overline{M} = 500\\times 100 = 50000\\text{ amu}$.', 'Chọn B.', 'Thiếu một chữ số 0.', 'PMMA = thủy tinh hữu cơ ($M=100$).'],
  [143, 'B', 'Mắt xích capron là $\\text{C}_6\\text{H}_{11}\\text{ON}$ ($M = 113$).', '$n = 22600 / 113 = 200$.', 'Chọn B.', 'Dùng nhầm $M = 131$ (quên trừ $\\text{H}_2\\text{O}$).', 'Mắt xích nylon-6 = 113; nylon-6,6 = 226.'],
  [144, 'A', 'Kí hiệu S là styrene; N là acrylonitrile.', 'Đồng trùng hợp buta-1,3-diene và styrene tạo cao su buna-S có tính đàn hồi cao, chịu mài mòn làm lốp xe.', 'Chọn A.', 'Nhầm buna-S với buna-N.', 'Buna-S (+styrene); Buna-N (+acrylonitrile).'],
  [145, 'D', 'Nhựa chịu nhiệt và chống dính vượt trội.', 'Liên kết $\\text{C}-\\text{F}$ rất bền làm teflon chịu nhiệt cao, không bám dầu mỡ.', 'Chọn D.', 'Chọn nhầm PVC (nhiệt độ thấp dễ sinh khí độc).', 'Chảo chống dính = Teflon.'],
  [146, 'B', 'Tơ bán tổng hợp chế biến hóa học từ cellulose tự nhiên.', 'Tơ tằm/len là thiên nhiên; capron/nylon-6,6/nitron là tổng hợp; visco/acetate là bán tổng hợp.', 'Chọn B.', 'Xếp visco vào tơ tổng hợp.', 'Bán tổng hợp = Visco + Cellulose acetate.'],
  [147, 'A', 'Cấu tạo dạng cis-1,4-polyisoprene.', 'Mủ cây cao su chứa polymer của isoprene (2-methylbuta-1,3-diene).', 'Chọn A.', 'Nhầm sang buta-1,3-diene (cao su buna).', 'Thiên nhiên = Isoprene.'],
  [148, 'D', 'Nhận diện monomer có nhóm $-\\text{CN}$.', 'Polyacrylonitrile bền nhiệt, mềm ấm giống lông cừu nên gọi là len nhân tạo.', 'Chọn D.', 'Nhầm sang methyl methacrylate (thủy tinh hữu cơ).', 'Nitron/Olon = acrylonitrile ($-\\text{CN}$).'],
  [149, 'A', 'PMMA trong suốt, nhẹ và khó vỡ hơn thủy tinh silicate.', 'Poly(methyl methacrylate) bền va đập, truyền sáng tốt.', 'Chọn A.', 'Nhầm sang vinyl acetate.', 'Thủy tinh hữu cơ = PMMA.'],
  [150, 'B', 'Khái niệm vật liệu tổ hợp composite.', 'Vật liệu nền (thường là nhựa nhiệt rắn) kết dính vật liệu cốt (sợi thủy tinh, sợi carbon) tạo vật liệu vừa nhẹ vừa siêu bền.', 'Chọn B.', 'Cho rằng composite là một đơn chất.', 'Composite = Nền + Cốt.'],
  [151, 'B', 'Đặc trưng của keo dán polymer.', 'Keo đóng rắn tạo lớp liên kết bền giữa hai bề mặt rắn.', 'Chọn B.', 'Nhầm keo dán với hàn nhiệt.', 'Keo dán = lớp màng polymer trung gian.'],
  [152, 'C', 'Protein chứa nitrogen và sulfur tạo mùi tóc cháy.', 'Tơ tằm và len cấu tạo từ protein nên cháy có mùi khét đặc trưng; sợi bông/visco là cellulose cháy mùi giấy.', 'Chọn C.', 'Nhầm tơ tằm với tơ nylon.', 'Đốt có mùi tóc cháy → Protein (tằm, len).'],
  [153, 'C', 'Ứng dụng công nghiệp quen thuộc của PVC.', 'PVC cách điện tốt, bền hóa chất, giá thành thấp nên dùng làm ống nước và vỏ cáp điện.', 'Chọn C.', 'Chọn nhầm PMMA.', 'Ống nước/vỏ dây điện = PVC.'],
  [154, 'D', 'Phản ứng trùng hợp bảo toàn khối lượng, nhân hiệu suất.', '$m_{\\text{PE}} = 560\\times 0{,}85 = 476\\text{ kg}$.', 'Chọn D.', 'Chia $0{,}85$ ra lớn hơn lượng đầu.', 'Trùng hợp: $m_{\\text{polymer}} = m_{\\text{monomer}}\\cdot H$.'],
  [155, 'D', 'Tìm monomer cần **chia** cho hiệu suất.', '$m_{\\text{VC}} = 250 / 0{,}8 = 312{,}5\\text{ kg}$.', 'Chọn D.', 'Nhân $0{,}8$ ra $200\\text{ kg}$.', 'Cần nguyên liệu → chia hiệu suất.'],
  [156, 'C', 'Nguyên tắc 3R bảo vệ môi trường.', 'Đốt PVC sinh khí độc HCl/dioxin; nhựa mất hàng trăm năm mới phân hủy nên phải giảm dùng và tái chế.', 'Chọn C.', 'Tưởng đốt PVC là cách an toàn.', 'Không đốt PVC ngoài trời vì sinh khí độc.'],
  [157, 'A', 'Tên gọi và ứng dụng của nhựa PET.', 'PET được tổng hợp bằng phản ứng trùng ngưng giữa terephthalic acid và ethylene glycol (polyester).', 'Chọn A.', 'Nhầm PET với PVC (số 3).', 'Chai nước = PET (số 1).'],
  [158, 'B', 'Đặc trưng cơ học của nhóm vật liệu cao su.', 'Các mạch dài uốn xoắn cuộn tự nhiên của cao su giúp nó co giãn đàn hồi tốt khi kéo dãn.', 'Chọn B.', 'Nhầm với chất dẻo.', 'Tính đàn hồi = Cao su.'],
  [159, 'C', 'Ứng dụng tính chất hóa học của protein (tơ tằm/len).', 'Môi trường kiềm và nhiệt độ cao cắt mạch peptide khiến quần áo co rút, xơ cứng và nhanh rách.', 'Chọn C.', 'Nghĩ tơ tằm bền trong mọi kiềm mạnh như PE.', 'Tránh kiềm mạnh với len/tơ tằm.'],
  [160, 'A', 'Bảo toàn carbon: $2\\text{ mol CH}_4 \\to 1$ mắt xích PVC ($M = 62{,}5$).', '$n_{\\text{PVC lí thuyết}} = 0{,}5\\text{ mol} \\Rightarrow m_{\\text{PVC}} = 0{,}5\\times 62{,}5\\times 0{,}5 = 15{,}625\\text{ g}$.', 'Chọn A.', 'Quên hệ số $2$ của $\\text{CH}_4$ ($2\\text{C} \\to 1$ mắt xích).', 'Bảo toàn C: 2 $\\text{CH}_4$ → 1 PVC.']
];

export const g12ChemistryModule4Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `chem12-s${suffix}`,
      courseId: 'grade12:chemistry',
      moduleId: 'chem12-m4',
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

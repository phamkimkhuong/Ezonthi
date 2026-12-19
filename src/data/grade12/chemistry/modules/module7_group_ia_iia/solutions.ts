import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [273, 'C', 'Nhóm IA có 1 electron hoá trị duy nhất.', 'Vì chỉ cần nhường 1 electron để đạt cấu hình bền khí hiếm nên kim loại kiềm luôn có số oxi hoá $+1$ trong hợp chất.', 'Chọn C.', 'Nhầm với nhóm IIA ($ns^2$).', 'Nhóm IA: $ns^1$, hoá trị I.'],
  [274, 'B', 'Bán kính nguyên tử tăng làm liên kết kim loại yếu dần.', 'Lực hút giữa cation và biển electron giảm từ Li tới Cs khiến $t^\\circ_{\\text{nc}}$ và độ cứng giảm dần.', 'Chọn B.', 'Đảo ngược xu hướng của tính khử với nhiệt độ nóng chảy.', 'Li → Cs: mềm hơn, dễ nóng chảy hơn, khử mạnh hơn.'],
  [275, 'D', 'Tránh tiếp xúc với $\\text{O}_2$ và hơi ẩm trong không khí.', 'Na và K nặng hơn dầu hỏa nên chìm hoàn toàn và không phản ứng với hydrocarbon trong dầu hỏa.', 'Chọn D.', 'Chọn nhầm nước hoặc cồn (sẽ gây cháy nổ).', 'Bảo quản Na, K: ngâm chìm trong dầu hỏa.'],
  [276, 'B', 'Ghi nhớ màu ngọn lửa 3 kim loại kiềm đầu.', 'Li: đỏ tía; Na: vàng; K: tím nhạt.', 'Chọn B.', 'Nhầm K sang màu vàng của Na.', 'Li (đỏ tía) – Na (vàng) – K (tím).'],
  [277, 'C', '$2\\text{Na} + 2\\text{H}_2\\text{O} \\to 2\\text{NaOH} + \\text{H}_2$.', '$n_{\\text{Na}} = 4{,}6/23 = 0{,}2\\text{ mol} \\Rightarrow n_{\\text{H}_2} = 0{,}1\\text{ mol} \\Rightarrow V = 2{,}479\\text{ L}$.', 'Chọn C.', 'Quên chia 2 ra $4{,}958\\text{ L}$.', '1 mol Na chỉ sinh $0{,}5\\text{ mol H}_2$.'],
  [278, 'D', 'Na nhẹ hơn nước, phản ứng toả nhiệt tạo $\\text{NaOH}$ (kiềm) và $\\text{H}_2$.', 'Nhiệt phản ứng làm Na nóng chảy thành giọt tròn ($98^\\circ\\text{C}$), $\\text{NaOH}$ làm phenolphthalein hoá hồng.', 'Chọn D.', 'Cho rằng Na chìm xuống đáy cốc.', 'Na nóng chảy vo tròn + chạy + dung dịch hồng.'],
  [279, 'D', 'Na/K phản ứng nổ mạnh với nước và cả khí $\\text{CO}_2$ ở nhiệt độ cao.', 'Nước sinh $\\text{H}_2$ cháy nổ lớn hơn; $\\text{CO}_2$ bị khử mãnh liệt bởi kim loại kiềm nóng.', 'Chọn D.', 'Tưởng nước luôn dập được mọi đám cháy.', 'Cháy kim loại mạnh (Na, Mg) → cát khô, cấm nước/$\\{CO}_2$.'],
  [280, 'A', 'Số lớp electron tăng làm electron hoá trị xa nhân hơn.', 'Khoảng cách tới nhân tăng → dễ tách electron ($I_1$ giảm → tính khử tăng) và lực hút mạng yếu hơn.', 'Chọn A.', 'Tưởng nguyên tử càng to liên kết càng bền.', 'Nhóm IA càng xuống dưới: $I_1$ giảm, khử tăng, mềm dần.'],
  [281, 'A', 'Sodium hydrogencarbonate khi nướng sinh khí $\\text{CO}_2$ làm bánh phồng xốp.', '$2\\text{NaHCO}_3 \\xrightarrow{t^\\circ} \\text{Na}_2\\text{CO}_3 + \\text{CO}_2\\uparrow + \\text{H}_2\\text{O}$.', 'Chọn A.', 'Nhầm baking soda ($\\text{NaHCO}_3$) với soda ($\\text{Na}_2\\text{CO}_3$).', 'Baking soda: $\\text{NaHCO}_3$; Soda: $\\text{Na}_2\\text{CO}_3$.'],
  [282, 'C', 'Độ bền nhiệt khác nhau giữa muối carbonate trung hoà và acid của nhóm IA.', '$\\text{Na}_2\\text{CO}_3$ bền vững ở nhiệt độ đèn cồn; $\\text{NaHCO}_3$ phân hủy dễ dàng.', 'Chọn C.', 'Nghĩ $\\text{Na}_2\\text{CO}_3$ giống $\\text{CaCO}_3$ bị nung ra oxide.', 'Carbonate IA không bị nhiệt phân.'],
  [283, 'B', 'Phản ứng $\\text{NaHCO}_3 + \\text{HCl} \\to \\text{NaCl} + \\text{CO}_2\\uparrow + \\text{H}_2\\text{O}$.', 'Muối lưỡng tính tác dụng êm dịu với acid dư tạo sản phẩm không hại niêm mạc.', 'Chọn B.', 'Nhầm dùng xút ăn da NaOH (cực kì nguy hiểm).', 'Trung hoà acid dạ dày nhẹ: $\\text{NaHCO}_3$.'],
  [284, 'B', 'Cơ chế kinh tế của quy trình Solvay.', '$\\{NH}_3$ được thu hồi lại từ $\\text{NH}_4\\text{Cl} + \\text{Ca(OH)}_2$ nên chi phí nguyên liệu rất thấp.', 'Chọn B.', 'Nhầm sang nguyên liệu sản xuất sulfuric acid.', 'Solvay: NaCl + $\\text{CaCO}_3$ (+ $\\text{NH}_3$ tuần hoàn) → $\\text{Na}_2\\text{CO}_3$.'],
  [285, 'C', 'Cơ sở hoá lí của bước lọc kết tinh Solvay.', 'Khi làm lạnh dung dịch chứa $\\text{Na}^+, \\text{NH}_4^+, \\text{Cl}^-, \\text{HCO}_3^-$, chỉ $\\text{NaHCO}_3$ vượt độ tan và kết tủa.', 'Chọn C.', 'Cho rằng $\\text{NH}_4\\text{Cl}$ kết tủa trước.', 'Solvay tách được $\\text{NaHCO}_3$ nhờ ít tan nhất ở lạnh.'],
  [286, 'A', '$2\\text{NaHCO}_3 \\to \\text{Na}_2\\text{CO}_3 + \\text{CO}_2 + \\text{H}_2\\text{O}$.', '$n_{\\text{NaHCO}_3} = 0{,}2\\text{ mol} \\Rightarrow n_{\\text{Na}_2\\text{CO}_3} = 0{,}1\\text{ mol} \\Rightarrow m = 0{,}1\\times 106 = 10{,}6\\text{ g}$.', 'Chọn A.', 'Quên chia hệ số 2.', '2 mol $\\text{NaHCO}_3$ → 1 mol $\\text{Na}_2\\text{CO}_3$ ($M=106$).'],
  [287, 'A', 'Ion $\\text{HCO}_3^-$ vừa nhận $\\text{H}^+$ vừa nhường $\\text{H}^+$.', '$\\text{HCO}_3^- + \\text{H}^+ \\to \\text{CO}_2 + \\text{H}_2\\text{O}$; $\\text{HCO}_3^- + \\text{OH}^- \\to \\text{CO}_3^{2-} + \\text{H}_2\\text{O}$.', 'Chọn A.', 'Nhầm $\\text{Na}_2\\text{CO}_3$ là chất lưỡng tính.', 'Ion $\\text{HCO}_3^-$ có tính lưỡng tính.'],
  [288, 'D', '$\\text{HCO}_3^- + \\text{OH}^- \\to \\text{CO}_3^{2-} + \\text{H}_2\\text{O}$, rồi $\\text{CO}_3^{2-} + \\text{Ca}^{2+} \\to \\text{CaCO}_3\\downarrow$.', 'Không có acid nên không sinh $\\text{CO}_2$; chỉ tạo kết tủa trắng $\\text{CaCO}_3$.', 'Chọn D.', 'Nghĩ có khí $\\text{CO}_2$ thoát ra.', '$\\text{HCO}_3^- + \\text{OH}^- + \\text{Ca}^{2+} \\to \\text{CaCO}_3\\downarrow$.'],
  [289, 'B', 'Mức độ phản ứng với nước tăng từ Be đến Ba.', 'Be không phản ứng với nước; Mg phản ứng rất chậm với nước lạnh; Ca, Sr, Ba phản ứng mạnh.', 'Chọn B.', 'Chọn nhầm Ca hoặc Ba.', 'Be trơ với nước.'],
  [290, 'C', 'Hai quy luật ngược chiều kinh điển của nhóm IIA.', '$\\text{Mg(OH)}_2$ kết tủa, $\\text{Ba(OH)}_2$ tan tốt; ngược lại $\\text{MgSO}_4$ tan tốt, $\\text{BaSO}_4$ kết tủa.', 'Chọn C.', 'Gộp chung cả hai tăng dần.', 'OH⁻ tăng dần; $\\text{SO}_4^{2-}$ giảm dần.'],
  [291, 'A', 'Phân biệt màu ngọn lửa nhóm IIA.', 'Màu ngọn lửa dùng nhận biết nhanh ion kim loại kiềm thổ trong phân tích định tính.', 'Chọn A.', 'Đảo màu Ca và Ba.', 'Ca đỏ cam, Sr đỏ son, Ba lục vàng.'],
  [292, 'B', 'Phân biệt 3 dạng thạch cao: sống ($2\\text{H}_2\\text{O}$), nung ($0{,}5\\text{H}_2\\text{O}$), khan ($0$).', 'Khi trộn với nước, thạch cao nung kết hợp lại thành thạch cao sống cứng chắc.', 'Chọn B.', 'Nhầm với thạch cao sống ($\\cdot 2\\text{H}_2\\text{O}$).', 'Bó bột/đúc tượng = thạch cao nung ($0{,}5\\text{H}_2\\text{O}$).'],
  [293, 'C', '$\\text{CaCO}_3 \\xrightarrow{t^\\circ} \\text{CaO} + \\text{CO}_2$.', '$n_{\\text{CaCO}_3} = 10/100 = 0{,}1\\text{ mol} \\Rightarrow m_{\\text{CaO}} = 0{,}1\\times 56 = 5{,}6\\text{ g}$.', 'Chọn C.', 'Trừ nhầm ra $4{,}4\\text{ g}$ (khối lượng $\\text{CO}_2$).', 'CaCO3 (100) → CaO (56) + CO2 (44).'],
  [294, 'B', 'Cân bằng giữa $\\text{CaCO}_3$ và $\\text{Ca(HCO}_3)_2$.', 'Khí $\\text{CO}_2$ làm đục nước vôi tạo $\\text{CaCO}_3$; nếu $\\text{CO}_2$ dư hoà tan ngược lại tạo $\\text{Ca(HCO}_3)_2$ (giải thích xâm thực đá vôi).', 'Chọn B.', 'Chọn nhầm HCl.', 'Hang động đá vôi: cân bằng $\\text{CaCO}_3 \\rightleftharpoons \\text{Ca(HCO}_3)_2$.'],
  [295, 'C', 'Ion cation càng lớn ít làm phân cực anion $\\text{CO}_3^{2-}$ nên muối càng bền.', 'Nhiệt độ bắt đầu phân hủy của $\\text{MgCO}_3$ thấp hơn nhiều so với $\\text{CaCO}_3$ và $\\text{BaCO}_3$.', 'Chọn C.', 'Đảo ngược thứ tự độ bền nhiệt.', 'Xuống nhóm IIA → muối carbonate/nitrate bền nhiệt hơn.'],
  [296, 'B', 'Tỉ lệ $1 < n_{\\text{CO}_2}/n_{\\text{Ca(OH)}_2} = 1{,}5 < 2$ nên tạo 2 muối.', 'Dùng công thức nhanh: $n_{\\text{CaCO}_3} = n_{\\text{OH}^-} - n_{\\text{CO}_2} = 0{,}20 - 0{,}15 = 0{,}05\\text{ mol} \\Rightarrow m = 5{,}0\\text{ g}$.', 'Chọn B.', 'Lấy thẳng theo $n_{\\text{Ca(OH)}_2}$ ra $10\\text{ g}$.', 'Khi $\\text{CO}_2$ hoà tan bớt kết tủa: $n_{\\downarrow} = n_{\\text{OH}^-} - n_{\\text{CO}_2}$.'],
  [297, 'A', 'Định nghĩa nước cứng.', 'Nước chứa nhiều $\\text{Ca}^{2+}, \\text{Mg}^{2+}$ là nước cứng; ít hoặc không có là nước mềm.', 'Chọn A.', 'Nhầm sang anion $\\text{Cl}^-, \\text{SO}_4^{2-}$.', 'Tính cứng = $\\text{Ca}^{2+}$ và $\\text{Mg}^{2+}$.'],
  [298, 'D', 'Phân loại nước cứng theo anion đi kèm.', 'Chỉ chứa anion $\\text{HCO}_3^-$ nên dễ loại bỏ bằng cách đun sôi (tạm thời).', 'Chọn D.', 'Gọi nhầm là nước mềm.', 'Chỉ $\\text{HCO}_3^-$ → tạm thời; chỉ $\\text{Cl}^-, \\text{SO}_4^{2-}$ → vĩnh cửu.'],
  [299, 'A', 'Đun sôi chỉ phân hủy $\\text{HCO}_3^-$, không tác động $\\text{Cl}^-, \\text{SO}_4^{2-}$.', '$\\text{CaCl}_2$ và $\\text{MgSO}_4$ vẫn tan hoàn toàn sau khi đun sôi nên nước vẫn cứng.', 'Chọn A.', 'Cho rằng đun sôi làm mềm được mọi loại nước.', 'Vĩnh cửu → không mềm được bằng đun sôi.'],
  [300, 'D', 'Kết tủa trực tiếp $\\text{Ca}^{2+}, \\text{Mg}^{2+}$ mà không thêm ion cứng mới.', '$\\text{CO}_3^{2-}$ và $\\text{PO}_4^{3-}$ đều tạo kết tủa không tan với $\\text{Ca}^{2+}, \\text{Mg}^{2+}$.', 'Chọn D.', 'Chọn $\\text{Ca(OH)}_2$ dư (thậm chí làm tăng $\\text{Ca}^{2+}$!).', 'Đa năng cho mọi nước cứng: $\\text{Na}_2\\text{CO}_3$, $\\text{Na}_3\\text{PO}_4$, trao đổi ion.'],
  [301, 'A', 'Nước cứng tạo kết tủa với xà phòng nên làm **giảm** bọt.', 'Các tác hại đúng gồm hao xà phòng, hỏng vải, đóng cặn ống nước/nồi hơi và giảm độ ngon món ăn.', 'Chọn A.', 'Đọc lướt chữ "nhiều bọt".', 'Nước cứng = ít bọt, cặn trắng.'],
  [302, 'D', '1 mol $\\text{Ca(HCO}_3)_2$ nhiệt phân tạo 1 mol $\\text{CaCO}_3$.', '$n = 16{,}2/162 = 0{,}1\\text{ mol} \\Rightarrow m_{\\text{CaCO}_3} = 0{,}1\\times 100 = 10{,}0\\text{ g}$.', 'Chọn D.', 'Nhân nhầm hệ số 2.', 'Bảo toàn Ca: $n_{\\text{CaCO}_3} = n_{\\text{Ca(HCO}_3)_2}$.'],
  [303, 'D', 'Nguyên tắc cột trao đổi cation (cationit).', 'Nhựa cationit giữ chặt $\\text{Ca}^{2+}, \\text{Mg}^{2+}$ và giải phóng $\\text{Na}^+$ (không gây cứng nước).', 'Chọn D.', 'Chọn ion kim loại kiềm thổ khác ($\\text{Ba}^{2+}$).', 'Trao đổi ion: bắt $\\text{Ca}^{2+}/\\text{Mg}^{2+}$, nhả $\\text{Na}^+/\\text{H}^+$.'],
  [304, 'C', 'Tổng $n_{\\text{Na}_2\\text{CO}_3} = n_{\\text{Ca}^{2+}} + n_{\\text{Mg}^{2+}}$.', '$n_{\\text{Ca}^{2+}} = 1\\text{ mol}$, $n_{\\text{Mg}^{2+}} = 2\\text{ mol} \\Rightarrow n_{\\text{Na}_2\\text{CO}_3} = 3\\text{ mol} \\Rightarrow m = 3\\times 106 = 318\\text{ g}$.', 'Chọn C.', 'Chỉ tính riêng cho $\\text{Ca}^{2+}$ hoặc $\\text{Mg}^{2+}$.', 'Tính tổng số mol hai cation hoá trị II.']
];

export const g12ChemistryModule7Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `chem12-s${suffix}`,
      courseId: 'grade12:chemistry',
      moduleId: 'chem12-m7',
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

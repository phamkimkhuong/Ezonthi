import type { TheoryBlock } from '@/data/schema';

export const bio12Module7Theory: TheoryBlock[] = [
  {
    id: 'tb-bio12-m7-01',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m7',
    lessonIds: ['bio12-kntt-l20'],
    outcomeIds: ['out-bio12-m7-01'],
    questionTypeIds: ['bio12-qt20'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Quần xã sinh vật & mối quan hệ giữa các loài',
    objectives: ['Trình bày đặc trưng thành phần loài (độ phong phú, độ đa dạng, loài ưu thế, đặc trưng, chủ chốt).', 'Phân biệt chính xác các mối quan hệ hỗ trợ và đối kháng giữa các loài khác nhau.'],
    content: [
      'Quần xã sinh vật là tập hợp các quần thể thuộc nhiều loài khác nhau cùng sống trong một không gian xác định và tương tác mật thiết với nhau. Độ đa dạng của quần xã thể hiện qua số lượng loài (độ phong phú) và tỉ lệ số cá thể mỗi loài (độ đồng đều). Loài ưu thế có sinh khối lớn chi phối môi trường; loài đặc trưng chỉ có (hoặc tập trung cao) ở quần xã đó; loài chủ chốt tuy số lượng ít nhưng giữ vai trò kiểm soát cấu trúc quần xã.',
      'Các mối quan hệ hỗ trợ gồm: cộng sinh (+,+ bắt buộc), hợp tác (+,+ không bắt buộc), hội sinh (+,0). Các mối quan hệ đối kháng gồm: cạnh tranh (-,-), kí sinh (+,- không giết chết vật chủ ngay), sinh vật ăn sinh vật (+,-) và ức chế–cảm nhiễm (0,-).'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'Địa y (nấm + tảo/vi khuẩn lam), vi khuẩn nốt sần + cây họ Đậu = cộng sinh.',
      'Cây phong lan bám cây gỗ, cá ép bám cá lớn = hội sinh.',
      'Ức chế–cảm nhiễm: một loài tiết chất độc làm hại loài khác một cách vô tình (VD: tảo giáp nở hoa, cây tỏi tiết chất ức chế vi sinh vật).'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m7-01-a',
        title: 'Phân loại nhanh bằng bảng dấu (+/-/0)',
        problem: 'Xác định quan hệ: (1) Chim sáo đậu trên lưng trâu bắt rận; (2) Dây tơ hồng hút nhựa cây nhãn.',
        steps: ['(1) Chim có thức ăn (+), trâu bớt kí sinh (+), tách rời vẫn sống được ⇒ hợp tác.', '(2) Dây tơ hồng lấy chất dinh dưỡng (+), cây nhãn bị hại (-) ⇒ kí sinh.'],
        answer: '(1) Hợp tác; (2) Kí sinh'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m7-01-a',
        question: 'Loài có số lượng ít nhưng việc mất nó làm biến đổi mạnh cấu trúc toàn bộ quần xã gọi là:',
        options: ['Loài chủ chốt (keystone species)', 'Loài ưu thế', 'Loài ngoại lai', 'Loài đặc hữu'],
        correctAnswer: 'A',
        explanation: 'Loài chủ chốt giữ vai trò kiểm soát mạnh mẽ dù sinh khối hoặc số lượng không lớn (VD: rái cá biển).'
      },
      {
        id: 'cp-bio12-m7-01-b',
        question: 'Cây phong lan sống bám trên thân cây gỗ lớn trong rừng mưa nhiệt đới thuộc mối quan hệ:',
        options: ['Hội sinh', 'Kí sinh', 'Cộng sinh', 'Ức chế–cảm nhiễm'],
        correctAnswer: 'A',
        explanation: 'Phong lan có nơi bám nhận sáng (+), cây gỗ không lợi không hại (0) ⇒ hội sinh.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-bio12-m7-02',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m7',
    lessonIds: ['bio12-kntt-l21'],
    outcomeIds: ['out-bio12-m7-02'],
    questionTypeIds: ['bio12-qt21'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Hệ sinh thái, chuỗi/lưới thức ăn & dòng năng lượng',
    objectives: ['Phân biệt sinh vật sản xuất, tiêu thụ, phân giải; đọc đúng chuỗi, lưới thức ăn và bậc dinh dưỡng.', 'Phân biệt 3 dạng tháp sinh thái và tính nhanh hiệu suất truyền năng lượng.'],
    content: [
      'Hệ sinh thái gồm quần xã sinh vật và sinh cảnh (nhân tố vô sinh). Dòng năng lượng chảy MỘT CHIỀU từ sinh vật sản xuất (bậc dinh dưỡng cấp 1) qua các sinh vật tiêu thụ bậc 1 (cấp 2), tiêu thụ bậc 2 (cấp 3)... Ở mỗi bậc dinh dưỡng, khoảng 90% năng lượng bị thất thoát (hô hấp tỏa nhiệt, bài tiết, bộ phận không sử dụng), chỉ khoảng 10% chuyển lên bậc kế tiếp.',
      'Ba dạng tháp sinh thái gồm: tháp số lượng, tháp sinh khối (có thể bị đảo ngược ở hệ sinh thái nước do sinh vật phù du sinh sản rất nhanh) và tháp năng lượng (LUÔN hoàn thiện dạng đáy rộng đỉnh hẹp, không bao giờ đảo ngược).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-bio12-m7-02-1',
        label: 'Hiệu suất sinh thái giữa hai bậc liên tiếp',
        expression: 'H = \\frac{E_{n}}{E_{n-1}} \\times 100\\%',
        variables: [{ symbol: 'E_n', meaning: 'năng lượng bậc dinh dưỡng trên (kJ hoặc kcal)' }, { symbol: 'E_{n-1}', meaning: 'năng lượng bậc dinh dưỡng dưới liền kề' }],
        conditions: ['Thường dao động quanh 10%']
      }
    ],
    keyPoints: [
      'Tiêu thụ bậc k = Bậc dinh dưỡng cấp (k + 1).',
      'Sinh vật phân giải (vi khuẩn, nấm) chuyển chất hữu cơ thành chất vô cơ khép kín chu trình vật chất.',
      'Tháp năng lượng luôn có hình chuẩn đáy rộng – đỉnh nhỏ.'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m7-02-a',
        title: 'Tính năng lượng qua 3 bậc dinh dưỡng',
        problem: 'Cỏ có năng lượng $2 \\times 10^5$ kcal; hiệu suất mỗi bậc là 10%. Chuỗi: Cỏ → Thỏ → Cáo. Năng lượng tích lũy ở cáo là bao nhiêu?',
        steps: ['Thỏ (tiêu thụ bậc 1, cấp 2) $= 2 \\times 10^5 \\times 10\\% = 2 \\times 10^4$ kcal.', 'Cáo (tiêu thụ bậc 2, cấp 3) $= 2 \\times 10^4 \\times 10\\% = 2000$ kcal.'],
        answer: '2000 kcal'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m7-02-a',
        question: 'Trong chuỗi thức ăn: Lúa → Sâu → Chim → Rắn, loài chim thuộc:',
        options: ['SV tiêu thụ bậc 2, bậc dinh dưỡng cấp 3', 'SV tiêu thụ bậc 2, bậc dinh dưỡng cấp 2', 'SV tiêu thụ bậc 3, bậc dinh dưỡng cấp 3', 'SV sản xuất'],
        correctAnswer: 'A',
        explanation: 'Lúa (cấp 1) → Sâu (tiêu thụ bậc 1, cấp 2) → Chim (tiêu thụ bậc 2, cấp 3).'
      },
      {
        id: 'cp-bio12-m7-02-b',
        question: 'Dạng tháp sinh thái nào KHÔNG BAO GIỜ bị đảo ngược?',
        options: ['Tháp năng lượng', 'Tháp số lượng', 'Tháp sinh khối', 'Cả 3 đều đảo ngược được'],
        correctAnswer: 'A',
        explanation: 'Do năng lượng luôn thất thoát khoảng 90% qua mỗi bậc dinh dưỡng.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-bio12-m7-03',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m7',
    lessonIds: ['bio12-kntt-l22'],
    outcomeIds: ['out-bio12-m7-03'],
    questionTypeIds: ['bio12-qt22'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Diễn thế sinh thái, sinh quyển & chu trình sinh–địa–hóa',
    objectives: ['Phân biệt diễn thế nguyên sinh và thứ sinh; kể tên và nêu đặc điểm các khu sinh học chính.', 'Mô tả vai trò sinh học then chốt trong chu trình carbon, nitrogen và nước.'],
    content: [
      'Diễn thế sinh thái là quá trình biến đổi tuần tự của quần xã qua các giai đoạn tương ứng với biến đổi môi trường. Diễn thế nguyên sinh bắt đầu từ nơi hoàn toàn trống trơn (chưa có đất, sinh vật) và thường hướng tới quần xã đỉnh cực tương đối ổn định. Diễn thế thứ sinh xuất hiện ở nơi đã từng có quần xã nhưng bị hủy hoại (cháy rừng, đất canh tác bỏ hoang) và có thể phục hồi nhanh hơn hoặc suy thoái nếu bị tác động lặp lại.',
      'Trong chu trình carbon, $\\text{CO}_2$ đi vào quần xã nhờ quang hợp và trả lại khí quyển nhờ hô hấp, phân giải và đốt nhiên liệu hóa thạch. Trong chu trình nitrogen, thực vật chỉ hấp thụ chủ yếu $\\text{NH}_4^+$ và $\\text{NO}_3^-$ nhờ hoạt động của vi khuẩn cố định đạm, amon hóa và nitrat hóa.'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'Nguyên sinh: dung nham, cồn cát, đảo đá mới (rất chậm). Thứ sinh: sau cháy rừng, nương rẫy bỏ hoang (nhanh hơn).',
      'Khu sinh học đa dạng nhất trên cạn: Rừng mưa nhiệt đới; trên biển: Rạn san hô.',
      'Cố định $\\text{N}_2$: vi khuẩn Rhizobium, vi khuẩn lam (tạo $\\text{NH}_4^+$). Phản nitrat hóa: chuyển $\\text{NO}_3^- \\to \\text{N}_2$ (làm nghèo đạm đất).'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m7-03-a',
        title: 'Phân loại diễn thế sinh thái',
        problem: 'Một khu rừng thông bị chặt trắng rồi bỏ hoang 20 năm sau mọc lên cây bụi và cây gỗ non. Đây là dạng diễn thế gì?',
        steps: ['Môi trường đất trước đó đã có quần xã rừng thông và mầm sinh vật trong đất.', 'Vì vậy sự thay thế quần xã mới là diễn thế thứ sinh.'],
        answer: 'Diễn thế thứ sinh'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m7-03-a',
        question: 'Quá trình nào đưa carbon từ khí quyển ($\\text{CO}_2$) vào trong các hợp chất hữu cơ của quần xã sinh vật?',
        options: ['Quang hợp của sinh vật sản xuất', 'Hô hấp của động vật', 'Đốt than đá và dầu mỏ', 'Phản nitrat hóa'],
        correctAnswer: 'A',
        explanation: 'Quang hợp cố định $\\text{CO}_2$ thành carbohydrate đi vào chuỗi thức ăn.'
      },
      {
        id: 'cp-bio12-m7-03-b',
        question: 'Khu sinh học nào trên cạn có độ đa dạng loài cao nhất?',
        options: ['Rừng mưa nhiệt đới', 'Đài nguyên (tundra)', 'Hoang mạc', 'Rừng lá kim phương Bắc (taiga)'],
        correctAnswer: 'A',
        explanation: 'Rừng mưa nhiệt đới có nhiệt độ, lượng mưa và bức xạ cao ổn định quanh năm.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  }
];

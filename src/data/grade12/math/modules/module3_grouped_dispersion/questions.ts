import type { CourseQuestion } from '@/data/schema';
import type { PracticeRole, QuestionRepresentationType } from '@/types';

type ChoiceSpec = {
  id: string;
  lessonId: string;
  questionTypeId: string;
  subTypeId: string;
  practiceRole: PracticeRole;
  representationType: QuestionRepresentationType;
  content: string;
  options: [string, string, string, string];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  outcomeId: string;
  difficulty?: CourseQuestion['difficulty'];
  isMasteryHoldout?: boolean;
  misconceptionId?: string;
};

const q = (
  id: string,
  lessonId: string,
  questionTypeId: string,
  subTypeId: string,
  practiceRole: PracticeRole,
  representationType: QuestionRepresentationType,
  content: string,
  options: ChoiceSpec['options'],
  correctAnswer: ChoiceSpec['correctAnswer'],
  outcomeId: string,
  difficulty: CourseQuestion['difficulty'] = 'medium',
  isMasteryHoldout = false,
  misconceptionId?: string
): ChoiceSpec => ({
  id,
  lessonId,
  questionTypeId,
  subTypeId,
  practiceRole,
  representationType,
  content,
  options,
  correctAnswer,
  outcomeId,
  difficulty,
  isMasteryHoldout,
  misconceptionId
});

const specs: ChoiceSpec[] = [
  // Dạng 9: Khoảng biến thiên và khoảng tứ phân vị (math12-qt09)
  q(
    'math12-q129',
    'math12-kntt-l9',
    'math12-qt09',
    'math12-qt09-st-range',
    'guided',
    'table',
    'Cho mẫu số liệu ghép nhóm gồm các khoảng $[10; 20)$, $[20; 30)$, $[30; 40)$ và $[40; 50)$ có tần số tương ứng là $4$, $12$, $9$ và $5$. Khoảng biến thiên $R$ của mẫu số liệu ghép nhóm này bằng:',
    ['$10$', '$30$', '$40$', '$50$'],
    'C',
    'out-math12-m3-01',
    'easy'
  ),
  q(
    'math12-q130',
    'math12-kntt-l9',
    'math12-qt09',
    'math12-qt09-st-range',
    'misconception_check',
    'table',
    'Thống kê thời gian sử dụng điện thoại (phút/ngày) của một nhóm học sinh được chia thành $5$ khoảng: $[0; 30)$ có $0$ em, $[30; 60)$ có $6$ em, $[60; 90)$ có $14$ em, $[90; 120)$ có $8$ em và $[120; 150)$ có $0$ em. Khoảng biến thiên của mẫu số liệu ghép nhóm là:',
    ['$60$ phút', '$90$ phút', '$120$ phút', '$150$ phút'],
    'B',
    'out-math12-m3-01',
    'easy',
    false,
    'misc-math12-m3-01'
  ),
  q(
    'math12-q131',
    'math12-kntt-l9',
    'math12-qt09',
    'math12-qt09-st-range',
    'near_transfer',
    'table',
    'Chiều cao ($\\text{cm}$) của các cây giống được phân vào bốn nhóm $[20; 25)$, $[25; 30)$, $[30; 35)$, $[35; 40)$ đều có tần số dương. Nếu loại bỏ hết các cây thuộc nhóm $[35; 40)$ sao cho tần số nhóm này về $0$, khoảng biến thiên của mẫu mới thay đổi thế nào?',
    ['Giảm $5\\text{ cm}$', 'Tăng $5\\text{ cm}$', 'Không thay đổi', 'Giảm $10\\text{ cm}$'],
    'A',
    'out-math12-m3-01',
    'easy'
  ),
  q(
    'math12-q132',
    'math12-kntt-l9',
    'math12-qt09',
    'math12-qt09-st-range',
    'representation_switch',
    'text',
    'Một mẫu số liệu gốc được gom lại thành bảng ghép nhóm các lớp liên tiếp mà hai lớp biên đều chứa dữ liệu. So sánh khoảng biến thiên $R$ của mẫu ghép nhóm với khoảng biến thiên $R_{\\text{gốc}}$ của mẫu số liệu gốc ban đầu, khẳng định nào luôn đúng?',
    ['$R < R_{\\text{gốc}}$', '$R = R_{\\text{gốc}}$', '$R \\ge R_{\\text{gốc}}$', 'Không thể so sánh được'],
    'C',
    'out-math12-m3-01',
    'medium'
  ),
  q(
    'math12-q133',
    'math12-kntt-l9',
    'math12-qt09',
    'math12-qt09-st-range',
    'near_transfer',
    'text',
    'Một mẫu số liệu ghép nhóm gồm $6$ nhóm liên tiếp có độ rộng mỗi nhóm đều bằng $5$, đầu mút trái của nhóm đầu tiên là $12$ và mọi nhóm đều có tần số khác $0$. Khoảng biến thiên của mẫu số liệu đó bằng bao nhiêu?',
    ['$25$', '$27$', '$30$', '$42$'],
    'C',
    'out-math12-m3-01',
    'medium'
  ),
  q(
    'math12-q134',
    'math12-kntt-l9',
    'math12-qt09',
    'math12-qt09-st-range',
    'retention',
    'text',
    'Thời gian tự học hằng ngày (giờ) của lớp $12\\text{A}$ được ghép từ $1$ đến $5$ giờ, còn lớp $12\\text{B}$ được ghép từ $0{,}5$ đến $5{,}5$ giờ (các nhóm biên đều có học sinh). Hiệu khoảng biến thiên $R_{12\\text{B}} - R_{12\\text{A}}$ bằng:',
    ['$0{,}5$ giờ', '$1$ giờ', '$1{,}5$ giờ', '$2$ giờ'],
    'B',
    'out-math12-m3-01',
    'medium'
  ),
  q(
    'math12-q135',
    'math12-kntt-l9',
    'math12-qt09',
    'math12-qt09-st-range',
    'far_transfer',
    'text',
    'Trong thực tế thống kê thu nhập hộ gia đình, khi xuất hiện một vài hộ có mức thu nhập đột biến vượt xa mặt bằng chung, chỉ số nào đo độ phân tán đáng tin cậy hơn và vì sao?',
    [
      'Khoảng biến thiên, vì nó phản ánh đầy đủ hộ giàu nhất và nghèo nhất',
      'Khoảng biến thiên, vì nó chỉ phụ thuộc hai đầu mút biên nên dễ tính',
      'Khoảng tứ phân vị, vì nó bằng một nửa khoảng biến thiên',
      'Khoảng tứ phân vị, vì nó đo $50\\%$ dữ liệu trung tâm nên ít bị nhiễu bởi giá trị ngoại lệ'
    ],
    'D',
    'out-math12-m3-01',
    'medium'
  ),
  q(
    'math12-q136',
    'math12-kntt-l9',
    'math12-qt09',
    'math12-qt09-st-range',
    'mastery_holdout',
    'table',
    'Thống kê quãng đường chạy bộ ($\\text{km}$) trong tuần của $40$ vận động viên: $[10; 15): m$ ($m > 0$), $[15; 20): 12$, $[20; 25): 18$, $[25; 30): 4$, $[30; 35): n$ ($m, n \\in \\mathbb{N}$). Giá trị nhỏ nhất có thể của khoảng biến thiên $R$ bằng bao nhiêu $\\text{km}$?',
    ['$15\\text{ km}$', '$20\\text{ km}$', '$25\\text{ km}$', '$30\\text{ km}$'],
    'B',
    'out-math12-m3-01',
    'hard',
    true
  ),
  q(
    'math12-q137',
    'math12-kntt-l9',
    'math12-qt09',
    'math12-qt09-st-iqr',
    'guided',
    'text',
    'Biết một mẫu số liệu ghép nhóm có tứ phân vị thứ nhất $Q_1 = 14{,}5$, trung vị $Q_2 = 18{,}0$ và tứ phân vị thứ ba $Q_3 = 23{,}5$. Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu đó là:',
    ['$5{,}5$', '$9$', '$3{,}5$', '$19$'],
    'B',
    'out-math12-m3-01',
    'easy'
  ),
  q(
    'math12-q138',
    'math12-kntt-l9',
    'math12-qt09',
    'math12-qt09-st-iqr',
    'near_transfer',
    'table',
    'Cho bảng phân bố tần số ghép nhóm cỡ $n = 40$: $[0; 10)$ có $5$ giá trị, $[10; 20)$ có $15$ giá trị, $[20; 30)$ có $12$ giá trị, $[30; 40)$ có $8$ giá trị. Tứ phân vị thứ nhất $Q_1$ nằm trong nhóm nào?',
    ['$[0; 10)$', '$[10; 20)$', '$[20; 30)$', '$[30; 40)$'],
    'B',
    'out-math12-m3-01',
    'easy'
  ),
  q(
    'math12-q139',
    'math12-kntt-l9',
    'math12-qt09',
    'math12-qt09-st-iqr',
    'near_transfer',
    'table',
    'Xét mẫu số liệu ghép nhóm cỡ $n = 32$ gồm các nhóm $[10; 20): 4$, $[20; 30): 8$, $[30; 40): 12$ và $[40; 50): 8$. Tứ phân vị thứ nhất $Q_1$ của mẫu bằng bao nhiêu?',
    ['$20$', '$24$', '$25$', '$27{,}5$'],
    'C',
    'out-math12-m3-01',
    'medium'
  ),
  q(
    'math12-q140',
    'math12-kntt-l9',
    'math12-qt09',
    'math12-qt09-st-iqr',
    'misconception_check',
    'table',
    'Tìm tứ phân vị thứ ba $Q_3$ của mẫu số liệu ghép nhóm cỡ $n = 40$ sau: $[2; 6): 6$, $[6; 10): 10$, $[10; 14): 16$, $[14; 18): 8$.',
    ['$12{,}5$', '$13$', '$13{,}25$', '$13{,}5$'],
    'D',
    'out-math12-m3-01',
    'medium'
  ),
  q(
    'math12-q141',
    'math12-kntt-l9',
    'math12-qt09',
    'math12-qt09-st-iqr',
    'representation_switch',
    'table',
    'Chiều cao ($\\text{cm}$) của $60$ học sinh được chia thành $4$ nhóm: $[150; 155)$ có $9$ em, $[155; 160)$ có $15$ em, $[160; 165)$ có $21$ em và $[165; 170)$ có $15$ em. Tính khoảng tứ phân vị $\\Delta_Q$ của bảng số liệu trên.',
    ['$6\\text{ cm}$', '$8\\text{ cm}$', '$10\\text{ cm}$', '$12\\text{ cm}$'],
    'B',
    'out-math12-m3-01',
    'medium'
  ),
  q(
    'math12-q142',
    'math12-kntt-l9',
    'math12-qt09',
    'math12-qt09-st-iqr',
    'retention',
    'text',
    'Một tập dữ liệu có $Q_1 = 22$ và $Q_3 = 38$. Theo quy tắc khoảng tứ phân vị, giá trị nào dưới đây là giá trị ngoại lệ?',
    ['$-1$', '$45$', '$60$', '$65$'],
    'D',
    'out-math12-m3-01',
    'medium'
  ),
  q(
    'math12-q143',
    'math12-kntt-l9',
    'math12-qt09',
    'math12-qt09-st-iqr',
    'far_transfer',
    'text',
    'Thống kê số giờ đọc sách hằng tuần ở hai câu lạc bộ (cùng $40$ thành viên) cho thấy CLB A có $Q_1 = 3{,}2; Q_3 = 6{,}8$, còn CLB B có $Q_1 = 4{,}0; Q_3 = 6{,}4$. Theo tiêu chí khoảng tứ phân vị, nhận xét nào đúng?',
    [
      'CLB A có $50\\%$ số liệu ở giữa tập trung đồng đều hơn CLB B',
      'CLB B có $50\\%$ số liệu ở giữa tập trung đồng đều hơn CLB A',
      'Hai câu lạc bộ có độ phân tán $50\\%$ dữ liệu trung tâm như nhau',
      'Không đủ dữ kiện so sánh vì chưa biết số trung bình'
    ],
    'B',
    'out-math12-m3-01',
    'medium'
  ),
  q(
    'math12-q144',
    'math12-kntt-l9',
    'math12-qt09',
    'math12-qt09-st-iqr',
    'mastery_holdout',
    'table',
    'Cho mẫu số liệu ghép nhóm cỡ $n = 40$ gồm $4$ nhóm: $[0; 10): 6$, $[10; 20): a$, $[20; 30): 12$, $[30; 40): b$. Biết tứ phân vị thứ nhất $Q_1 = 15$. Hãy xác định tần số $a$.',
    ['$6$', '$8$', '$10$', '$12$'],
    'B',
    'out-math12-m3-01',
    'hard',
    true
  ),

  // Dạng 10: Phương sai và độ lệch chuẩn ghép nhóm (math12-qt10)
  q(
    'math12-q145',
    'math12-kntt-l10',
    'math12-qt10',
    'math12-qt10-st-variance-std',
    'guided',
    'table',
    'Khi tính số trung bình và phương sai của mẫu số liệu ghép nhóm, giá trị đại diện $x_i$ của nhóm $[12; 20)$ là bao nhiêu?',
    ['$14$', '$16$', '$18$', '$32$'],
    'B',
    'out-math12-m3-02',
    'easy'
  ),
  q(
    'math12-q146',
    'math12-kntt-l10',
    'math12-qt10',
    'math12-qt10-st-variance-std',
    'near_transfer',
    'text',
    'Một mẫu số liệu ghép nhóm có phương sai $s^2 = 6{,}25$. Độ lệch chuẩn $s$ của mẫu bằng bao nhiêu?',
    ['$1{,}25$', '$2{,}5$', '$3{,}125$', '$39{,}0625$'],
    'B',
    'out-math12-m3-02',
    'easy'
  ),
  q(
    'math12-q147',
    'math12-kntt-l10',
    'math12-qt10',
    'math12-qt10-st-variance-std',
    'misconception_check',
    'text',
    'Một mẫu số liệu ghép nhóm về chiều cao (đơn vị $\\text{cm}$) gồm $n = 50$ học sinh. Theo công thức SGK Toán 12, khi tính phương sai $s^2$ ta chia tổng độ lệch bình phương cho số nào và đơn vị của $s^2$ là gì?',
    [
      'Chia cho $49$, đơn vị $\\text{cm}$',
      'Chia cho $50$, đơn vị $\\text{cm}$',
      'Chia cho $50$, đơn vị $\\text{cm}^2$',
      'Chia cho $49$, đơn vị $\\text{cm}^2$'
    ],
    'C',
    'out-math12-m3-02',
    'easy',
    false,
    'misc-math12-m3-02'
  ),
  q(
    'math12-q148',
    'math12-kntt-l10',
    'math12-qt10',
    'math12-qt10-st-variance-std',
    'representation_switch',
    'table',
    'Thời gian hoàn thành bài tập (phút) của $20$ học sinh được ghép nhóm như sau: $[2; 4)$ có $5$ em, $[4; 6)$ có $10$ em và $[6; 8)$ có $5$ em. Phương sai $s^2$ của mẫu số liệu ghép nhóm bằng:',
    ['$\\sqrt{2}$', '$2$', '$4$', '$5$'],
    'B',
    'out-math12-m3-02',
    'medium'
  ),
  q(
    'math12-q149',
    'math12-kntt-l10',
    'math12-qt10',
    'math12-qt10-st-variance-std',
    'near_transfer',
    'table',
    'Khảo sát khối lượng ($\\text{kg}$) của $16$ kiện hàng cho bảng: $[10; 14): 2$, $[14; 18): 12$, $[18; 22): 2$. Độ lệch chuẩn $s$ của mẫu số liệu này là:',
    ['$1{,}6\\text{ kg}$', '$2\\text{ kg}$', '$4\\text{ kg}$', '$2\\sqrt{2}\\text{ kg}$'],
    'B',
    'out-math12-m3-02',
    'medium'
  ),
  q(
    'math12-q150',
    'math12-kntt-l10',
    'math12-qt10',
    'math12-qt10-st-variance-std',
    'retention',
    'table',
    'Xét mẫu số liệu ghép nhóm cỡ $n = 10$ gồm ba nhóm $[1; 3): 4$, $[3; 5): 4$ và $[5; 7): 2$. Phương sai $s^2$ của mẫu số liệu đó bằng:',
    ['$2{,}04$', '$2{,}24$', '$2{,}40$', '$1{,}50$'],
    'B',
    'out-math12-m3-02',
    'medium'
  ),
  q(
    'math12-q151',
    'math12-kntt-l10',
    'math12-qt10',
    'math12-qt10-st-variance-std',
    'far_transfer',
    'text',
    'Biết một mẫu số liệu ghép nhóm có số trung bình $\\overline{x} = 8$ và trung bình của các bình phương giá trị đại diện $\\frac{1}{n}\\sum_{i=1}^k m_i x_i^2 = 73$. Độ lệch chuẩn $s$ của mẫu bằng bao nhiêu?',
    ['$3$', '$9$', '$\\sqrt{65}$', '$65$'],
    'A',
    'out-math12-m3-02',
    'medium'
  ),
  q(
    'math12-q152',
    'math12-kntt-l10',
    'math12-qt10',
    'math12-qt10-st-variance-std',
    'mastery_holdout',
    'table',
    'Cho bảng phân bố tần số ghép nhóm đối xứng cỡ $n = 32$: $[0; 4): a$, $[4; 8): b$, $[8; 12): a$ ($a > 0$), biết độ lệch chuẩn $s = 2$. Giá trị của $b$ bằng:',
    ['$8$', '$16$', '$20$', '$24$'],
    'D',
    'out-math12-m3-02',
    'hard',
    true
  ),
  q(
    'math12-q153',
    'math12-kntt-l10',
    'math12-qt10',
    'math12-qt10-st-compare-meaning',
    'guided',
    'text',
    'Điểm trung bình kiểm tra Toán của hai nhóm A và B đều bằng $7{,}5$. Độ lệch chuẩn điểm của nhóm A là $s_A = 0{,}8$ và của nhóm B là $s_B = 1{,}4$. Nhận xét nào đúng?',
    [
      'Điểm của nhóm A đồng đều hơn nhóm B',
      'Điểm của nhóm B đồng đều hơn nhóm A',
      'Nhóm B có điểm trung bình thực tế cao hơn nhóm A',
      'Nhóm A có mức phân tán lớn hơn nhóm B'
    ],
    'A',
    'out-math12-m3-02',
    'easy'
  ),
  q(
    'math12-q154',
    'math12-kntt-l10',
    'math12-qt10',
    'math12-qt10-st-compare-meaning',
    'near_transfer',
    'text',
    'Hai mã cổ phiếu X và Y có tỉ suất sinh lời trung bình tháng đều bằng $1{,}2\\%$, với phương sai lần lượt là $s_X^2 = 4{,}84$ và $s_Y^2 = 2{,}56$. Nếu nhà đầu tư ưu tiên lựa chọn phương án ít biến động rủi ro hơn thì nên chọn mã nào?',
    [
      'Mã X vì phương sai lớn hơn',
      'Mã Y vì phương sai nhỏ hơn',
      'Hai mã có mức rủi ro như nhau vì cùng lợi nhuận trung bình',
      'Không thể đánh giá qua phương sai'
    ],
    'B',
    'out-math12-m3-02',
    'easy'
  ),
  q(
    'math12-q155',
    'math12-kntt-l10',
    'math12-qt10',
    'math12-qt10-st-compare-meaning',
    'misconception_check',
    'text',
    'Nếu tịnh tiến toàn bộ bảng số liệu ghép nhóm bằng cách cộng thêm $10$ vào tất cả đầu mút nhóm (giữ nguyên tần số từng nhóm), phương sai $s^2$ của mẫu số liệu mới thay đổi ra sao?',
    ['Tăng thêm $10$', 'Tăng thêm $100$', 'Gấp $10$ lần', 'Không thay đổi'],
    'D',
    'out-math12-m3-02',
    'medium',
    false,
    'misc-math12-m3-02'
  ),
  q(
    'math12-q156',
    'math12-kntt-l10',
    'math12-qt10',
    'math12-qt10-st-compare-meaning',
    'near_transfer',
    'text',
    'Cho mẫu số liệu ghép nhóm có phương sai bằng $5$. Khi nhân tất cả các đầu mút của từng nhóm lên $3$ lần và giữ nguyên tần số tương ứng, phương sai của mẫu mới bằng:',
    ['$15$', '$30$', '$45$', '$75$'],
    'C',
    'out-math12-m3-02',
    'medium'
  ),
  q(
    'math12-q157',
    'math12-kntt-l10',
    'math12-qt10',
    'math12-qt10-st-compare-meaning',
    'representation_switch',
    'table',
    'Thống kê vận tốc ($\\text{km/h}$) của hai tuyến xe cùng $n = 20$ lượt chạy cho kết quả: Tuyến $1$ có $\\overline{x}_1 = 40$ và $s_1 = 3{,}2$; Tuyến $2$ có $\\overline{x}_2 = 40$ và $s_2 = 5{,}1$. Kết luận nào hợp lí nhất?',
    [
      'Tuyến $1$ chạy ổn định tốc độ hơn Tuyến $2$',
      'Tuyến $2$ chạy ổn định tốc độ hơn Tuyến $1$',
      'Tuyến $2$ có tốc độ trung bình cao hơn Tuyến $1$',
      'Tuyến $1$ có độ phân tán lớn hơn Tuyến $2$'
    ],
    'A',
    'out-math12-m3-02',
    'medium'
  ),
  q(
    'math12-q158',
    'math12-kntt-l10',
    'math12-qt10',
    'math12-qt10-st-compare-meaning',
    'retention',
    'text',
    'Độ lệch chuẩn của một mẫu số liệu ghép nhóm bằng $0$ khi và chỉ khi:',
    [
      'Số trung bình $\\overline{x} = 0$',
      'Mọi nhóm có cùng độ dài bằng nhau',
      'Toàn bộ số liệu chỉ nằm gọn trong đúng một nhóm duy nhất (các nhóm còn lại tần số bằng $0$)',
      'Tổng các giá trị đại diện bằng $0$'
    ],
    'C',
    'out-math12-m3-02',
    'medium'
  ),
  q(
    'math12-q159',
    'math12-kntt-l10',
    'math12-qt10',
    'math12-qt10-st-compare-meaning',
    'far_transfer',
    'text',
    'Trong Quý I, doanh thu ngày của một cửa hàng được ghép nhóm có $\\overline{x}_1 = 12$ triệu đồng và $s_1 = 1{,}8$ triệu đồng. Sang Quý II, toàn bộ các đầu mút khoảng doanh thu đều tăng gấp đôi (tần số từng nhóm giữ nguyên). Phương sai doanh thu của bảng Quý II bằng:',
    ['$3{,}24$', '$12{,}96$', '$6{,}48$', '$3{,}6$'],
    'B',
    'out-math12-m3-02',
    'medium'
  ),
  q(
    'math12-q160',
    'math12-kntt-l10',
    'math12-qt10',
    'math12-qt10-st-compare-meaning',
    'mastery_holdout',
    'text',
    'Cho mẫu số liệu ghép nhóm $M_1$ có độ lệch chuẩn $s_1 = 4$. Tạo mẫu mới $M_2$ bằng cách nhân mỗi đầu mút nhóm với $-2$ rồi cộng thêm $5$ (sắp xếp lại theo chiều tăng dần của khoảng và giữ nguyên tần số tương ứng). Phương sai của mẫu $M_2$ bằng:',
    ['$8$', '$16$', '$32$', '$64$'],
    'D',
    'out-math12-m3-02',
    'hard',
    true
  )
];

export const g12MathModule3Questions: CourseQuestion[] = specs.map(spec => ({
  id: spec.id,
  courseId: 'grade12:math',
  moduleId: 'math12-m3',
  lessonId: spec.lessonId,
  subjectId: 'math',
  topicId: 'math12-t03',
  questionTypeId: spec.questionTypeId,
  subTypeId: spec.subTypeId,
  practiceRole: spec.practiceRole,
  representationType: spec.representationType,
  isMasteryHoldout: spec.isMasteryHoldout,
  misconceptionId: spec.misconceptionId,
  content: spec.content,
  responseType: 'single_choice',
  validatorType: 'choice',
  outcomeIds: [spec.outcomeId],
  options: spec.options,
  correctAnswer: spec.correctAnswer,
  difficulty: spec.difficulty ?? 'medium',
  sourceType: 'manual'
}));

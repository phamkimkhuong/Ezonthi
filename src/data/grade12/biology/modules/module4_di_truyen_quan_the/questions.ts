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
  difficulty: CourseQuestion['difficulty'];
  isMasteryHoldout: boolean;
  misconceptionId?: string;
};

const q = (
  num: number,
  lessonNum: number,
  qtNum: number,
  subTypeId: string,
  outcomeId: string,
  practiceRole: PracticeRole,
  representationType: QuestionRepresentationType,
  content: string,
  options: ChoiceSpec['options'],
  correctAnswer: ChoiceSpec['correctAnswer'],
  difficulty: CourseQuestion['difficulty'] = 'medium',
  isMasteryHoldout = false,
  misconceptionId?: string
): ChoiceSpec => ({
  id: `bio12-q${String(num).padStart(3, '0')}`,
  lessonId: `bio12-kntt-l${lessonNum}`,
  questionTypeId: `bio12-qt${String(qtNum).padStart(2, '0')}`,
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
  q(209, 14, 14, 'bio12-qt14-st-tan-so-tu-phoi', 'out-bio12-m4-01', 'guided', 'equation',
    'Một quần thể thực vật có thành phần kiểu gene $0{,}4\\,AA : 0{,}4\\,Aa : 0{,}2\\,aa$. Tần số allele $A$ và $a$ lần lượt là:',
    ['0,8 và 0,2', '0,5 và 0,5', '0,4 và 0,6', '0,6 và 0,4'],
    'D', 'easy'),
  q(210, 14, 14, 'bio12-qt14-st-tan-so-tu-phoi', 'out-bio12-m4-01', 'guided', 'equation',
    'Trong quần thể ban đầu $100\\%$ cá thể mang kiểu gene $Aa$, sau 3 thế hệ tự thụ phấn liên tiếp, tỉ lệ kiểu gene $Aa$ còn lại là:',
    ['25% (1/4)', '12,5% (1/8)', '50% (1/2)', '6,25% (1/16)'],
    'B', 'easy'),
  q(211, 14, 14, 'bio12-qt14-st-tan-so-tu-phoi', 'out-bio12-m4-01', 'near_transfer', 'equation',
    'Một quần thể tự thụ phấn có $P: 0{,}2\\,AA : 0{,}6\\,Aa : 0{,}2\\,aa$. Sau 2 thế hệ tự thụ phấn, tỉ lệ kiểu gene $aa$ ở $F_2$ là:',
    ['0,425', '0,500', '0,200', '0,350'],
    'A', 'medium'),
  q(212, 14, 14, 'bio12-qt14-st-tan-so-tu-phoi', 'out-bio12-m4-01', 'misconception_check', 'text',
    'Nhận định nào sau đây là ĐÚNG về tác động của quá trình tự thụ phấn bắt buộc lên quần thể (không có nhân tố tiến hóa khác)?',
    ['Làm giảm nhanh tần số allele lặn $a$ về 0', 'Không làm thay đổi tần số allele nhưng làm tăng tần số đồng hợp tử và giảm tần số dị hợp tử', 'Tạo ra nhiều allele mới trong vốn gene', 'Luôn giúp quần thể đạt cân bằng Hardy–Weinberg'],
    'B', 'medium', false, 'misc-bio12-m4-01'),
  q(213, 14, 14, 'bio12-qt14-st-tan-so-tu-phoi', 'out-bio12-m4-01', 'near_transfer', 'equation',
    'Một quần thể thực vật gồm 200 cây $AA$, 400 cây $Aa$ và 400 cây $aa$. Tần số allele $a$ trong quần thể là:',
    ['0,4', '0,6', '0,5', '0,7'],
    'B', 'medium'),
  q(214, 14, 14, 'bio12-qt14-st-tan-so-tu-phoi', 'out-bio12-m4-01', 'far_transfer', 'text',
    'Cấu trúc di truyền của một quần thể tự thụ phấn lâu đời trong tự nhiên có xu hướng:',
    ['Mất hết các gene trội', 'Đạt tỉ lệ 1:2:1 cố định mãi mãi', 'Toàn bộ quần thể trở thành 100% dị hợp tử $Aa$', 'Phân hóa thành các dòng thuần chủng khác nhau với kiểu gene chủ yếu là đồng hợp tử'],
    'D', 'medium'),
  q(215, 14, 14, 'bio12-qt14-st-tan-so-tu-phoi', 'out-bio12-m4-01', 'mastery_holdout', 'equation',
    'Ở một quần thể thực vật tự thụ phấn $P: 0{,}4\\,AA : 0{,}6\\,Aa$. Biết $aa$ gây chết ở giai đoạn nảy mầm, tỉ lệ cây có kiểu gene $Aa$ sống sót ở thế hệ $F_1$ (tính trong tổng cây trưởng thành) là:',
    ['0,150', '0,550 (11/20)', '0,353 (6/17)', '0,300 (3/10)'],
    'C', 'hard', true),
  q(216, 14, 14, 'bio12-qt14-st-tan-so-tu-phoi', 'out-bio12-m4-01', 'far_transfer', 'equation',
    'Một quần thể ban đầu có tần số $AA = 0{,}2, Aa = 0{,}4, aa = 0{,}4$. Qua tự phối, tỉ lệ dị hợp $Aa$ ở $F_2$ là $0{,}1$. Muốn tỉ lệ $Aa$ giảm xuống dưới $0{,}03$ thì cần thêm ít nhất bao nhiêu thế hệ tự phối nữa?',
    ['4 thế hệ nữa (tổng 6)', '2 thế hệ nữa (tổng 4)', '1 thế hệ nữa (tổng 3)', '3 thế hệ nữa (tổng 5)'],
    'B', 'hard'),
  q(217, 14, 14, 'bio12-qt14-st-hardy-weinberg', 'out-bio12-m4-01', 'guided', 'equation',
    'Một quần thể ngẫu phối đạt trạng thái cân bằng Hardy–Weinberg có tần số allele $A = 0{,}8$. Tần số kiểu gene $Aa$ là:',
    ['0,16', '0,04', '0,64', '0,32'],
    'D', 'easy'),
  q(218, 14, 14, 'bio12-qt14-st-hardy-weinberg', 'out-bio12-m4-01', 'guided', 'equation',
    'Một quần thể ngẫu phối cân bằng có 4% cây hoa trắng ($aa$). Tần số allele lặn $a$ của quần thể là:',
    ['0,2', '0,04', '0,4', '0,8'],
    'A', 'easy'),
  q(219, 14, 14, 'bio12-qt14-st-hardy-weinberg', 'out-bio12-m4-01', 'near_transfer', 'equation',
    'Cấu trúc di truyền nào sau đây đang ở trạng thái cân bằng Hardy–Weinberg?',
    ['0,25 AA : 0,50 Aa : 0,25 aa', '0,40 AA : 0,40 Aa : 0,20 aa', '0,10 AA : 0,80 Aa : 0,10 aa', '0,60 AA : 0,20 Aa : 0,20 aa'],
    'A', 'medium'),
  q(220, 14, 14, 'bio12-qt14-st-hardy-weinberg', 'out-bio12-m4-01', 'misconception_check', 'text',
    'Một quần thể ngẫu phối có cấu trúc ban đầu $0{,}6\\,AA : 0{,}4\\,aa$ (chưa cân bằng) và thỏa mãn đầy đủ các điều kiện Hardy–Weinberg. Cần bao nhiêu thế hệ ngẫu phối để quần thể đạt cân bằng?',
    ['Phải cần ít nhất 5 thế hệ', 'Phải lai phân tích toàn bộ quần thể', 'Chỉ cần 1 thế hệ ngẫu phối', 'Không bao giờ đạt được cân bằng'],
    'C', 'medium', false, 'misc-bio12-m4-01'),
  q(221, 14, 14, 'bio12-qt14-st-hardy-weinberg', 'out-bio12-m4-01', 'near_transfer', 'text',
    'Điều kiện nào KHÔNG nằm trong các điều kiện để quần thể duy trì trạng thái cân bằng Hardy–Weinberg?',
    ['Kích thước quần thể đủ lớn', 'Các cá thể giao phối hoàn toàn ngẫu nhiên', 'Luôn xảy ra chọn lọc tự nhiên giữ lại allele trội mạnh', 'Không có đột biến và di–nhập gene'],
    'C', 'medium'),
  q(222, 14, 14, 'bio12-qt14-st-hardy-weinberg', 'out-bio12-m4-01', 'far_transfer', 'equation',
    'Ở người, quần thể cân bằng có tần số bệnh bạch tạng ($aa$) là $1/10\\,000$. Tỉ lệ xấp xỉ người bình thường mang allele gây bệnh ($Aa$) trong quần thể là:',
    ['1%', '10%', '0,01%', '≈ 1,98% (gần 2%)'],
    'D', 'medium'),
  q(223, 14, 14, 'bio12-qt14-st-hardy-weinberg', 'out-bio12-m4-01', 'mastery_holdout', 'equation',
    'Một quần thể ngẫu phối cân bằng có 84% cá thể kiểu hình trội ($A\\text{-}$). Trong số các cá thể mang kiểu hình trội đó, xác suất chọn được một cá thể dị hợp ($Aa$) là:',
    ['3/7', '0,48', '4/7', '1/2'],
    'C', 'hard', true),
  q(224, 14, 14, 'bio12-qt14-st-hardy-weinberg', 'out-bio12-m4-01', 'far_transfer', 'equation',
    'Một quần thể ngẫu phối có gene quy định màu mắt gồm 2 allele $A, a$ nằm ở vùng không tương đồng trên NST X ở trạng thái cân bằng với $p_A = 0{,}7, q_a = 0{,}3$. Tỉ lệ cá thể có kiểu hình lặn trong toàn bộ quần thể (giới tính 1:1) là:',
    ['19,5%', '9%', '30%', '21%'],
    'A', 'hard')
];

export const g12BiologyModule4Questions: CourseQuestion[] = specs.map((spec) => ({
  id: spec.id,
  subjectId: 'biology',
  topicId: 'bio12-t04',
  questionTypeId: spec.questionTypeId,
  courseId: 'grade12:biology',
  moduleId: 'bio12-m4',
  lessonId: spec.lessonId,
  outcomeIds: [spec.outcomeId],
  subTypeId: spec.subTypeId,
  practiceRole: spec.practiceRole,
  representationType: spec.representationType,
  isMasteryHoldout: spec.isMasteryHoldout,
  ...(spec.misconceptionId ? { misconceptionId: spec.misconceptionId } : {}),
  content: spec.content,
  options: spec.options,
  correctAnswer: spec.correctAnswer,
  acceptedAnswers: [spec.correctAnswer, spec.correctAnswer.toLowerCase()],
  responseType: 'single_choice',
  validatorType: 'choice',
  difficulty: spec.difficulty,
  sourceType: 'manual',
  year: 2026
}));

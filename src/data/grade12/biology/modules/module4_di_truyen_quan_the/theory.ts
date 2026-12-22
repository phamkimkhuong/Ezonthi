import type { TheoryBlock } from '@/data/schema';

export const bio12Module4Theory: TheoryBlock[] = [
  {
    id: 'tb-bio12-m4-01',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m4',
    lessonIds: ['bio12-kntt-l14'],
    outcomeIds: ['out-bio12-m4-01'],
    questionTypeIds: ['bio12-qt14'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Di truyền quần thể & định luật Hardy–Weinberg',
    objectives: ['Nắm vững khái niệm vốn gene, tần số allele, tần số kiểu gene và 5 điều kiện cân bằng Hardy–Weinberg.', 'Tính nhanh cấu trúc quần thể tự phối và ngẫu phối (cả gene trên NST thường).'],
    content: [
      'Quần thể tự phối (hoặc giao phối gần) KHÔNG làm thay đổi tần số allele nhưng làm thay đổi tần số kiểu gene theo hướng: giảm dần tỉ lệ dị hợp tử và tăng dần tỉ lệ đồng hợp tử. Sau $n$ thế hệ tự phối, tỉ lệ dị hợp còn lại là $h / 2^n$.',
      'Trong một quần thể ngẫu phối lớn, không có đột biến, không có chọn lọc tự nhiên, không có di–nhập gene, sau 1 thế hệ ngẫu phối cấu trúc di truyền đạt trạng thái cân bằng Hardy–Weinberg: $p^2 AA + 2pq Aa + q^2 aa = 1$ (trong đó $p + q = 1$).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-bio12-m4-01-1',
        label: 'Tần số allele và cấu trúc Hardy–Weinberg',
        expression: 'p = d + \\frac{h}{2}, \\quad q = r + \\frac{h}{2}; \\quad p^2 AA + 2pq Aa + q^2 aa = 1',
        variables: [{ symbol: 'd, h, r', meaning: 'tần số kiểu gene AA, Aa, aa (tổng = 1)' }, { symbol: 'p, q', meaning: 'tần số allele A và a' }],
        conditions: ['Ngẫu phối, kích thước lớn, không chọn lọc – đột biến – di nhập gene']
      },
      {
        id: 'form-bio12-m4-01-2',
        label: 'Quần thể tự phối sau n thế hệ',
        expression: 'Aa_n = \\frac{h}{2^n}, \\quad AA_n = d + \\frac{h - Aa_n}{2}, \\quad aa_n = r + \\frac{h - Aa_n}{2}',
        variables: [{ symbol: 'n', meaning: 'số thế hệ tự phối liên tiếp' }],
        conditions: ['Không có nhân tố tiến hóa tác động']
      }
    ],
    keyPoints: [
      'Mẹo kiểm tra nhanh cân bằng: $2\\sqrt{d \\cdot r} = h$ (hay $h^2 = 4dr$).',
      'Một quần thể chưa cân bằng chỉ cần ĐÚNG 1 thế hệ ngẫu phối là đạt cân bằng (khi có đủ điều kiện).',
      'Chú ý tỉ lệ dị hợp trong nhóm TRỘI ($A\\text{-}$): $\\frac{2pq}{p^2 + 2pq} = \\frac{2q}{1 + q}$.'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m4-01-a',
        title: 'Tính cấu trúc từ tỉ lệ lặn',
        problem: 'Một quần thể ngẫu phối đang cân bằng có 9% cá thể mắc bệnh lặn $aa$. Tính tần số allele $a$ và tỉ lệ người mang gene dị hợp $Aa$.',
        steps: ['$q^2 = 0{,}09 \\Rightarrow q = \\sqrt{0{,}09} = 0{,}3 \\Rightarrow p = 0{,}7$.', 'Tỉ lệ $Aa = 2pq = 2 \\times 0{,}7 \\times 0{,}3 = 0{,}42 = 42\\%$.'],
        answer: 'q = 0,3; Aa = 42%'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m4-01-a',
        question: 'Tần số allele $A$ trong quần thể có cấu trúc $0{,}3\\,AA : 0{,}4\\,Aa : 0{,}3\\,aa$ là:',
        options: ['0,5', '0,3', '0,7', '0,4'],
        correctAnswer: 'A',
        explanation: '$p_A = 0{,}3 + 0{,}4/2 = 0{,}5$.'
      },
      {
        id: 'cp-bio12-m4-01-b',
        question: 'Quần thể nào sau đây đang ở trạng thái cân bằng Hardy–Weinberg?',
        options: ['0,36 AA : 0,48 Aa : 0,16 aa', '0,5 AA : 0,5 aa', '0,2 AA : 0,6 Aa : 0,2 aa', '0,4 AA : 0,4 Aa : 0,2 aa'],
        correctAnswer: 'A',
        explanation: 'Kiểm tra $2\\sqrt{0{,}36 \\times 0{,}16} = 2 \\times 0{,}6 \\times 0{,}4 = 0{,}48 = h$.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  }
];

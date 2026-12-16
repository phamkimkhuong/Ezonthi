import type { Solution } from '@/types';

export const hauLoc1Ck1Solutions: Solution[] = [
  {
    id: 'solution-phy10-hl1-2025-q01',
    questionId: 'phy10-hl1-2025-q01',
    recognition: 'Nhận biết công thức tính vận tốc chạm đất của vật rơi tự do từ độ cao h.',
    detailedSteps: [
      { order: 1, title: 'Áp dụng hệ thức rơi tự do', explanation: 'Rơi tự do có vận tốc ban đầu $v_0 = 0$ và gia tốc $a = g$, suy ra $v^2 = 2gh$.' },
      { order: 2, title: 'Khai căn lấy độ lớn', explanation: 'Từ đó thu được công thức $v = \\sqrt{2gh}$, chọn đáp án A.' }
    ],
    finalAnswer: 'A',
    commonMistakes: ['Nhầm với công thức thời gian rơi $t = \\sqrt{\\frac{2h}{g}}$.'],
    reviewSuggestions: ['Rơi tự do']
  },
  {
    id: 'solution-phy10-hl1-2025-q02',
    questionId: 'phy10-hl1-2025-q02',
    recognition: 'Tổng hợp hai lực đồng quy có giá vuông góc với nhau.',
    detailedSteps: [
      { order: 1, title: 'Lập biểu thức hợp lực vuông góc', explanation: 'Khi $\\vec{F}_1 \\perp \\vec{F}_2$, độ lớn hợp lực tính theo định lí Pytago: $F = \\sqrt{F_1^2 + F_2^2}$.' },
      { order: 2, title: 'Thay số', explanation: '$F = \\sqrt{30^2 + 40^2} = 50\\text{ N}$. Chọn D.' }
    ],
    finalAnswer: 'D',
    commonMistakes: ['Cộng đại số trực tiếp $30 + 40 = 70\\text{ N}$ như hai lực cùng hướng.'],
    reviewSuggestions: ['Tổng hợp và phân tích lực']
  },
  {
    id: 'solution-phy10-hl1-2025-q03',
    questionId: 'phy10-hl1-2025-q03',
    recognition: 'Câu hỏi định nghĩa chuyển động thẳng đều theo cả phương, chiều và độ lớn vận tốc.',
    detailedSteps: [
      { order: 1, title: 'Nhắc lại định nghĩa', explanation: 'Chuyển động thẳng đều có quỹ đạo là đường thẳng và vector vận tốc không thay đổi theo thời gian.' },
      { order: 2, title: 'Kết luận', explanation: 'Vận tốc không đổi cả về hướng và độ lớn, chọn A.' }
    ],
    finalAnswer: 'A',
    commonMistakes: ['Chỉ xét quãng đường bằng nhau mà quên điều kiện quỹ đạo thẳng và khoảng thời gian bằng nhau bất kì.'],
    reviewSuggestions: ['Tốc độ và vận tốc']
  },
  {
    id: 'solution-phy10-hl1-2025-q04',
    questionId: 'phy10-hl1-2025-q04',
    recognition: 'Xác định công thức vận tốc trung bình từ độ dịch chuyển và thời điểm.',
    detailedSteps: [
      { order: 1, title: 'Tính độ biến thiên độ dịch chuyển và thời gian', explanation: 'Độ biến thiên độ dịch chuyển là $\\Delta d = d_2 - d_1$ trong khoảng thời gian $\\Delta t = t_2 - t_1$.' },
      { order: 2, title: 'Lập tỉ số', explanation: 'Vận tốc trung bình bằng $v_{\\text{tb}} = \\frac{d_2 - d_1}{t_2 - t_1}$, chọn B.' }
    ],
    finalAnswer: 'B',
    commonMistakes: ['Cộng $d_1 + d_2$ ở tử số hoặc cộng $t_1 + t_2$ ở mẫu số.'],
    reviewSuggestions: ['Tốc độ và vận tốc']
  },
  {
    id: 'solution-phy10-hl1-2025-q05',
    questionId: 'phy10-hl1-2025-q05',
    recognition: 'Nhận biết biểu thức vector của gia tốc trong chuyển động thẳng biến đổi đều.',
    detailedSteps: [
      { order: 1, title: 'Kiểm tra tính chất vector', explanation: 'Gia tốc là đại lượng vector nên vế phải phải có hiệu vector vận tốc $\\vec{v} - \\vec{v}_0$.' },
      { order: 2, title: 'Chọn biểu thức chuẩn', explanation: 'Biểu thức đúng là $\\vec{a} = \\frac{\\vec{v} - \\vec{v}_0}{t - t_0}$, chọn B.' }
    ],
    finalAnswer: 'B',
    commonMistakes: ['Chọn phương án thiếu dấu mũi tên trên $v$ và $v_0$ hoặc đảo chiều hiệu ở tử và mẫu không đồng bộ.'],
    reviewSuggestions: ['Gia tốc và biến thiên vận tốc']
  },
  {
    id: 'solution-phy10-hl1-2025-q06',
    questionId: 'phy10-hl1-2025-q06',
    recognition: 'Nhận biết công thức tính tốc độ trung bình từ quãng đường và thời gian.',
    detailedSteps: [
      { order: 1, title: 'Nhắc lại định nghĩa tốc độ trung bình', explanation: 'Tốc độ trung bình bằng thương giữa quãng đường đi được và thời gian chuyển động.' },
      { order: 2, title: 'Chọn đáp án', explanation: 'Công thức phù hợp là $v = \\frac{s}{t}$, chọn A.' }
    ],
    finalAnswer: 'A',
    commonMistakes: ['Nhầm $v = v_0 + \\frac{1}{2}at^2$ (trộn lẫn công thức vận tốc và quãng đường).'],
    reviewSuggestions: ['Tốc độ và vận tốc']
  },
  {
    id: 'solution-phy10-hl1-2025-q07',
    questionId: 'phy10-hl1-2025-q07',
    recognition: 'Tính tốc độ chuyển động thẳng đều khi biết quãng đường và thời gian theo giờ.',
    detailedSteps: [
      { order: 1, title: 'Áp dụng công thức tốc độ', explanation: 'Sử dụng $v = \\frac{s}{t}$ với $s = 160\\text{ km}$ và $t = 4\\text{ h}$.' },
      { order: 2, title: 'Tính và đối chiếu đơn vị', explanation: '$v = \\frac{160}{4} = 40\\text{ km/h}$. Chú ý đơn vị là km/h chứ không phải m/s, chọn B.' }
    ],
    finalAnswer: 'B',
    commonMistakes: ['Nhầm đơn vị km/h sang m/s nên chọn nhầm 40 m/s.'],
    reviewSuggestions: ['Tốc độ và vận tốc']
  },
  {
    id: 'solution-phy10-hl1-2025-q08',
    questionId: 'phy10-hl1-2025-q08',
    recognition: 'Nhận biết hệ thức độc lập với thời gian của chuyển động thẳng biến đổi đều.',
    detailedSteps: [
      { order: 1, title: 'Nhớ hệ thức độc lập thời gian', explanation: 'Khử $t$ từ $v = v_0 + at$ và $d = v_0 t + \\frac{1}{2}at^2$.' },
      { order: 2, title: 'Kết luận', explanation: 'Ta thu được $v^2 - v_0^2 = 2ad$, chọn B.' }
    ],
    finalAnswer: 'B',
    commonMistakes: ['Thiếu hệ số $2$ trước tích $ad$ hoặc đảo nhầm hiệu $v_0^2 - v^2$.'],
    reviewSuggestions: ['Chuyển động thẳng biến đổi đều']
  },
  {
    id: 'solution-phy10-hl1-2025-q09',
    questionId: 'phy10-hl1-2025-q09',
    recognition: 'Đọc giá trị gia tốc từ phương trình vận tốc dạng bậc nhất $v = v_0 + at$.',
    detailedSteps: [
      { order: 1, title: 'So sánh dạng chuẩn', explanation: 'Phương trình tổng quát của vận tốc theo thời gian là $v = v_0 + at$.' },
      { order: 2, title: 'Đồng nhất hệ số', explanation: 'Với $v = 4 + 5t\\text{ (m/s)}$, hệ số của $t$ là $a = 5\\text{ m/s}^2$, chọn C.' }
    ],
    finalAnswer: 'C',
    commonMistakes: ['Đọc nhầm số hạng tự do $v_0 = 4$ thành gia tốc.'],
    reviewSuggestions: ['Chuyển động thẳng biến đổi đều']
  },
  {
    id: 'solution-phy10-hl1-2025-q10',
    questionId: 'phy10-hl1-2025-q10',
    recognition: 'Tính thời gian rơi tự do khi biết độ cao thả rơi và gia tốc trọng trường.',
    detailedSteps: [
      { order: 1, title: 'Chọn công thức rơi tự do', explanation: 'Từ $h = \\frac{1}{2}gt^2$, suy ra $t = \\sqrt{\\frac{2h}{g}}$.' },
      { order: 2, title: 'Thay số', explanation: '$t = \\sqrt{\\frac{2 \\cdot 1280}{10}} = \\sqrt{256} = 16\\text{ s}$, chọn B.' }
    ],
    finalAnswer: 'B',
    commonMistakes: ['Quên nhân $2$ với $h$ trước khi chia $g$.'],
    reviewSuggestions: ['Rơi tự do']
  },
  {
    id: 'solution-phy10-hl1-2025-q11',
    questionId: 'phy10-hl1-2025-q11',
    recognition: 'Xác định công thức tầm xa của vật bị ném ngang từ độ cao h.',
    detailedSteps: [
      { order: 1, title: 'Tìm thời gian chạm đất', explanation: 'Theo phương thẳng đứng vật rơi tự do nên $t = \\sqrt{\\frac{2h}{g}}$.' },
      { order: 2, title: 'Tính tầm bay xa', explanation: 'Theo phương ngang chuyển động thẳng đều nên $L = x_{\\max} = v_0 t = v_0\\sqrt{\\frac{2h}{g}}$, chọn C.' }
    ],
    finalAnswer: 'C',
    commonMistakes: ['Lấy nhầm $v_0$ nhân với công thức vận tốc chạm đất $\\sqrt{2gh}$.'],
    reviewSuggestions: ['Chuyển động ném']
  },
  {
    id: 'solution-phy10-hl1-2025-q12',
    questionId: 'phy10-hl1-2025-q12',
    recognition: 'Tính quãng đường đi được trong một khoảng thời gian cuối của chuyển động nhanh dần đều từ nghỉ.',
    detailedSteps: [
      { order: 1, title: 'Tính quãng đường sau 10 s và sau 8 s', explanation: 'Với $v_0 = 0, a = 2\\text{ m/s}^2$: $s_{10} = \\frac{1}{2} \\cdot 2 \\cdot 10^2 = 100\\text{ m}$; $s_8 = \\frac{1}{2} \\cdot 2 \\cdot 8^2 = 64\\text{ m}$.' },
      { order: 2, title: 'Trừ tìm quãng đường 2 s cuối', explanation: '$\\Delta s = s_{10} - s_8 = 100 - 64 = 36\\text{ m}$, chọn C.' }
    ],
    finalAnswer: 'C',
    commonMistakes: ['Thay trực tiếp $t = 2\\text{ s}$ vào $\\frac{1}{2}at^2$ ra $4\\text{ m}$ (đây chỉ là quãng đường $2\\text{ s}$ đầu).'],
    reviewSuggestions: ['Chuyển động thẳng biến đổi đều']
  },
  {
    id: 'solution-phy10-hl1-2025-q13',
    questionId: 'phy10-hl1-2025-q13',
    recognition: 'Nhận biết nội dung định luật I Newton khi hợp lực tác dụng bằng không.',
    detailedSteps: [
      { order: 1, title: 'Phát biểu định luật I Newton', explanation: 'Khi không có lực tác dụng hoặc hợp lực bằng $0$, vật bảo toàn vận tốc.' },
      { order: 2, title: 'Kết luận trạng thái', explanation: 'Vật đang đứng yên sẽ tiếp tục đứng yên, đang chuyển động sẽ tiếp tục chuyển động thẳng đều, chọn A.' }
    ],
    finalAnswer: 'A',
    commonMistakes: ['Cho rằng hợp lực bằng 0 thì vật bắt buộc đứng yên.'],
    reviewSuggestions: ['Định luật I Newton và quán tính']
  },
  {
    id: 'solution-phy10-hl1-2025-q14',
    questionId: 'phy10-hl1-2025-q14',
    recognition: 'Tính độ lớn độ dịch chuyển tổng hợp của vật ném ngang khi chạm đất.',
    detailedSteps: [
      { order: 1, title: 'Tìm tầm xa và độ cao rơi', explanation: 'Thời gian rơi $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{160}{10}} = 4\\text{ s}$. Tầm xa $x = v_0 t = 30 \\cdot 4 = 120\\text{ m}$; độ dịch chuyển thẳng đứng $y = 80\\text{ m}$.' },
      { order: 2, title: 'Tổng hợp vector độ dịch chuyển', explanation: '$d = \\sqrt{x^2 + y^2} = \\sqrt{120^2 + 80^2} = \\sqrt{20800} \\approx 144{,}22\\text{ m}$, chọn C.' }
    ],
    finalAnswer: 'C',
    commonMistakes: ['Chỉ tính tầm xa $120\\text{ m}$ hoặc lấy thẳng độ cao $80\\text{ m}$ mà quên tổng hợp theo định lí Pytago.'],
    reviewSuggestions: ['Chuyển động ném', 'Quãng đường và độ dịch chuyển']
  },
  {
    id: 'solution-phy10-hl1-2025-q15',
    questionId: 'phy10-hl1-2025-q15',
    recognition: 'Nhận biết biểu thức vector của định luật II Newton.',
    detailedSteps: [
      { order: 1, title: 'Kiểm tra đại lượng vector và vô hướng', explanation: 'Lực $\\vec{F}$ và gia tốc $\\vec{a}$ là vector cùng hướng, khối lượng $m$ là đại lượng vô hướng dương.' },
      { order: 2, title: 'Chọn đáp án', explanation: 'Hệ thức đúng là $\\vec{F} = m\\vec{a}$, chọn B.' }
    ],
    finalAnswer: 'B',
    commonMistakes: ['Đặt nhầm dấu vector lên khối lượng $m$ hoặc đảo vị trí $\\vec{a} = m\\vec{F}$.'],
    reviewSuggestions: ['Định luật II Newton']
  },
  {
    id: 'solution-phy10-hl1-2025-q16',
    questionId: 'phy10-hl1-2025-q16',
    recognition: 'Xác định khoảng giá trị khả dĩ của độ lớn hợp lực từ hai lực đồng quy.',
    detailedSteps: [
      { order: 1, title: 'Tìm cận dưới và cận trên', explanation: 'Bất đẳng thức hợp lực: $|F_1 - F_2| \\le F \\le F_1 + F_2 \\Rightarrow 3\\text{ N} \\le F \\le 21\\text{ N}$.' },
      { order: 2, title: 'So sánh các đáp án', explanation: 'Trong 4 giá trị $108\\text{ N}$, $2{,}5\\text{ N}$, $25\\text{ N}$, $15\\text{ N}$, chỉ có $15\\text{ N}$ thuộc $[3; 21]\\text{ N}$, chọn D.' }
    ],
    finalAnswer: 'D',
    commonMistakes: ['Nhầm tích $9 \\cdot 12 = 108\\text{ N}$ hoặc chọn giá trị nhỏ hơn hiệu $3\\text{ N}$.'],
    reviewSuggestions: ['Tổng hợp và phân tích lực']
  },
  {
    id: 'solution-phy10-hl1-2025-q17',
    questionId: 'phy10-hl1-2025-q17',
    recognition: 'Tính độ lớn hợp lực từ khối lượng và gia tốc theo định luật II Newton.',
    detailedSteps: [
      { order: 1, title: 'Áp dụng định luật II Newton', explanation: 'Độ lớn lực tác dụng $F = ma$.' },
      { order: 2, title: 'Thay số', explanation: '$F = 2 \\cdot 0{,}2 = 0{,}4\\text{ N}$, chọn A.' }
    ],
    finalAnswer: 'A',
    commonMistakes: ['Nhân nhầm thành $4\\text{ N}$ hoặc cộng $2 + 0{,}2 = 2{,}2\\text{ N}$.'],
    reviewSuggestions: ['Định luật II Newton']
  },
  {
    id: 'solution-phy10-hl1-2025-q18',
    questionId: 'phy10-hl1-2025-q18',
    recognition: 'Bài toán tổng hợp định luật II Newton, lực ma sát trượt trên mặt ngang và động học.',
    detailedSteps: [
      { order: 1, title: 'Đổi đơn vị và tính lực ma sát trượt', explanation: 'Đổi $m = 500\\text{ g} = 0{,}5\\text{ kg}$. Trên mặt ngang lực kéo ngang nên $N = mg = 0{,}5 \\cdot 10 = 5\\text{ N}$, suy ra $F_{\\text{ms}} = \\mu N = 0{,}25 \\cdot 5 = 1{,}25\\text{ N}$.' },
      { order: 2, title: 'Tìm gia tốc và quãng đường sau 1 s', explanation: 'Gia tốc $a = \\frac{F - F_{\\text{ms}}}{m} = \\frac{2 - 1{,}25}{0{,}5} = 1{,}5\\text{ m/s}^2$. Quãng đường $s = \\frac{1}{2}at^2 = \\frac{1}{2} \\cdot 1{,}5 \\cdot 1^2 = 0{,}75\\text{ m}$, chọn D.' }
    ],
    finalAnswer: 'D',
    commonMistakes: ['Quên đổi $500\\text{ g}$ sang $0{,}5\\text{ kg}$ hoặc bỏ qua lực ma sát trượt.'],
    reviewSuggestions: ['Lực ma sát và lực cản', 'Định luật II Newton']
  },

  // Phần II. Trắc nghiệm Đúng/Sai
  {
    id: 'solution-phy10-hl1-2025-q19',
    questionId: 'phy10-hl1-2025-q19',
    recognition: 'Kiểm tra đặc điểm bản chất, phương chiều và gia tốc của sự rơi tự do.',
    detailedSteps: [
      { order: 1, title: 'Xét các phát biểu a) và b)', explanation: 'a) Đúng theo định nghĩa: rơi tự do là sự rơi chỉ dưới tác dụng của trọng lực. b) Đúng vì trọng lực hướng thẳng đứng từ trên xuống dưới.' },
      { order: 2, title: 'Xét các phát biểu c) và d)', explanation: 'c) Sai vì tại cùng một nơi trên Trái Đất, mọi vật rơi tự do đều có cùng gia tốc $g$. d) Sai vì gia tốc rơi tự do $g$ thay đổi theo vĩ độ địa lí và độ cao.' }
    ],
    finalAnswer: 'a:Đ|b:Đ|c:S|d:S',
    commonMistakes: ['Nhầm rằng vật nặng rơi tự do với gia tốc lớn hơn vật nhẹ.'],
    reviewSuggestions: ['Rơi tự do']
  },
  {
    id: 'solution-phy10-hl1-2025-q20',
    questionId: 'phy10-hl1-2025-q20',
    recognition: 'Phân biệt quãng đường – độ dịch chuyển và tốc độ trung bình – vận tốc trung bình trên lộ trình vuông góc.',
    detailedSteps: [
      { order: 1, title: 'Tính quãng đường và tốc độ trung bình', explanation: 'Tổng thời gian $t = 6 + 4 = 10\\text{ phút} = 600\\text{ s}$. Quãng đường $s = 400 + 300 = 700\\text{ m}$ (ý a Đúng). Tốc độ trung bình $v_{\\text{tb}} = \\frac{700}{600} \\approx 1{,}17\\text{ m/s} \\ne 2\\text{ m/s}$ (ý b Sai).' },
      { order: 2, title: 'Tính độ dịch chuyển và vận tốc trung bình', explanation: 'Vì $AB \\perp BC$ nên độ lớn độ dịch chuyển $d = AC = \\sqrt{400^2 + 300^2} = 500\\text{ m}$ (ý c Đúng). Độ lớn vận tốc trung bình $v = \\frac{d}{t} = \\frac{500}{600} \\approx 0{,}83\\text{ m/s} \\ne 0{,}5\\text{ m/s}$ (ý d Sai).' }
    ],
    finalAnswer: 'a:Đ|b:S|c:Đ|d:S',
    commonMistakes: ['Quên đổi phút sang giây khi tính tốc độ và vận tốc theo $\\text{m/s}$.'],
    reviewSuggestions: ['Quãng đường và độ dịch chuyển', 'Tốc độ và vận tốc']
  },
  {
    id: 'solution-phy10-hl1-2025-q21',
    questionId: 'phy10-hl1-2025-q21',
    recognition: 'Đọc vận tốc ban đầu, tính gia tốc theo hệ số góc và tính quãng đường bằng diện tích dưới đồ thị v–t.',
    detailedSteps: [
      { order: 1, title: 'Đọc vận tốc ban đầu và tính gia tốc hai đoạn', explanation: 'Tại $t = 0$, đồ thị xuất phát từ $v_0 = 0\\text{ m/s}$ nên ý a Sai. Từ $0$ đến $4\\text{ s}$: $a_1 = \\frac{20 - 0}{4 - 0} = 5\\text{ m/s}^2$ (ý b Đúng). Từ $20\\text{ s}$ đến $28\\text{ s}$: $a_3 = \\frac{-20 - 0}{28 - 20} = -2{,}5\\text{ m/s}^2$ (ý c Đúng).' },
      { order: 2, title: 'Tính quãng đường sau 20 s đầu', explanation: 'Từ $0$ đến $20\\text{ s}$, đồ thị tạo thành hình thang có đáy nhỏ $(12 - 4) = 8\\text{ s}$, đáy lớn $20\\text{ s}$, chiều cao $20\\text{ m/s}$. Quãng đường là $s = \\frac{(8 + 20)\\cdot 20}{2} = 280\\text{ m} \\ne 320\\text{ m}$ (ý d Sai).' }
    ],
    finalAnswer: 'a:S|b:Đ|c:Đ|d:S',
    commonMistakes: ['Đọc nhầm mốc bắt đầu giảm vận tốc tại $t = 16\\text{ s}$ thay vì $t = 12\\text{ s}$ trên đồ thị.'],
    reviewSuggestions: ['Đồ thị vận tốc–thời gian', 'Gia tốc và biến thiên vận tốc']
  },
  {
    id: 'solution-phy10-hl1-2025-q22',
    questionId: 'phy10-hl1-2025-q22',
    recognition: 'Vận dụng định luật I Newton, trọng lượng và ma sát cản trong chuyển động trượt ngang.',
    detailedSteps: [
      { order: 1, title: 'Xét trạng thái quán tính, ma sát và trọng lượng', explanation: 'a) Đúng vì khi bỏ qua mọi ngoại lực tác dụng theo phương ngang, vật bảo toàn vận tốc nên tiếp tục chuyển động thẳng đều. b) Sai vì ma sát trượt cản trở chuyển động, làm ván chậm dần. c) Đúng vì $P = mg = 50 \\cdot 10 = 500\\text{ N}$.' },
      { order: 2, title: 'Tính quãng đường trượt đến khi dừng với hệ số ma sát 0,2', explanation: 'Khi có ma sát: $a = -\\mu g = -0{,}2 \\cdot 10 = -2\\text{ m/s}^2$. Quãng đường đi được đến khi dừng ($v = 0$) là $s = \\frac{0 - v_0^2}{2a} = \\frac{-9}{-4} = 2{,}25\\text{ m} \\ne 3\\text{ m}$ (ý d Sai).' }
    ],
    finalAnswer: 'a:Đ|b:S|c:Đ|d:S',
    commonMistakes: ['Tính nhầm $9 / 4 = 3$ hoặc quên hệ số $2$ ở mẫu thức $2a$.'],
    reviewSuggestions: ['Định luật I Newton và quán tính', 'Lực ma sát và lực cản']
  },

  // Phần III. Trắc nghiệm trả lời ngắn
  {
    id: 'solution-phy10-hl1-2025-q23',
    questionId: 'phy10-hl1-2025-q23',
    recognition: 'Tính tốc độ trung bình khi đi khép kín một vòng chu vi hình chữ nhật.',
    detailedSteps: [
      { order: 1, title: 'Tính tổng quãng đường và đổi thời gian sang giây', explanation: 'Quãng đường đi một vòng thành là chu vi $s = 2(900 + 1200) = 4200\\text{ m}$. Thời gian $t = 12\\text{ phút} = 12 \\cdot 60 = 720\\text{ s}$.' },
      { order: 2, title: 'Tính tốc độ trung bình và làm tròn', explanation: '$v_{\\text{tb}} = \\frac{4200}{720} = \\frac{35}{6} \\approx 5{,}83\\text{ m/s}$.' }
    ],
    finalAnswer: '5,83',
    commonMistakes: ['Nhầm tốc độ trung bình với vận tốc trung bình (về lại điểm đầu A có độ dịch chuyển bằng $0$).'],
    reviewSuggestions: ['Tốc độ và vận tốc']
  },
  {
    id: 'solution-phy10-hl1-2025-q24',
    questionId: 'phy10-hl1-2025-q24',
    recognition: 'Tính gia tốc trung bình/tức thời từ độ biến thiên vận tốc trong chuyển động nhanh dần đều.',
    detailedSteps: [
      { order: 1, title: 'Áp dụng công thức gia tốc', explanation: '$a = \\frac{v - v_0}{\\Delta t}$ với $v_0 = 10\\text{ m/s}$, $v = 15\\text{ m/s}$, $\\Delta t = 10\\text{ s}$.' },
      { order: 2, title: 'Thay số', explanation: '$a = \\frac{15 - 10}{10} = 0{,}5\\text{ m/s}^2$.' }
    ],
    finalAnswer: '0.5',
    commonMistakes: ['Lấy $15 / 10 = 1{,}5$ mà quên trừ $v_0$.'],
    reviewSuggestions: ['Gia tốc và biến thiên vận tốc']
  },
  {
    id: 'solution-phy10-hl1-2025-q25',
    questionId: 'phy10-hl1-2025-q25',
    recognition: 'Kết hợp hệ thức độc lập thời gian và định luật II Newton khi vật đi từ nghỉ trên quãng đường cho bằng cm.',
    detailedSteps: [
      { order: 1, title: 'Đổi đơn vị và tìm gia tốc', explanation: 'Đổi $s = 50\\text{ cm} = 0{,}5\\text{ m}$, $v_0 = 0$. Từ $v^2 - v_0^2 = 2as \\Rightarrow a = \\frac{2^2}{2 \\cdot 0{,}5} = 4\\text{ m/s}^2$.' },
      { order: 2, title: 'Tính hợp lực tác dụng lên vật', explanation: '$F = ma = 50 \\cdot 4 = 200\\text{ N}$.' }
    ],
    finalAnswer: '200',
    commonMistakes: ['Không đổi $50\\text{ cm}$ sang $0{,}5\\text{ m}$ nên ra kết quả lệch 100 lần.'],
    reviewSuggestions: ['Chuyển động thẳng biến đổi đều', 'Định luật II Newton']
  },
  {
    id: 'solution-phy10-hl1-2025-q26',
    questionId: 'phy10-hl1-2025-q26',
    recognition: 'Tính thời gian vật rơi tự do từ độ cao $h = 20\\text{ m}$.',
    detailedSteps: [
      { order: 1, title: 'Chọn công thức thời gian rơi', explanation: 'Từ $h = \\frac{1}{2}gt^2 \\Rightarrow t = \\sqrt{\\frac{2h}{g}}$.' },
      { order: 2, title: 'Thay số', explanation: '$t = \\sqrt{\\frac{2 \\cdot 20}{10}} = \\sqrt{4} = 2\\text{ s}$.' }
    ],
    finalAnswer: '2',
    commonMistakes: ['Chia nhầm $20 / 10 = 2$ mà quên nhân $2$ và lấy căn bậc hai (trường hợp này trùng số liệu nhưng sai công thức).'],
    reviewSuggestions: ['Rơi tự do']
  },
  {
    id: 'solution-phy10-hl1-2025-q27',
    questionId: 'phy10-hl1-2025-q27',
    recognition: 'Giải bài toán chuyển động tương đối (ngược chiều gặp nhau và cùng chiều đuổi kịp) bằng hệ phương trình hai ẩn.',
    detailedSteps: [
      { order: 1, title: 'Lập phương trình hai trường hợp', explanation: 'Đổi $15\\text{ phút} = 0{,}25\\text{ h}$. Khi đi ngược chiều: $(v_1 + v_2)\\cdot 0{,}25 = 20 \\Rightarrow v_1 + v_2 = 80\\text{ km/h}$. Khi đi cùng chiều từ A đến B: $(v_1 - v_2)\\cdot 1 = 20 \\Rightarrow v_1 - v_2 = 20\\text{ km/h}$.' },
      { order: 2, title: 'Giải hệ và tính giá trị biểu thức', explanation: 'Cộng hai phương trình được $2v_1 = 100 \\Rightarrow v_1 = 50\\text{ km/h}$ và $v_2 = 30\\text{ km/h}$. Khi đó $2v_1 + 7v_2 = 2\\cdot 50 + 7\\cdot 30 = 310$.' }
    ],
    finalAnswer: '310',
    commonMistakes: ['Quên đổi $15\\text{ phút}$ sang $0{,}25\\text{ h}$ hoặc giải nhầm $v_1 < v_2$ khi đi cùng chiều.'],
    reviewSuggestions: ['Cộng vận tốc và chuyển động tương đối', 'Tốc độ và vận tốc']
  },
  {
    id: 'solution-phy10-hl1-2025-q28',
    questionId: 'phy10-hl1-2025-q28',
    recognition: 'Phân tích lực kéo xiên góc lên $\\alpha$, tìm phản lực pháp tuyến đúng rồi áp dụng định luật II Newton có ma sát trượt.',
    detailedSteps: [
      { order: 1, title: 'Chiếu phương thẳng đứng để tìm áp lực N', explanation: 'Vì lực kéo chếch lên hợp phương ngang góc $\\alpha = 30^\\circ$ nên $N + F\\sin 30^\\circ = mg \\Rightarrow N = 2\\cdot 10 - 10\\cdot 0{,}5 = 15\\text{ N}$.' },
      { order: 2, title: 'Tính lực ma sát và gia tốc theo phương ngang', explanation: 'Lực ma sát trượt $F_{\\text{ms}} = \\mu N = 0{,}4 \\cdot 15 = 6\\text{ N}$. Theo phương ngang: $a = \\frac{F\\cos 30^\\circ - F_{\\text{ms}}}{m} = \\frac{10\\cdot \\frac{\\sqrt{3}}{2} - 6}{2} \\approx \\frac{8{,}6603 - 6}{2} \\approx 1{,}33\\text{ m/s}^2$.' }
    ],
    finalAnswer: '1,33',
    commonMistakes: ['Cho ngay $N = mg = 20\\text{ N}$ mà bỏ qua thành phần nâng $F\\sin 30^\\circ$ theo phương thẳng đứng.'],
    reviewSuggestions: ['Tổng hợp và phân tích lực', 'Lực ma sát và lực cản', 'Định luật II Newton']
  }
];

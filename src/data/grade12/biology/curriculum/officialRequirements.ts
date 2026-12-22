import type { OfficialRequirement } from '@/data/schema';

const req = (
  id: string,
  moduleId: string,
  lessonId: string,
  title: string,
  normalizedRequirement: string,
  actionVerbs: string[],
  evidenceTypes: OfficialRequirement['evidenceTypes'],
  outcomeId: string
): OfficialRequirement => ({
  id,
  courseId: 'grade12:biology',
  moduleId,
  lessonIds: [lessonId],
  title,
  normalizedRequirement,
  actionVerbs,
  evidenceTypes,
  sourceLocators: [`Chương trình GDPT 2018 Sinh học 12 (KNTT) → ${title}`],
  implementedOutcomeIds: [outcomeId],
  coverageStatus: 'covered',
  reviewStatus: 'source_checked'
});

export const g12BiologyOfficialRequirements: OfficialRequirement[] = [
  req('bio12-off-m1-01', 'bio12-m1', 'bio12-kntt-l1', 'DNA và cơ chế tái bản DNA', 'Mô tả cấu trúc DNA, nguyên tắc bổ sung – bán bảo toàn và giải các bài toán cơ bản về tái bản DNA.', ['mô tả', 'tính toán'], ['recognition', 'calculation'], 'out-bio12-m1-01'),
  req('bio12-off-m1-02', 'bio12-m1', 'bio12-kntt-l2', 'Gene, truyền đạt thông tin di truyền & hệ gene', 'Trình bày cấu trúc gene, cơ chế phiên mã, mã di truyền, dịch mã và khái niệm hệ gene.', ['trình bày', 'phân biệt'], ['recognition', 'representation'], 'out-bio12-m1-02'),
  req('bio12-off-m1-03', 'bio12-m1', 'bio12-kntt-l3', 'Điều hoà biểu hiện gene', 'Giải thích cơ chế điều hoà hoạt động của operon lac ở vi khuẩn E. coli khi có và không có lactose.', ['giải thích', 'vận dụng'], ['explanation', 'application'], 'out-bio12-m1-03'),
  req('bio12-off-m1-04', 'bio12-m1', 'bio12-kntt-l4', 'Đột biến gene', 'Phân loại các dạng đột biến điểm, phân tích cơ chế phát sinh và hậu quả đối với chuỗi polypeptide.', ['phân loại', 'phân tích'], ['recognition', 'calculation'], 'out-bio12-m1-04'),
  req('bio12-off-m1-05', 'bio12-m1', 'bio12-kntt-l5', 'Công nghệ di truyền', 'Trình bày nguyên lí tạo DNA tái tổ hợp, sinh vật biến đổi gene và ứng dụng thực tiễn.', ['trình bày', 'vận dụng'], ['recognition', 'application'], 'out-bio12-m1-05'),

  req('bio12-off-m2-01', 'bio12-m2', 'bio12-kntt-l6', 'Cấu trúc và chức năng của NST', 'Mô tả cấu trúc siêu hiển vi của NST sinh vật nhân thực và chức năng lưu giữ, bảo quản, truyền đạt thông tin di truyền.', ['mô tả', 'giải thích'], ['recognition', 'explanation'], 'out-bio12-m2-01'),
  req('bio12-off-m2-02', 'bio12-m2', 'bio12-kntt-l7', 'Học thuyết di truyền Mendel', 'Vận dụng quy luật phân li và phân li độc lập của Mendel để giải bài toán phép lai và xác suất.', ['vận dụng', 'tính toán'], ['calculation', 'application'], 'out-bio12-m2-02'),
  req('bio12-off-m2-03', 'bio12-m2', 'bio12-kntt-l8', 'Mở rộng học thuyết Mendel', 'Phân biệt trội không hoàn toàn, đồng trội, tính đa hiệu và tương tác giữa sản phẩm của các gene không allele.', ['phân biệt', 'tính toán'], ['recognition', 'calculation'], 'out-bio12-m2-03'),
  req('bio12-off-m2-04', 'bio12-m2', 'bio12-kntt-l9', 'Di truyền giới tính và liên kết với giới tính', 'Phân tích cơ chế xác định giới tính XX/XY, ZZ/ZW và đặc điểm di truyền gene trên NST X, Y.', ['phân tích', 'tính toán'], ['explanation', 'calculation'], 'out-bio12-m2-04'),
  req('bio12-off-m2-05', 'bio12-m2', 'bio12-kntt-l10', 'Liên kết gene và hoán vị gene', 'Tính tần số hoán vị gene, tỉ lệ giao tử và kết quả phép lai có liên kết/hoán vị gene.', ['tính toán', 'vận dụng'], ['calculation', 'representation'], 'out-bio12-m2-05'),
  req('bio12-off-m2-06', 'bio12-m2', 'bio12-kntt-l11', 'Đột biến NST & di truyền y học người', 'Phân loại đột biến cấu trúc/số lượng NST (thể lệch bội, đa bội) và phân tích sơ đồ phả hệ đơn giản.', ['phân tích', 'giải thích'], ['recognition', 'data'], 'out-bio12-m2-06'),

  req('bio12-off-m3-01', 'bio12-m3', 'bio12-kntt-l12', 'Di truyền gene ngoài nhân', 'Phân tích đặc điểm di truyền theo dòng mẹ của gene ti thể, lục lạp và ứng dụng.', ['phân tích', 'nhận diện'], ['recognition', 'explanation'], 'out-bio12-m3-01'),
  req('bio12-off-m3-02', 'bio12-m3', 'bio12-kntt-l13', 'Tương tác kiểu gene – môi trường & chọn giống', 'Giải thích khái niệm thường biến, mức phản ứng và thành tựu chọn giống vật nuôi, cây trồng.', ['giải thích', 'vận dụng'], ['explanation', 'application'], 'out-bio12-m3-02'),

  req('bio12-off-m4-01', 'bio12-m4', 'bio12-kntt-l14', 'Di truyền quần thể & định luật Hardy–Weinberg', 'Tính tần số allele, tần số kiểu gene ở quần thể tự phối và quần thể ngẫu phối cân bằng Hardy–Weinberg.', ['tính toán', 'vận dụng'], ['calculation', 'data'], 'out-bio12-m4-01'),

  req('bio12-off-m5-01', 'bio12-m5', 'bio12-kntt-l15', 'Các bằng chứng tiến hoá', 'Phân biệt bằng chứng giải phẫu so sánh (tương đồng, tương tự), phôi sinh học, địa lí sinh vật học và sinh học phân tử.', ['phân biệt', 'nhận diện'], ['recognition', 'explanation'], 'out-bio12-m5-01'),
  req('bio12-off-m5-02', 'bio12-m5', 'bio12-kntt-l16', 'Quan niệm tiến hoá của Darwin', 'Trình bày cơ chế chọn lọc tự nhiên, biến dị cá thể và hình thành đặc điểm thích nghi theo Darwin.', ['trình bày', 'giải thích'], ['recognition', 'explanation'], 'out-bio12-m5-02'),
  req('bio12-off-m5-03', 'bio12-m5', 'bio12-kntt-l17', 'Học thuyết tiến hoá tổng hợp hiện đại & tiến hoá lớn', 'Phân tích vai trò các nhân tố tiến hóa, cơ chế cách li hình thành loài mới và cây phát sinh chủng loại.', ['phân tích', 'vận dụng'], ['explanation', 'application'], 'out-bio12-m5-03'),

  req('bio12-off-m6-01', 'bio12-m6', 'bio12-kntt-l18', 'Môi trường và các nhân tố sinh thái', 'Phân biệt nhân tố vô sinh/hữu sinh, giải thích giới hạn sinh thái, ổ sinh thái và nhịp sinh học.', ['phân biệt', 'giải thích'], ['recognition', 'explanation'], 'out-bio12-m6-01'),
  req('bio12-off-m6-02', 'bio12-m6', 'bio12-kntt-l19', 'Sinh thái học quần thể', 'Phân tích các đặc trưng cơ bản của quần thể, kiểu phân bố, đường cong tăng trưởng và biến động số lượng cá thể.', ['phân tích', 'tính toán'], ['data', 'calculation'], 'out-bio12-m6-02'),

  req('bio12-off-m7-01', 'bio12-m7', 'bio12-kntt-l20', 'Quần xã sinh vật', 'Phân tích đặc trưng thành phần loài, loài ưu thế/đặc trưng và các mối quan hệ hỗ trợ – đối kháng giữa các loài.', ['phân tích', 'phân biệt'], ['recognition', 'explanation'], 'out-bio12-m7-01'),
  req('bio12-off-m7-02', 'bio12-m7', 'bio12-kntt-l21', 'Hệ sinh thái & chuyển hoá năng lượng', 'Xây dựng chuỗi/lưới thức ăn, phân tích tháp sinh thái và tính hiệu suất sinh thái giữa các bậc dinh dưỡng.', ['tính toán', 'vận dụng'], ['calculation', 'representation'], 'out-bio12-m7-02'),
  req('bio12-off-m7-03', 'bio12-m7', 'bio12-kntt-l22', 'Diễn thế sinh thái, sinh quyển & chu trình sinh – địa – hoá', 'Phân biệt diễn thế nguyên sinh/thứ sinh, các khu sinh học chính và chu trình carbon, nitrogen, nước.', ['phân biệt', 'giải thích'], ['recognition', 'explanation'], 'out-bio12-m7-03'),

  req('bio12-off-m8-01', 'bio12-m8', 'bio12-kntt-l23', 'Sinh thái học phục hồi và bảo tồn đa dạng sinh vật', 'Trình bày nguyên nhân suy giảm đa dạng sinh học, bảo tồn nội vi/ngoại vi và giải pháp phục hồi hệ sinh thái.', ['trình bày', 'vận dụng'], ['recognition', 'application'], 'out-bio12-m8-01'),
  req('bio12-off-m8-02', 'bio12-m8', 'bio12-kntt-l24', 'Phát triển bền vững', 'Phân tích tác động của hoạt động con người, nông nghiệp bền vững, hạn chế rác thải và thích ứng biến đổi khí hậu.', ['phân tích', 'đề xuất'], ['explanation', 'application'], 'out-bio12-m8-02')
];

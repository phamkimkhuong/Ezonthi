import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [177, 'B', 'Vị trí gene ngoài nhân.', 'Ti thể và lục lạp là hai bào quan bán tự trị có DNA mạch vòng kép riêng.', 'Chọn B.', 'Nhầm với ribosome.', 'Gene ngoài nhân = mtDNA (ti thể) + cpDNA (lục lạp).'],
  [178, 'D', 'Cơ chế di truyền dòng mẹ.', 'Tinh trùng/hạt phấn gần như chỉ truyền nhân, trứng/noãn truyền cả nhân lẫn tế bào chất.', 'Chọn D.', 'Nghĩ tinh trùng không có DNA.', 'Tế bào chất (và bào quan) gần như 100% đến từ trứng mẹ.'],
  [179, 'C', 'Di truyền theo cành mẹ lá đốm.', 'Cành mẹ lá đốm có cả lục lạp xanh và trắng nên noãn có thể mang toàn xanh, toàn trắng hoặc cả hai.', 'Chọn C.', 'Chọn 100% trắng theo cây bố.', 'Xét kiểu hình CÀNH MẸ làm hoa cái.'],
  [180, 'A', 'Bẫy bệnh ti thể truyền cho CẢ hai giới.', 'Cả trứng tạo con trai lẫn con gái đều nhận tế bào chất chứa ti thể từ mẹ.', 'Chọn A.', 'Nhầm di truyền dòng mẹ chỉ truyền cho con gái.', 'Bệnh ti thể truyền cho CẢ trai lẫn gái, nhưng sau này chỉ con gái mới truyền tiếp cho cháu!'],
  [181, 'D', 'Đặc điểm DNA bào quan.', 'DNA ti thể/lục lạp mang cấu trúc vòng giống vi khuẩn (bằng chứng thuyết nội cộng sinh).', 'Chọn D.', 'Nhầm với DNA nhân thực.', 'DNA bào quan: vòng kép, không histone.'],
  [182, 'A', 'Phân chia ngẫu nhiên bào quan.', 'Không có thoi phân bào kéo đều từng ti thể/lục lạp như NST nhân nên có thể tạo hiện tượng khảm.', 'Chọn A.', 'Nghĩ bào quan luôn chia chính xác 50/50 như NST.', 'Phân li ngẫu nhiên bào quan → tạo lá đốm / mức độ bệnh khác nhau.'],
  [183, 'B', 'Cắt đứt dòng truyền qua người bố.', 'Con trai nhận bệnh từ bà nội nhưng KHÔNG truyền ti thể cho đời cháu nội qua tinh trùng.', 'Chọn B.', 'Nhầm cho rằng 100% cháu nội bị bệnh.', 'Truy vết dòng mẹ: mẹ → con gái → cháu ngoại (không qua con trai!).'],
  [184, 'A', 'Ứng dụng thực tiễn gene ngoài nhân.', 'Dòng mẹ bất thụ đực không tự thụ phấn nên dễ nhận phấn từ dòng bố mong muốn để tạo ưu thế lai quy mô lớn.', 'Chọn A.', 'Không nhớ vai trò bất thụ đực tế bào chất.', 'CMS → giảm công khử đực khi sản xuất hạt lai F1.'],
  [185, 'A', 'Phân biệt bằng lai thuận–nghịch.', 'Mendel cho lai thuận = lai nghịch; ngoài nhân luôn cho đời con giống mẹ.', 'Chọn A.', 'Chọn nhầm tỉ lệ 3:1.', 'Mỗi lần lai thuận–nghịch thấy 100% theo mẹ ⇒ ngoài nhân.'],
  [186, 'C', 'Lý do dùng mtDNA trong pháp y.', 'Không có tái tổ hợp đực–cái và mỗi tế bào có hàng trăm đến hàng nghìn bản sao giúp phân tích cả mẫu cũ.', 'Chọn C.', 'Nhầm mtDNA có ở ít bản sao.', 'mtDNA: dòng mẹ + nhiều bản sao + ít tái tổ hợp.'],
  [187, 'D', 'So sánh ngoài nhân vs liên kết X.', 'Bệnh trên X có liên quan đến giới tính qua NST X từ cả bố và mẹ; bệnh ti thể chỉ truyền qua trứng mẹ.', 'Chọn D.', 'Nhầm bố có truyền mtDNA cho con gái.', 'Kiểm tra nhánh bố→con gái để tách biệt X và ti thể.'],
  [188, 'B', 'Phân biệt hiệu ứng dòng mẹ/môi trường với gene ngoài nhân.', 'Nếu tính trạng không truyền qua nhiều thế hệ kế tiếp thì có thể do tác động môi trường thai kì chứ không phải mtDNA.', 'Chọn B.', 'Mặc định hễ giống mẹ 1 đời là kết luận ngoài nhân.', 'Cần theo dõi qua ≥2 thế hệ hoặc phân tích DNA ti thể.'],
  [189, 'C', 'Ứng dụng y học tránh bệnh ti thể.', 'Chuyển nhân trứng của mẹ sang trứng hiến đã lấy nhân (có ti thể lành) giúp con tránh bệnh ti thể.', 'Chọn C.', 'Tưởng em bé có 3 bộ NST nhân.', 'Tránh bệnh mtDNA: giữ NHÂN bố mẹ, thay TẾ BÀO CHẤT (ti thể) lành.'],
  [190, 'B', 'Cơ chế tái bản mtDNA.', 'Số lượng ti thể/lục lạp tăng giảm tùy nhu cầu năng lượng của tế bào nên DNA của chúng tái bản độc lập với chu kì tế bào.', 'Chọn B.', 'Tưởng DNA ti thể phải đợi pha S mới nhân đôi.', 'mtDNA nhân đôi linh hoạt, không phụ thuộc chặt vào pha S.'],
  [191, 'C', 'Màu sắc theo đúng cành mẹ.', 'Hạt phấn (bố) gần như không góp lục lạp; hoa cái nằm trên cành TRẮNG nên đời con toàn trắng.', 'Chọn C.', 'Nhầm chọn cành xanh trội hơn trắng.', 'Không có khái niệm trội/lặn giữa cành bố và cành mẹ ở gene lục lạp.'],
  [192, 'D', 'Bằng chứng tiến hóa của bào quan.', 'DNA vòng, ribosome 70S và sinh sản kiểu trực phân giống vi khuẩn nhân sơ củng cố thuyết nội cộng sinh.', 'Chọn D.', 'Chọn nhầm đặc điểm nhân thực.', 'mtDNA/cpDNA = di vật tiến hóa của vi khuẩn cộng sinh.'],
  [193, 'A', 'Nhận diện thường biến.', 'Kiểu gene không đổi, chỉ thay đổi kiểu hình theo độ pH của môi trường đất.', 'Chọn A.', 'Nhầm với đột biến gene.', 'Cùng kiểu gene + khác môi trường → thường biến.'],
  [194, 'B', 'Định nghĩa mức phản ứng.', 'Mức phản ứng cho biết biên độ biểu hiện kiểu hình của 1 kiểu gene trước môi trường.', 'Chọn B.', 'Nghĩ mức phản ứng do môi trường di truyền lại.', 'Kiểu gene quy định mức phản ứng; môi trường chọn kiểu hình cụ thể.'],
  [195, 'D', 'Mức phản ứng rộng vs hẹp.', 'Năng suất lúa/sữa thay đổi rất mạnh theo chăm sóc (rộng); hàm lượng bơ sữa/màu mắt ít đổi (hẹp).', 'Chọn D.', 'Đảo ngược rộng và hẹp.', 'Số lượng ↔ rộng; chất lượng ↔ hẹp.'],
  [196, 'A', 'Bẫy thường biến di truyền.', 'Thường biến không di truyền và không vượt qua giới hạn sinh học của kiểu gene.', 'Chọn A.', 'Tưởng chăm sóc thay thế hoàn toàn vai trò giống.', 'Giống (nội lực) + Môi trường (điều kiện) = Năng suất thực tế.'],
  [197, 'C', 'Thiết kế thí nghiệm đo mức phản ứng.', 'Nhân giống vô tính giữ nguyên CÙNG 1 kiểu gene; chỉ thay đổi biến môi trường để đo biên độ kiểu hình.', 'Chọn C.', 'Trồng nhiều giống khác nhau (sai kiểm soát biến).', 'Thí nghiệm chuẩn: 1 kiểu gene + nhiều môi trường.'],
  [198, 'D', 'Vai trò thích nghi của thường biến.', 'Mức phản ứng rộng về màu lông theo nhiệt độ/ánh sáng giúp tăng khả năng sống sót.', 'Chọn D.', 'Cho rằng đổi màu lông theo mùa là đột biến.', 'Biến đổi đồng loạt theo mùa trên cùng cơ thể ⇒ thường biến.'],
  [199, 'D', 'Bằng chứng thực nghiệm trên song sinh cùng trứng.', 'Cùng kiểu gene nhưng khác môi trường dẫn đến khác kiểu hình ⇒ bằng chứng rõ về ảnh hưởng môi trường.', 'Chọn D.', 'Nghĩ song sinh cùng trứng luôn cao và nặng giống hệt nhau suốt đời.', 'Kiểu gene giống + Môi trường khác → đo được tác động môi trường.'],
  [200, 'C', 'Ý nghĩa tương tác gene–môi trường trong y học.', 'Ăn kiêng không đổi DNA nhưng giúp kiểu hình phát triển bình thường (tránh tổn thương não).', 'Chọn C.', 'Tưởng ăn kiêng chữa đổi cả kiểu gene.', 'Tác động môi trường đổi KH nhưng giữ nguyên KG.'],
  [201, 'B', 'Khái niệm ưu thế lai.', 'Con lai $F_1$ giữa các dòng thuần khác nhau thường đạt ưu thế lai cao nhất.', 'Chọn B.', 'Nhầm với thoái hóa giống.', 'Dị hợp cao ở F1 → ưu thế lai.'],
  [202, 'C', 'Lý do không dùng $F_1$ làm giống.', 'Tự thụ/giao phối ở $F_1$ làm tăng đồng hợp, giảm dị hợp nên năng suất $F_2$ tụt giảm và không đồng đều.', 'Chọn C.', 'Chọn nhầm do $F_1$ không tạo hạt.', 'Ưu thế lai chỉ cao nhất ở F1; muốn giữ giống phải nhân giống vô tính (cây ăn quả) hoặc mua hạt F1 mới.'],
  [203, 'B', 'Ưu điểm nuôi cấy mô.', 'Nuôi cấy mô dựa trên nguyên phân nên giữ nguyên kiểu gene quý đồng loạt và nhanh.', 'Chọn B.', 'Nhầm nuôi cấy mô với lai hữu tính.', 'Vô tính = giữ nguyên KG + đồng loạt + nhanh.'],
  [204, 'D', 'Hệ quả giao phối gần / tự thụ lâu đời.', 'Các gene lặn có hại chuyển từ trạng thái dị hợp (ẩn) sang đồng hợp (biểu hiện) gây giảm sức sống.', 'Chọn D.', 'Nhầm giao phối gần giúp tạo ưu thế lai.', 'Mục đích chọn giống khi tự thụ nhiều đời chỉ là tạo DÒNG THUẦN trước khi lai khác dòng.'],
  [205, 'C', 'Tác dụng của colchicine.', 'Colchicine ức chế trùng hợp vi ống thoi phân bào khiến NST nhân đôi nhưng không phân li → tạo thể đa bội.', 'Chọn C.', 'Nhầm colchicine với tia UV gây đột biến điểm.', 'Colchicine ↔ đa bội hóa.'],
  [206, 'B', 'Ưu điểm lai tế bào xôma.', 'Loại bỏ thành tế bào rồi dung hợp hai tế bào trần khác loài vượt qua rào cản cách li sinh sản hữu tính.', 'Chọn B.', 'Quên bước loại thành tế bào.', 'Lai xôma → tạo giống lai khác loài (ví dụ cây khoai–cà).'],
  [207, 'A', 'Bản chất nhân bản vô tính động vật.', 'Cá thể con nhận bộ NST nhân từ tế bào sinh dưỡng của con cho nhân nên giống hệt về mặt di truyền nhân (như cừu Dolly).', 'Chọn A.', 'Nhầm con nhân bản giống con cho trứng (tế bào chất).', 'Cừu Dolly giống con cho NHÂN (trừ mtDNA từ trứng nhận).'],
  [208, 'A', 'Chiến lược duy trì ưu thế lai.', 'Duy trì dòng thuần gốc (A, B) và lặp lại phép lai A × B giúp vụ nào cũng có đàn thương phẩm $F_1$ chất lượng đồng nhất.', 'Chọn A.', 'Cho rằng dùng con lai F1 tự lai mãi vẫn tốt.', 'Thực tiễn chăn nuôi: giữ dòng thuần riêng → lai tạo F1 thương phẩm.']
];

export const g12BiologyModule3Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `bio12-s${suffix}`,
      courseId: 'grade12:biology',
      moduleId: 'bio12-m3',
      questionId: `bio12-q${suffix}`,
      recognition,
      detailedSteps: [
        { order: 1, title: 'Phân tích & giải thích', explanation: calculation },
        { order: 2, title: 'Kết luận', explanation: conclusion }
      ],
      finalAnswer: answer,
      commonMistakes: [mistake],
      reviewSuggestions: [review]
    };
  }
);

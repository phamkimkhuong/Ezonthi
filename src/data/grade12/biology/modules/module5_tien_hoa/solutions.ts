import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [225, 'A', 'Nhận diện bằng chứng trực tiếp.', 'Hóa thạch lưu giữ trực tiếp dấu vết sinh vật cổ trong các tầng đá trầm tích.', 'Chọn A.', 'Nhầm với bằng chứng sinh học phân tử.', 'Trực tiếp = Hóa thạch; còn lại đều là gián tiếp.'],
  [226, 'C', 'Cơ quan tương đồng.', 'Cùng nguồn gốc từ chi trước động vật có xương sống nhưng thích nghi chức năng khác nhau.', 'Chọn C.', 'Nhầm với tương tự.', 'Cùng nguồn gốc = Tương đồng (tiến hóa phân li).'],
  [227, 'D', 'Cơ quan tương tự.', 'Khác nguồn gốc, cùng thích nghi với môi trường bay → tiến hóa đồng quy tạo cơ quan tương tự.', 'Chọn D.', 'Tưởng cùng chức năng bay là tương đồng.', 'Khác nguồn gốc + giống chức năng = Tương tự (đồng quy).'],
  [228, 'A', 'Bẫy gai xương rồng vs tua cuốn đậu.', 'Cả gai xương rồng lẫn tua cuốn đậu đều có nguồn gốc từ lá (thích nghi hạn chế thoát hơi nước hoặc leo bám) ⇒ tương đồng!', 'Chọn A.', 'Chỉ nhìn hình dáng ngoài tưởng khác nguồn.', 'Gai xương rồng vs gai hoa hồng = tương tự; gai xương rồng vs tua cuốn đậu = tương đồng.'],
  [229, 'C', 'Nhận diện cơ quan thoái hóa.', 'Cơ quan thoái hóa phát triển ở tổ tiên nhưng nay tiêu giảm ở hậu duệ.', 'Chọn C.', 'Nhầm với cơ quan tương tự.', 'Cơ quan thoái hóa cũng là một dạng bằng chứng giải phẫu so sánh chứng minh nguồn gốc chung.'],
  [230, 'B', 'Hệ quả tiến hóa đồng quy.', 'Sống trong môi trường chọn lọc giống nhau (ví dụ dưới nước: cá mập – cá voi – cá heo) tạo cơ quan tương tự.', 'Chọn B.', 'Nhầm tiến hóa đồng quy tạo cơ quan tương đồng.', 'Đồng quy → tương tự; Phân li → tương đồng.'],
  [231, 'D', 'Giới hạn định tuổi carbon-14.', 'Sau ~8–10 chu kì bán rã (~50.000 năm), lượng $^{14}\\text{C}$ còn quá ít để đo chính xác.', 'Chọn D.', 'Tưởng C-14 đo được hàng trăm triệu năm.', 'Cổ hơn hàng triệu năm dùng đồng vị uranium-chì hoặc kali-argon.'],
  [232, 'B', 'Cơ chế tồn tại cơ quan thoái hóa.', 'Nếu chi phí năng lượng thấp và không giảm khả năng sống sót, CLTN ít tạo áp lực xóa sạch ngay lập tức.', 'Chọn B.', 'Cho rằng cơ quan thoái hóa biến mất ngay sau 1 đời.', 'CLTN chỉ tác động mạnh khi tính trạng ảnh hưởng tới khả năng sống sót/sinh sản.'],
  [233, 'D', 'Độ tin cậy bằng chứng phân tử.', 'Trình tự DNA/protein phản ánh trực tiếp lịch sử tích lũy đột biến qua các thế hệ.', 'Chọn D.', 'Chọn nhầm hình thái ngoài (dễ bị đồng quy đánh lừa).', 'So sánh DNA/protein luôn chính xác hơn so sánh hình thái đơn thuần.'],
  [234, 'C', 'Ý nghĩa bằng chứng tế bào & phân tử.', 'Tính thống nhất cao ở cấp độ tế bào và phân tử củng cố giả thuyết nguồn gốc chung.', 'Chọn C.', 'Nhầm lẫn ý nghĩa bằng chứng.', 'Thống nhất cấu tạo → chung nguồn gốc.'],
  [235, 'A', 'Nhận diện bằng chứng phôi sinh học.', 'Các loài có xương sống đều trải qua các giai đoạn phôi sớm giống nhau chứng tỏ tổ tiên chung.', 'Chọn A.', 'Nhầm với địa lí sinh vật học.', 'Từ khóa: phôi sớm giống nhau → phôi sinh học.'],
  [236, 'D', 'Giải thích phân bố địa lí thú có túi.', 'Sự tách mảng lục địa tạo cách li địa lí lâu dài dẫn tới tiến hóa phân li độc lập.', 'Chọn D.', 'Tưởng khí hậu Úc tự tạo ra thú có túi từ đầu.', 'Địa lí sinh vật học gắn chặt với kiến tạo mảng và cách li địa lí.'],
  [237, 'B', 'Đọc bảng sai khác phân tử.', 'Ít sai khác nucleotide nhất (2 nu) chứng tỏ A và B tách ra từ tổ tiên chung muộn nhất.', 'Chọn B.', 'Chọn số sai khác lớn nhất.', 'Quy tắc: Ít khác biệt DNA nhất ⇒ Họ hàng gần nhất.'],
  [238, 'A', 'Bằng chứng địa lí sinh vật học đảo.', 'Loài trên đảo đại dương thường mang dấu ấn tổ tiên từ lục địa gần nhất thay vì từ vùng cùng khí hậu xa xôi.', 'Chọn A.', 'Nghĩ vùng khí hậu giống nhau luôn có loài cùng họ.', 'Quần đảo đại dương là phòng thí nghiệm kinh điển của địa lí sinh vật học.'],
  [239, 'B', 'Lý do chọn phân tử bảo tồn.', 'Các phân tử cốt lõi (cytochrome c, rRNA 16S/18S) giúp so sánh xuyên suốt các ngành/giới lớn mà vẫn đọc được sai khác tích lũy.', 'Chọn B.', 'Nghĩ gene biến đổi càng nhanh càng dễ so sánh các loài xa nhau.', 'Loài rất xa → dùng gene bảo tồn chậm; loài rất gần → dùng vùng biến đổi nhanh.'],
  [240, 'C', 'Kết hợp bằng chứng phân tử và hình thái.', 'DNA chứng minh khác xa nguồn gốc → đặc điểm giống nhau do chịu chung áp lực khô hạn (đồng quy → tương tự).', 'Chọn C.', 'Tin hình thái bỏ qua DNA.', 'Khi hình thái giống nhưng DNA xa ⇒ tiến hóa đồng quy.'],
  [241, 'A', 'Nguyên liệu tiến hóa theo Darwin.', 'Darwin gọi các khác biệt di truyền xuất hiện riêng lẻ giữa các cá thể cùng loài là biến dị cá thể.', 'Chọn A.', 'Nhầm với thuật ngữ đột biến gene hiện đại.', 'Darwin = biến dị cá thể (phát sinh ngẫu nhiên).'],
  [242, 'D', 'Đối tượng CLTN theo Darwin.', 'Darwin xét sự sống sót và sinh sản khác nhau giữa các CÁ THỂ trong cùng quần thể.', 'Chọn D.', 'Nhầm với học thuyết hiện đại (đơn vị tiến hóa cơ sở là quần thể).', 'Darwin: đối tượng = cá thể; Hiện đại: đơn vị tiến hóa cơ sở = quần thể.'],
  [243, 'A', 'Ví dụ kinh điển CLTN theo Darwin.', 'Cá thể mang biến dị cánh tối có sẵn được ưu tiên sống sót trong môi trường thân cây tối màu.', 'Chọn A.', 'Chọn nhầm muội than trực tiếp biến đổi bướm trắng thành đen.', 'Môi trường chỉ CHỌN LỌC, không tự "dạy" cơ thể sinh biến dị có lợi.'],
  [244, 'B', 'Bẫy tư duy mục đích luận kiểu Lamarck.', 'Kháng sinh giết chết dòng nhạy cảm và tạo điều kiện cho dòng đột biến kháng có sẵn nhân lên.', 'Chọn B.', 'Tin rằng sinh vật gặp khó khăn thì tự tạo gene thích nghi.', 'Biến dị có TRƯỚC → Áp lực môi trường chọn lọc SAU!'],
  [245, 'A', 'Con đường hình thành loài của Darwin.', 'Từ một loài tổ tiên, CLTN theo nhiều hướng khác nhau ở các môi trường khác nhau dần phân hóa thành nhiều loài mới.', 'Chọn A.', 'Nhầm với đa bội hóa hiện đại.', 'Sơ đồ nhánh cây Darwin = phân li tính trạng.'],
  [246, 'D', 'So sánh CLTN và CLNT.', 'Cả hai đều có chung động lực tích lũy biến dị có lợi; chỉ khác tác nhân chọn lọc (môi trường vs con người).', 'Chọn D.', 'Cho rằng CLTN phục vụ lợi ích con người.', 'CLNT vì con người; CLTN vì khả năng sống sót & sinh sản của sinh vật.'],
  [247, 'C', 'Khái niệm đấu tranh sinh tồn mở rộng.', 'Darwin dùng nghĩa rộng bao gồm cả cạnh tranh nguồn sống, chống chịu khí hậu khắc nghiệt và tránh kẻ thù.', 'Chọn C.', 'Hiểu hẹp thành chỉ đánh nhau trực tiếp.', 'Đấu tranh sinh tồn = cạnh tranh sống sót & sinh sản.'],
  [248, 'B', 'Ứng dụng thực tiễn giải thích kháng thuốc.', 'Áp lực chọn lọc liên tục ưu tiên cá thể đề kháng có sẵn → tần lệ cá thể kháng tăng vọt.', 'Chọn B.', 'Nhầm với tập tính học hỏi.', 'Thực tiễn nông nghiệp: luân phiên thuốc khác cơ chế để giảm áp lực chọn lọc.'],
  [249, 'C', 'Quan niệm Lamarck.', 'Lamarck cho rằng ngoại cảnh biến đổi trực tiếp và tập tính sử dụng cơ quan có thể di truyền.', 'Chọn C.', 'Lẫn Lamarck với Darwin.', 'Lamarck: rướn cổ (chủ động). Darwin: cổ dài có sẵn (CLTN).'],
  [250, 'D', 'Thành tựu chính của Darwin.', 'Tác phẩm "Nguồn gốc các loài" (1859) đặt nền móng cho thuyết tiến hóa bằng CLTN.', 'Chọn D.', 'Gán phát minh của Mendel/Watson–Crick cho Darwin.', 'Darwin (1859): Chọn lọc tự nhiên & nguồn gốc chung.'],
  [251, 'B', 'Hạn chế của Darwin.', 'Do khoa học thế kỉ XIX chưa biết về gene, đột biến và di truyền học Mendel.', 'Chọn B.', 'Nhầm hạn chế của Lamarck sang Darwin.', 'Học thuyết tổng hợp hiện đại bổ sung chính điểm yếu này.'],
  [252, 'A', 'Phân biệt Darwin vs Hiện đại.', 'Thuyết hiện đại kế thừa cốt lõi CLTN của Darwin và bổ sung di truyền học Mendel, di truyền quần thể và sinh học phân tử.', 'Chọn A.', 'Nghĩ thuyết hiện đại phủ định Darwin.', 'Darwin = nền móng CLTN; Hiện đại = Darwin + Di truyền học.'],
  [253, 'B', 'Điểm sai cốt lõi của Lamarck.', 'Tập tính hoặc biến đổi thường biến không làm đổi DNA tế bào sinh dục nên không di truyền.', 'Chọn B.', 'Chọn nhầm điều đúng chung về tiến hóa.', 'Cơ thể rèn luyện không viết lại mã DNA giao tử.'],
  [254, 'C', 'Minh họa chọn lọc nhân tạo.', 'Cùng một loài tổ tiên, chọn theo các mục tiêu khác nhau tạo phân li tính trạng mạnh mẽ.', 'Chọn C.', 'Tưởng bắp cải và súp lơ là kết quả tiến hóa ngẫu nhiên hoàn toàn ngoài tự nhiên.', 'CLNT là mô hình thực nghiệm giúp Darwin chứng minh sức mạnh của chọn lọc.'],
  [255, 'C', 'Tính tương đối của đặc điểm thích nghi.', 'Đặc điểm có lợi ở môi trường này (VD: lông trắng trên tuyết) lại trở thành bất lợi khi tuyết tan.', 'Chọn C.', 'Mặc định đặc điểm thích nghi luôn hoàn hảo vĩnh viễn.', 'Từ khóa tiến hóa: đặc điểm thích nghi luôn mang tính TƯƠNG ĐỐI.'],
  [256, 'D', 'Tránh hiểu sai "tiến hóa = thang thẳng lên người".', 'Tiến hóa là sự phân nhánh thích nghi theo từng môi trường cụ thể, không phải cuộc chạy đua một chiều.', 'Chọn D.', 'Tưởng tiến hóa luôn loại bỏ hết sinh vật đơn bào.', 'Mọi loài đang tồn tại đều đã thích nghi tốt với môi trường của mình.'],
  [257, 'D', 'Đơn vị tiến hóa cơ sở.', 'Quần thể là đơn vị nhỏ nhất có vốn gene biến đổi theo thời gian dưới tác động của các nhân tố tiến hóa.', 'Chọn D.', 'Nhầm với cá thể của Darwin.', 'Tiến hóa nhỏ diễn ra trên đơn vị QUẦN THỂ.'],
  [258, 'B', 'Nhân tố định hướng duy nhất.', 'Chỉ CLTN giữ lại kiểu hình thích nghi và đào thải kiểu hình kém thích nghi theo hướng xác định.', 'Chọn B.', 'Chọn nhầm đột biến.', '4 nhân tố kia đều vô hướng (hoặc chỉ đổi KG).'],
  [259, 'D', 'Đặc trưng giao phối không ngẫu nhiên.', 'Tự thụ phấn / giao phối gần / giao phối có chọn lọc giữ nguyên $p, q$ nhưng giảm $h$.', 'Chọn D.', 'Nhầm với phiêu bạt di truyền.', 'Từ khóa: giữ nguyên tần số allele + giảm dị hợp.'],
  [260, 'B', 'Bẫy yếu tố ngẫu nhiên có thể xóa bỏ allele có lợi.', 'Phiêu bạt di truyền tác động đặc biệt mạnh ở quần thể nhỏ và hoàn toàn ngẫu nhiên nên có thể làm mất cả allele có lợi.', 'Chọn B.', 'Nghĩ allele có lợi không bao giờ bị mất.', 'Thiên tai ngẫu nhiên ở quần thể nhỏ → phiêu bạt di truyền.'],
  [261, 'C', 'Nguyên liệu sơ cấp vs thứ cấp.', 'Đột biến tạo ra các allele mới (sơ cấp); giao phối tổ hợp lại tạo biến dị tổ hợp (thứ cấp).', 'Chọn C.', 'Nhầm với giao phối.', 'Sơ cấp = đột biến; Thứ cấp = biến dị tổ hợp.'],
  [262, 'A', 'Khái niệm hiệu ứng sáng lập.', 'Một số ít cá thể sáng lập mang mẫu vốn gene ngẫu nhiên khác xa quần thể gốc (một dạng phiêu bạt di truyền).', 'Chọn A.', 'Nhầm với dòng gene ổn định.', 'Phân biệt: cổ chai (thiên tai thu hẹp tại chỗ) vs sáng lập (di cư lập quần thể mới).'],
  [263, 'A', 'Giải thích nghịch lí tần số thấp nhưng nguồn lớn.', 'Tổng số allele đột biến trong quần thể $= \\mu \\times (\\text{số gene}) \\times 2N$, kết hợp giao phối tạo biến dị tổ hợp khổng lồ.', 'Chọn A.', 'Tưởng tần số đột biến trên mỗi gene thực ra rất cao.', 'Nhân với số gene × kích thước quần thể × số thế hệ.'],
  [264, 'D', 'Tốc độ đào thải allele trội vs lặn.', 'Allele trội có hại biểu hiện ngay ở cả kiểu gene đồng hợp lẫn dị hợp nên bị loại bỏ rất nhanh; allele lặn ẩn trong $Aa$.', 'Chọn D.', 'Tưởng allele lặn dễ bị xóa sạch hơn.', 'Chú ý: khó loại sạch 100% allele lặn nhờ cá thể dị hợp $Aa$ che chở.'],
  [265, 'B', 'Tiêu chuẩn cách li sinh sản.', 'Loài sinh học gồm các quần thể có khả năng giao phối sinh con hữu thụ và cách li sinh sản với nhóm khác.', 'Chọn B.', 'Nhầm cách li địa lí với cách li sinh sản.', 'Cách li địa lí chỉ là điều kiện ngoại cảnh; cách li SINH SẢN mới chốt loài mới.'],
  [266, 'C', 'Phân loại cách li sau hợp tử.', 'Hợp tử đã hình thành và phát triển thành con la nhưng không tạo được giao tử hữu thụ ⇒ cách li sau hợp tử.', 'Chọn C.', 'Nhầm với cách li trước hợp tử.', 'Đã thụ tinh tạo hợp tử/con lai → sau hợp tử.'],
  [267, 'C', 'Nhận diện cách li trước hợp tử.', 'Thời điểm sinh sản lệch nhau ngăn cản giao phối tự nhiên.', 'Chọn C.', 'Nhầm với cách li địa lí.', 'Cặp từ khóa: cùng ao + khác mùa → cách li thời gian.'],
  [268, 'B', 'Bẫy vai trò cách li địa lí.', 'Hình thành loài mới còn cần sự tích lũy đột biến, CLTN, phiêu bạt di truyền dẫn đến cách li sinh sản.', 'Chọn B.', 'Đánh đồng cách li địa lí với hình thành loài.', 'Thực vật còn có hình thành loài CÙNG KHU rất nhanh bằng đa bội hóa.'],
  [269, 'C', 'Cơ chế song nhị bội hóa.', 'Lai hai loài khác nhau ($n_1 + n_2$ bất thụ) rồi đa bội hóa ($2n_1 + 2n_2$ hữu thụ) tạo loài mới tức thì cách li với cả 2 bố mẹ.', 'Chọn C.', 'Nhầm với cách li địa lí chậm.', 'Nhớ công thức nhanh nhất ở thực vật: Lai xa + đa bội hóa.'],
  [270, 'D', 'Cách đọc cây phát sinh chủng loại.', 'Mỗi nút phân nhánh là tổ tiên chung trước khi tách thành các dòng tiến hóa riêng.', 'Chọn D.', 'Đọc ngược nhánh tưởng loài bên phải tiến hóa cao hơn bên trái.', 'Vị trí rẽ nhánh gần nhau ⇒ họ hàng gần.'],
  [271, 'A', 'Phân biệt tiến hóa nhỏ vs tiến hóa lớn.', 'Tiến hóa nhỏ diễn ra trong phạm vi loài (tần số allele/hình thành loài mới); tiến hóa lớn hình thành bậc phân loại trên loài (chi, họ, bộ, lớp, ngành).', 'Chọn A.', 'Nhầm biến đổi tần số allele với tiến hóa lớn.', 'Nhỏ: trong loài/tạo loài mới; Lớn: trên loài (chi, họ, lớp, ngành).'],
  [272, 'A', 'Tính bộ NST thể song nhị bội.', 'Giao tử A ($7$) + giao tử B ($8$) = con lai bất thụ ($15$). Đa bội hóa gấp đôi → $2n_C = 2(7 + 8) = 30$.', 'Chọn A.', 'Lấy $15$ quên nhân 2 hoặc nhân 4.', 'Công thức song nhị bội: $2n_A + 2n_B = 14 + 16 = 30$.']
];

export const g12BiologyModule5Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `bio12-s${suffix}`,
      courseId: 'grade12:biology',
      moduleId: 'bio12-m5',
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

import type { CurriculumSource } from '@/data/schema';

export const g12ChemistryCurriculumSources: CurriculumSource[] = [
  {
    id: 'chem12-source-official-program',
    title: 'Chương trình giáo dục phổ thông môn Hóa học (Ban hành kèm theo Thông tư 32/2018/TT-BGDĐT)',
    authority: 'Bộ Giáo dục và Đào tạo',
    documentNumber: '32/2018/TT-BGDĐT',
    issuedAt: '2018-12-26',
    url: 'https://moet.gov.vn/',
    role: 'official_program',
    lastVerifiedAt: '2026-12-19'
  },
  {
    id: 'chem12-source-textbook-selection',
    title: 'Thông tư 27/2023/TT-BGDĐT về lựa chọn sách giáo khoa trong cơ sở giáo dục phổ thông',
    authority: 'Bộ Giáo dục và Đào tạo',
    documentNumber: '27/2023/TT-BGDĐT',
    issuedAt: '2023-12-28',
    url: 'https://vanban.chinhphu.vn/?classid=1&docid=209472&pageid=27160&typegroupid=6',
    role: 'legal_basis',
    lastVerifiedAt: '2026-12-19'
  },
  {
    id: 'chem12-source-kntt-textbook',
    title: 'Sách giáo khoa Hóa học 12 (Kết nối tri thức với cuộc sống)',
    authority: 'Nhà xuất bản Giáo dục Việt Nam',
    url: 'https://hanhtrangso.nxbgd.vn/',
    role: 'textbook',
    lastVerifiedAt: '2026-12-19'
  },
  {
    id: 'chem12-source-assessment-format',
    title: 'Cấu trúc định dạng đề thi tốt nghiệp THPT từ năm 2025 môn Hóa học',
    authority: 'Cục Quản lý chất lượng - Bộ Giáo dục và Đào tạo',
    issuedAt: '2023-12-29',
    url: 'https://vqa.moet.gov.vn/vi/news/thong-bao/cau-truc-dinh-dang-de-thi-tot-nghiep-thpt-tu-nam-2025-74.html',
    role: 'assessment_guidance',
    lastVerifiedAt: '2026-12-19'
  }
];

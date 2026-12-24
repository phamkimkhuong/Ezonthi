import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

/**
 * Nguồn dữ liệu mục lục chương/chuyên đề thật cho 18 trang công khai `/lop-[khoi]/[mon]/`
 * và `/on-thi-vao-10/[mon]/`. Dùng chung giữa React UI (SubjectDetailLandingView)
 * và prerender HTML tĩnh (generateSeoPages.mjs) để tránh kéo allDataRegistry vào bundle đầu.
 */
const COURSE_SOURCES = [
  { route: '/on-thi-vao-10/toan/', grade: 'grade9', subject: 'math', modPath: '/src/data/mathData.ts', topicExport: 'mathTopics' },
  { route: '/on-thi-vao-10/tieng-anh/', grade: 'grade9', subject: 'english', modPath: '/src/data/englishData.ts', topicExport: 'englishTopics' },
  { route: '/lop-10/toan/', grade: 'grade10', subject: 'math', modPath: '/src/data/grade10/math/topics.ts', topicExport: 'g10MathTopics' },
  { route: '/lop-10/tieng-anh/', grade: 'grade10', subject: 'english', modPath: '/src/data/grade10/english/topics.ts', topicExport: 'g10EnglishTopics' },
  { route: '/lop-10/vat-ly/', grade: 'grade10', subject: 'physics', modPath: '/src/data/grade10/physics/topics.ts', topicExport: 'g10PhysicsTopics' },
  { route: '/lop-10/hoa-hoc/', grade: 'grade10', subject: 'chemistry', modPath: '/src/data/grade10/chemistry/topics.ts', topicExport: 'g10ChemistryTopics' },
  { route: '/lop-10/sinh-hoc/', grade: 'grade10', subject: 'biology', modPath: '/src/data/grade10/biology/topics.ts', topicExport: 'g10BiologyTopics' },
  { route: '/lop-10/lich-su/', grade: 'grade10', subject: 'history', modPath: '/src/data/grade10/history/topics.ts', topicExport: 'g10HistoryTopics' },
  // Toán 11: đọc từ g11MathCourse.modules để lấy đủ 9/9 chương (topics.ts hiện thiếu module 3–9).
  { route: '/lop-11/toan/', grade: 'grade11', subject: 'math', modPath: '/src/data/grade11/math/course.ts', courseExport: 'g11MathCourse' },
  { route: '/lop-11/vat-ly/', grade: 'grade11', subject: 'physics', modPath: '/src/data/grade11/physics/topics.ts', topicExport: 'g11PhysicsTopics' },
  { route: '/lop-11/hoa-hoc/', grade: 'grade11', subject: 'chemistry', modPath: '/src/data/grade11/chemistry/topics.ts', topicExport: 'g11ChemistryTopics' },
  { route: '/lop-11/tieng-anh/', grade: 'grade11', subject: 'english', modPath: '/src/data/grade11/english/topics.ts', topicExport: 'g11EnglishTopics' },
  { route: '/lop-11/sinh-hoc/', grade: 'grade11', subject: 'biology', modPath: '/src/data/grade11/biology/topics.ts', topicExport: 'g11BiologyTopics' },
  { route: '/lop-12/toan/', grade: 'grade12', subject: 'math', modPath: '/src/data/grade12/math/topics.ts', topicExport: 'g12MathTopics' },
  { route: '/lop-12/vat-ly/', grade: 'grade12', subject: 'physics', modPath: '/src/data/grade12/physics/topics.ts', topicExport: 'g12PhysicsTopics' },
  { route: '/lop-12/hoa-hoc/', grade: 'grade12', subject: 'chemistry', modPath: '/src/data/grade12/chemistry/topics.ts', topicExport: 'g12ChemistryTopics' },
  { route: '/lop-12/tieng-anh/', grade: 'grade12', subject: 'english', modPath: '/src/data/grade12/english/topics.ts', topicExport: 'g12EnglishTopics' },
  { route: '/lop-12/sinh-hoc/', grade: 'grade12', subject: 'biology', modPath: '/src/data/grade12/biology/topics.ts', topicExport: 'g12BiologyTopics' },
];

export async function buildCurriculumSummary() {
  const vite = await createServer({
    appType: 'custom',
    logLevel: 'error',
    server: { middlewareMode: true },
  });

  try {
    const registry = await vite.ssrLoadModule('/src/data/allDataRegistry.ts');
    const publishedQtIds = new Set(registry.allQuestionTypesList.map(qt => qt.id));
    const qtByTopic = new Map();
    for (const qt of registry.allQuestionTypesList) {
      if (!qt.topicId) continue;
      if (!qtByTopic.has(qt.topicId)) qtByTopic.set(qt.topicId, []);
      qtByTopic.get(qt.topicId).push({
        id: qt.id,
        name: qt.name,
        hasPage: true,
      });
    }

    const summary = {};
    for (const entry of COURSE_SOURCES) {
      const mod = await vite.ssrLoadModule(entry.modPath);
      let rawTopics = [];
      const localQtByTopic = new Map();

      if (entry.courseExport) {
        const course = mod[entry.courseExport];
        const mods = course?.modules || [];
        for (const m of mods) {
          for (const t of m.topics || []) rawTopics.push(t);
          for (const qt of m.questionTypes || []) {
            if (!qt.topicId) continue;
            if (!localQtByTopic.has(qt.topicId)) localQtByTopic.set(qt.topicId, []);
            localQtByTopic.get(qt.topicId).push({
              id: qt.id,
              name: qt.name,
              hasPage: publishedQtIds.has(qt.id),
            });
          }
        }
      } else {
        rawTopics = mod[entry.topicExport] || [];
      }

      const uniqueTopics = [];
      const seen = new Set();
      for (const topic of rawTopics) {
        if (!topic?.id || seen.has(topic.id)) continue;
        seen.add(topic.id);
        uniqueTopics.push(topic);
      }

      uniqueTopics.sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));

      summary[entry.route] = uniqueTopics.map(topic => {
        const qts = entry.courseExport
          ? (localQtByTopic.get(topic.id) || [])
          : (qtByTopic.get(topic.id) || []);
        return {
          id: topic.id,
          name: topic.name || topic.title || topic.id,
          tier: topic.tier || undefined,
          questionTypeCount: qts.length,
          questionTypes: qts.map(qt => (qt.hasPage ? { id: qt.id, name: qt.name } : { name: qt.name })),
        };
      });
    }

    return summary;
  } finally {
    await vite.close();
  }
}

const outPath = path.join(process.cwd(), 'src', 'seo', 'generatedCurriculumSummary.json');
const isCli = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));

if (isCli) {
  const summary = await buildCurriculumSummary();
  const nextJson = JSON.stringify(summary, null, 2) + '\n';
  const prevJson = fs.existsSync(outPath) ? fs.readFileSync(outPath, 'utf8') : '';
  if (nextJson !== prevJson) {
    fs.writeFileSync(outPath, nextJson, 'utf8');
  }
  const courseCount = Object.keys(summary).length;
  const topicCount = Object.values(summary).reduce((s, list) => s + list.length, 0);
  const qtCount = Object.values(summary).reduce((s, list) => s + list.reduce((a, t) => a + t.questionTypeCount, 0), 0);
  const bytes = Buffer.byteLength(JSON.stringify(summary), 'utf8');
  console.log(`✅ generatedCurriculumSummary.json: ${courseCount} môn, ${topicCount} chương/chủ đề, ${qtCount} dạng bài (${(bytes / 1024).toFixed(1)} KB minified).`);
}

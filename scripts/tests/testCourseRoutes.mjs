import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createServer as createViteServer } from 'vite';

const vite = await createViteServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent'
});

try {
  const {
    AVAILABLE_SUBJECTS_BY_GRADE,
    buildCoursePath,
    changeCourseContext,
    isCourseContext,
    parseCoursePath
  } = await vite.ssrLoadModule('/src/utils/courseRoutes.ts');

  assert.equal(isCourseContext('grade10', 'english'), true);
  assert.equal(isCourseContext('grade9', 'biology'), false);
  assert.equal(isCourseContext('grade12', 'math'), true);
  assert.equal(isCourseContext('grade12', 'physics'), true);
  assert.equal(isCourseContext('grade12', 'chemistry'), true);
  assert.equal(isCourseContext('grade12', 'english'), true);
  assert.equal(isCourseContext('grade12', 'biology'), true);

  for (const [grade, subjects] of Object.entries(AVAILABLE_SUBJECTS_BY_GRADE)) {
    for (const subject of subjects) {
      const path = buildCoursePath(grade, subject, 'practice', 'type/with spaces');
      assert.deepEqual(parseCoursePath(path), {
        grade,
        subject,
        section: 'practice',
        detailId: 'type/with spaces'
      });
    }
  }

  for (const subject of ['math', 'physics', 'chemistry', 'biology']) {
    const deepLink = buildCoursePath('grade10', subject, 'advanced');
    assert.equal(parseCoursePath(deepLink)?.subject, subject);
    assert.equal(parseCoursePath(deepLink)?.section, 'advanced');
  }

  assert.equal(
    changeCourseContext('/app/grade10/math/advanced', 'grade10', 'english'),
    '/app/grade10/english/roadmap'
  );
  for (const subject of ['physics', 'chemistry', 'biology', 'history', 'english', 'math']) {
    assert.equal(
      parseCoursePath(buildCoursePath('grade10', subject, 'interactive'))?.section,
      'interactive'
    );
  }
  assert.equal(
    changeCourseContext('/app/grade10/physics/interactive', 'grade10', 'chemistry'),
    '/app/grade10/chemistry/interactive'
  );
  assert.equal(
    changeCourseContext('/app/grade10/physics/interactive', 'grade10', 'biology'),
    '/app/grade10/biology/interactive'
  );
  assert.equal(
    changeCourseContext('/app/grade10/history/interactive', 'grade10', 'english'),
    '/app/grade10/english/interactive'
  );
  assert.equal(
    changeCourseContext('/app/grade10/english/interactive', 'grade10', 'math'),
    '/app/grade10/math/interactive'
  );
  assert.equal(
    changeCourseContext('/app/grade10/physics/interactive', 'grade11', 'physics'),
    '/app/grade11/physics/roadmap'
  );
  assert.equal(
    changeCourseContext('/app/grade10/math/interactive', 'grade9', 'math'),
    '/app/grade9/math/roadmap'
  );
  assert.equal(
    changeCourseContext('/app/grade10/math/practice/math10-qt1', 'grade10', 'english'),
    '/app/grade10/english/practice'
  );
  assert.equal(
    changeCourseContext('/app/grade10/math/question-types/math10-qt1', 'grade10', 'english'),
    '/app/grade10/english/roadmap'
  );
  assert.equal(
    changeCourseContext('/app/grade10/english/practice/eng10-qt1', 'grade11', 'english'),
    '/app/grade11/english/practice/eng10-qt1'
  );
  assert.equal(parseCoursePath('/app/grade10/not-a-subject/dashboard'), null);

  const firebaseConfig = JSON.parse(fs.readFileSync('firebase.json', 'utf8'));
  assert.ok(
    firebaseConfig.hosting?.rewrites?.some(
      rewrite => rewrite.source === '/app/**' && rewrite.destination === '/index.html'
    ),
    'Firebase Hosting phải rewrite deep link /app/** về SPA entry'
  );

  console.log('Course route tests passed: all released contexts, deep links, context changes and 4 advanced pages.');
} finally {
  await vite.close();
}

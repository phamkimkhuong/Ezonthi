import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'path'

const MIME_BY_EXT: Record<string, string> = {
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
}

/**
 * Phục vụ gói đề thi JSON/SVG cục bộ trong chế độ `npm run dev`
 * khi các tệp vừa xuất chưa kịp upload lên Cloudflare R2.
 */
function localR2ExamsDevPlugin(): Plugin {
  const distExamsRoot = path.resolve(import.meta.dirname, './dist-exams-r2/exams')
  const sourceExamsRoot = path.resolve(import.meta.dirname, './content-sources/exams')

  return {
    name: 'local-r2-exams-dev',
    configureServer(server) {
      server.middlewares.use('/__local-r2/exams', (req, res, next) => {
        const rawUrl = (req.url || '/').split('?')[0]
        let decodedRel = ''
        try {
          decodedRel = decodeURIComponent(rawUrl).replace(/^\/+/, '')
        } catch {
          next()
          return
        }

        if (!decodedRel || decodedRel.includes('..')) {
          next()
          return
        }

        const candidateRoots = [distExamsRoot, sourceExamsRoot]
        for (const rootDir of candidateRoots) {
          const fileAbs = path.resolve(rootDir, decodedRel)
          if (
            (fileAbs === rootDir || fileAbs.startsWith(`${rootDir}${path.sep}`))
            && fs.existsSync(fileAbs)
            && fs.statSync(fileAbs).isFile()
          ) {
            const ext = path.extname(fileAbs).toLowerCase()
            res.setHeader('Content-Type', MIME_BY_EXT[ext] || 'application/octet-stream')
            res.setHeader('Cache-Control', 'no-store')
            fs.createReadStream(fileAbs).pipe(res)
            return
          }
        }

        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    localR2ExamsDevPlugin(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    modulePreload: {
      // Không nhúng bản đồ hàng trăm dependency của các màn hình học tập vào
      // bundle landing. Trình duyệt chỉ tải dependency khi route lazy được mở.
      resolveDependencies: (_filename, deps, context) => context.hostType === 'html' ? deps : [],
    },
    rolldownOptions: {
      output: {
        codeSplitting: {
          // Không kéo đệ quy các thư viện dùng chung (như clsx, @firebase/util) vào chunk lớn
          includeDependenciesRecursively: false,
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](?:react|react-dom|scheduler|react-router|react-router-dom)[\\/]/,
              priority: 40,
            },
            {
              name: 'recharts-vendor',
              test: /node_modules[\\/](?:recharts|d3-[^\\/]+|internmap|victory-vendor|react-is|es-toolkit|eventemitter3|reselect|decimal\.js-light|@reduxjs[\\/]toolkit|redux|redux-thunk|react-redux|immer|tiny-invariant|use-sync-external-store)[\\/]/,
              priority: 35,
            },
            {
              name: 'firebase-firestore',
              test: /node_modules[\\/](?:@firebase[\\/]firestore|firebase[\\/]firestore)[\\/]/,
              priority: 32,
            },
            {
              name: 're2js-vendor',
              test: /node_modules[\\/]re2js[\\/]/,
              priority: 31,
            },
            {
              name: 'firebase-core',
              test: /node_modules[\\/](?:@firebase|firebase|web-vitals)[\\/]/,
              priority: 30,
            },
            {
              name: 'ui-vendor',
              test: /node_modules[\\/](?:lucide-react|clsx|tailwind-merge|class-variance-authority|zustand|canvas-confetti)[\\/]/,
              priority: 25,
            },
            {
              debugName: 'course-shared-helpers',
              name: (id) => {
                const normalized = id.replace(/\\/g, '/');
                const helperMatch = normalized.match(
                  /\/src\/data\/(grade\d+)\/([a-z]+)\/(assessments\/theory\/helpers|curriculum)\b/
                );
                if (helperMatch) {
                  const suffix = helperMatch[3] === 'curriculum' ? 'curriculum' : 'theory-helpers';
                  return `data-${helperMatch[1]}-${helperMatch[2]}-${suffix}`;
                }
                return null;
              },
              minSize: 0,
              priority: 22,
            },
            {
              debugName: 'course-data-chunks',
              name: (id) => {
                const normalized = id.replace(/\\/g, '/');
                const moduleMatch = normalized.match(
                  /\/src\/data\/(grade\d+)\/([a-z]+)\/modules\/(module\d+_[^/]+)\//
                );
                if (moduleMatch) {
                  return `data-${moduleMatch[1]}-${moduleMatch[2]}-${moduleMatch[3]}`;
                }
                const sliceMatch = normalized.match(
                  /\/src\/data\/(grade\d+)\/([a-z]+)\/(solutionsPart\d+|assessments|questions|solutions|questionTypes|topics|learningPath|practice)/
                );
                if (sliceMatch) {
                  return `data-${sliceMatch[1]}-${sliceMatch[2]}-${sliceMatch[3]}`;
                }
                return null;
              },
              minSize: 20_000,
              maxSize: 400_000,
              priority: 20,
            },
          ],
        },
      },
    },
  },
  optimizeDeps: {
    include: ['recharts', 'react-is', 'lucide-react', 'react-router-dom', 'firebase/app', 'firebase/auth', 'firebase/firestore'],
  },
})

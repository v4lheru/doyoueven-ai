import { defineConfig, build, type Plugin } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'node:path';
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile, mkdtemp, rm } from 'node:fs/promises';
import { componentTagger } from 'lovable-tagger';

const resolve = { alias: { '@': path.resolve(__dirname, './src') } };

// Render the routes inside the Vite build so the host doesn't need a server runtime.
function staticPages(): Plugin {
  const pageModules: Record<string, string[]> = {};
  return {
    name: 'studio-static-pages',
    apply: 'build',
    enforce: 'post',
    // Start loading the current route alongside React on direct visits.
    // Only include static dependencies, so optional interactive features stay lazy.
    generateBundle(_, bundle) {
      for (const entry of Object.values(bundle)) {
        if (entry.type !== 'chunk' || !entry.facadeModuleId?.includes('/src/pages/')) continue;
        const scripts = new Set<string>();
        const visit = (name: string) => {
          const chunk = bundle[name];
          if (scripts.has(name) || !chunk || chunk.type !== 'chunk' || chunk.isEntry) return;
          scripts.add(name);
          chunk.imports.forEach(visit);
        };
        visit(entry.fileName);
        pageModules[path.basename(entry.facadeModuleId, '.tsx')] = [...scripts];
      }
    },
    async closeBundle() {
      const dir = await mkdtemp(path.resolve(__dirname, 'node_modules/.dye-render-'));
      try {
        await build({
          configFile: false,
          resolve,
          plugins: [react()],
          logLevel: 'error',
          build: {
            ssr: 'src/static.tsx',
            outDir: dir,
            copyPublicDir: false,
            minify: false,
            rollupOptions: {
              output: { format: 'cjs', entryFileNames: 'render.cjs', inlineDynamicImports: true },
            },
          },
        });
        const renderer = createRequire(import.meta.url)(path.join(dir, 'render.cjs'));
        const files: Record<string, string> = await renderer.generate(
          await readFile('dist/index.html', 'utf8'),
          pageModules,
        );
        for (const [file, text] of Object.entries(files)) {
          const dest = path.join('dist', file);
          await mkdir(path.dirname(dest), { recursive: true });
          await writeFile(dest, text);
        }
      } finally {
        await rm(dir, { recursive: true, force: true });
      }
    },
  };
}
export default defineConfig(({ mode }) => ({
  server: { host: '::', port: 8080 },
  plugins: [react(), mode === 'development' && componentTagger(), staticPages()],
  resolve,
}));

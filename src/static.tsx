import { PassThrough } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import App from './App';
import { origin, pages, missing, markdownPath } from './data/site';
import { guide, markdown } from './markdown';

async function render(path: string) {
  const context = {} as { helmet: HelmetServerState };
  const body = await new Promise<string>((resolve, reject) => {
    const stream = new PassThrough();
    let result = '';
    stream.setEncoding('utf8');
    stream.on('data', (chunk) => {
      result += chunk;
    });
    // React 18 can pad a stream chunk with NUL bytes before a multibyte character.
    stream.once('end', () => resolve(result.split('\u0000').join('')));
    stream.once('error', reject);
    const { pipe } = renderToPipeableStream(
      <HelmetProvider context={context}>
        <StaticRouter location={path}>
          <App />
        </StaticRouter>
      </HelmetProvider>,
      {
        onAllReady() {
          pipe(stream);
        },
        onError: reject,
      },
    );
  });
  const { title, meta, link, script } = context.helmet;
  const head = [title, meta, link, script].map((t) => t.toString()).join('\n');
  if (!head.includes('<title') || !body.includes('<h1')) throw new Error('Missing title or h1 at ' + path);
  return { body, head };
}

export async function generate(template: string, pageModules: Record<string, string[]>) {
  const files: Record<string, string> = {};
  const all: string[] = [];
  for (const page of [...pages, missing]) {
    const { path } = page;
    const { body, head } = await render(path);
    const photo =
      path === '/'
        ? '<link rel="preload" as="image" href="/forms/knot.webp" imagesrcset="/forms/knot-small.webp 680w, /forms/knot.webp 960w" imagesizes="(max-width: 540px) 88vw, 580px" fetchpriority="high">'
        : '';
    const preload = (pageModules[page.component] || [])
      .map((file) => '<link rel="modulepreload" crossorigin href="/' + file + '">')
      .join('');
    const html = template
      .replace('<!--studio-meta-->', () => head + photo + preload)
      .replace('<div id="root"></div>', () => '<div id="root" data-path="' + path + '">' + body + '</div>');
    if (!html.includes('data-path') || !html.includes('<title'))
      throw new Error('Missing HTML template placeholder');
    files[path === '/' ? 'index.html' : path.slice(1) + '.html'] = html;
    if (page === missing) continue;
    if (path !== '/') files[path.slice(1) + '/index.html'] = html;
    const summary = markdown(page);
    files[markdownPath(page).slice(1)] = summary;
    all.push(summary);
  }
  // Serve the retired conference link without loading the app, even for visitors without JavaScript.
  const talk = '/speaking#winter-analytics';
  const redirect = `<!doctype html><html lang="en"><head>
<meta charset="utf-8">
<meta http-equiv="refresh" content="0;url=${talk}">
<link rel="canonical" href="${origin}/speaking">
<title>AI for Data Analysts | Winter Analytics Summit</title>
</head><body><a href="${talk}">Go to the Winter Analytics talk on the speaking page</a></body></html>`;
  files['winteranalytics2026.html'] = redirect;
  files['winteranalytics2026/index.html'] = redirect;
  files['llms.txt'] = guide + '\n';
  files['llms-full.txt'] = all.join('\n---\n\n');
  files['sitemap.xml'] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map((p) => '  <url><loc>' + origin + p.path + '</loc></url>'),
    '</urlset>',
  ].join('\n');
  return files;
}

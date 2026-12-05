import { mkdir, cp, readFile, writeFile, rm } from 'node:fs/promises';
const origin = process.env.SITE_URL || 'https://viagraoffice.com';
if (origin && (!/^https:\/\//.test(origin) || new URL(origin).pathname !== '/')) throw new Error('SITE_URL에는 경로 없는 HTTPS 운영 도메인을 입력하세요.');
await rm('dist', {recursive:true, force:true});
await mkdir('dist', {recursive:true});
await cp('assets','dist/assets',{recursive:true});
let html = await readFile('index.html','utf8');
let robots = (await readFile('robots.txt','utf8')).replace(/^Sitemap:.*\n?/gmi, '');
html = html.replace(/<link rel="canonical"[^>]*>\n?/g, '').replace(/<meta property="og:url"[^>]*>\n?/g, '');
if (origin) {
 const base = new URL(origin).origin;
 html = html.replace('</head>', `<link rel="canonical" href="${base}/">\n<meta property="og:url" content="${base}/">\n</head>`);
 robots += `\nSitemap: ${base}/sitemap.xml\n`;
 await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base}/</loc><lastmod>2026-12-05</lastmod></url></urlset>\n`);
} else console.log('운영 도메인이 없어 canonical과 sitemap은 생성하지 않았습니다. 배포 전 SITE_URL을 지정하세요.');
await writeFile('dist/index.html',html);
await writeFile('dist/robots.txt',robots);
console.log('정적 페이지 빌드 완료: dist/');

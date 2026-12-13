import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const source = readFileSync('index.html', 'utf8');
const portrait = source.match(/src="data:image\/jpeg;base64,([A-Za-z0-9+/=]+)"/)?.[1];
if (!portrait) throw new Error('Missing embedded portfolio portrait');
const origin = process.env.URL && new URL(process.env.URL).origin;
const social = origin ? [
  '<link rel="canonical" href="' + origin + '/">',
  '<meta property="og:url" content="' + origin + '/">',
  '<meta property="og:image" content="' + origin + '/social-preview.jpg">',
  '<meta property="og:image:type" content="image/jpeg">',
  '<meta property="og:image:width" content="326">',
  '<meta property="og:image:height" content="435">',
  '<meta property="og:image:alt" content="Portrait of Most. Mahfuza Ara">',
  '<meta name="twitter:image" content="' + origin + '/social-preview.jpg">'
].join('\n') : '';
mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', source.replace('<!-- SOCIAL_URLS -->', social));
writeFileSync('dist/social-preview.jpg', Buffer.from(portrait, 'base64'));

// Both languages use static HTML. Refresh news markers, search metadata and sitemap.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const siteUrl = 'https://qi-n-qigt.github.io/qinqi_personal_web/';
const image = siteUrl + 'assets/qi-qin-autumn.png';
// Both languages and all collections refer to the same researcher.
const person = {
  '@type': 'Person', '@id': siteUrl + '#person',
  name: 'Qi Qin', givenName: 'Qi', familyName: 'Qin',
  alternateName: ['秦琦', 'Qin Qi'], url: siteUrl
};
const pageTypes = {
  index: 'ProfilePage', publications: 'CollectionPage',
  advice: 'CollectionPage', gallery: 'ImageGallery'
};
const pages = Object.keys(pageTypes).flatMap(key => [key + '.html', key + '.zh.html']);
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// HTML attributes and JSON-LD need different escaping. Read text before serializing either.
const entities = {amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0'};
const decode = text => text.replace(/&(amp|lt|gt|quot|apos|nbsp|#\d+|#x[\da-fA-F]+);/g, (_, ref) =>
  ref[0] === '#' ? String.fromCodePoint(Number(ref.slice(1).replace(/^x/, '0x'))) : entities[ref]);

for (const page of pages) {
  const file = path.join(root, page);
  let html = fs.readFileSync(file, 'utf8').replace(/\r\n?/g, '\n');
  const key = page.split('.')[0];
  const home = key === 'index';
  const zh = page.endsWith('.zh.html');
  // Mark a paper announcement with <li data-paper="publication-id"> in each language.
  // Keep career updates unmarked and avoid duplicating emoji on subsequent builds.
  if (home) {
    html = html.replace(/<li data-paper="[^"]+">[\s\S]*?<\/li>/g, item =>
      item.includes('🎉') ? item : item.replace('</p>', '<span aria-hidden="true">&nbsp;🎉</span></p>'));
  }
  const enUrl = home ? siteUrl : siteUrl + key + '.html';
  const zhUrl = siteUrl + key + '.zh.html';
  const url = zh ? zhUrl : enUrl;
  const title = decode(html.match(/<title>([^<]+)<\/title>/)[1]);
  const description = decode(html.match(/<meta name="description" content="([^"]+)">/)[1]);
  const author = zh ? '秦琦' : person.name;
  const photoAlt = zh ? '秦琦，清华大学' : 'Qi Qin, Tsinghua University';
  const fields = [
    `<link rel="alternate" hreflang="en" href="${enUrl}">`,
    `<link rel="alternate" hreflang="zh-CN" href="${zhUrl}">`,
    `<link rel="alternate" hreflang="x-default" href="${enUrl}">`,
    `<link rel="canonical" href="${url}">`,
    `<link rel="author" href="${zh ? siteUrl + 'index.zh.html' : siteUrl}">`,
    `<link rel="sitemap" type="application/xml" href="${siteUrl}sitemap.xml">`,
    `<meta property="og:type" content="${home ? 'profile' : 'website'}">`,
    `<meta property="og:site_name" content="${author}">`,
    `<meta property="og:title" content="${escape(title)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${image}">`,
    `<meta property="og:image:alt" content="${photoAlt}">`,
    `<meta property="og:locale" content="${zh ? 'zh_CN' : 'en_US'}">`,
    `<meta property="og:locale:alternate" content="${zh ? 'en_US' : 'zh_CN'}">`,
    `<meta name="twitter:card" content="summary">`,
    `<meta name="twitter:title" content="${escape(title)}">`,
    `<meta name="twitter:description" content="${escape(description)}">`,
    `<meta name="twitter:image" content="${image}">`,
    `<meta name="twitter:image:alt" content="${photoAlt}">`
  ];
  const schema = {
    '@context': 'https://schema.org', '@type': pageTypes[key],
    '@id': url + (home ? '#profile' : '#page'), url, inLanguage: zh ? 'zh-CN' : 'en',
    name: title, description
  };
  if (home) {
    schema.mainEntity = {
      ...person, image, jobTitle: zh ? '博士后' : 'Postdoctoral Researcher', description,
      affiliation: {
        '@type': 'CollegeOrUniversity', name: zh ? '清华大学' : 'Tsinghua University',
        url: 'https://www.tsinghua.edu.cn/',
        department: {
          '@type': 'Organization', name: zh ? '集成电路学院' : 'School of Integrated Circuits',
          url: 'https://www.sic.tsinghua.edu.cn/'
        }
      },
      knowsAbout: ['Computing-in-memory architectures', 'On-chip learning', 'Continual learning', 'Edge intelligence'],
      sameAs: [
        'https://scholar.google.com/citations?user=krv0LagAAAAJ',
        'https://github.com/QI-N-QIGT',
        'https://www.researchgate.net/profile/Qi-Qin-5',
        'https://www.linkedin.com/in/%E7%90%A6-%E7%A7%A6-24aa80203/'
      ]
    };
  } else {
    schema.author = person;
  }
  fields.push('<script type="application/ld+json">\n' + JSON.stringify(schema, null, 2).replace(/</g, '\\u003c') + '\n</script>');
  const block = '<!-- search metadata:start -->\n' + fields.join('\n') + '\n<!-- search metadata:end -->';
  if (html.includes('<!-- search metadata:start -->')) {
    html = html.replace(/<!-- search metadata:start -->[\s\S]*?<!-- search metadata:end -->/, () => block);
  } else {
    html = html.replace('</head>', () => block + '\n</head>');
  }
  fs.writeFileSync(file, html);
  console.log('Rendered ' + page);
}
// Actual modification date for this release; update this when publishing future changes.
const modified = '2026-12-25';
const locations = pages.map(page => page === 'index.html' ? siteUrl : siteUrl + page);
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  locations.map(url => `  <url><loc>${escape(url)}</loc><lastmod>${modified}</lastmod></url>`).join('\n') + '\n</urlset>\n';
fs.writeFileSync(path.join(root, 'sitemap.xml'), sitemap);

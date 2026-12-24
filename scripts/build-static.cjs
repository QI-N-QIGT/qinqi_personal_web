// Both languages are static HTML. Only regenerate the search metadata and sitemap.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const siteUrl = 'https://qi-n-qigt.github.io/qinqi_personal_web/';
const pages = ['index', 'publications', 'advice', 'gallery'].flatMap(key => [key + '.html', key + '.zh.html']);
const image = siteUrl + 'assets/qi-mountains.png';
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

for (const page of pages) {
  const file = path.join(root, page);
  let html = fs.readFileSync(file, 'utf8').replace(/\r\n?/g, '\n');
  const enPage = page.replace('.zh.html', '.html');
  const home = enPage === 'index.html';
  const zh = enPage !== page;
  const enUrl = home ? siteUrl : siteUrl + enPage;
  const zhUrl = siteUrl + enPage.replace('.html', '.zh.html');
  const url = zh ? zhUrl : enUrl;
  const title = html.match(/<title>([^<]+)<\/title>/)[1].replace(/"/g, '&quot;');
  const description = html.match(/<meta name="description" content="([^"]+)">/)[1];
  const fields = [
    `<link rel="alternate" hreflang="en" href="${enUrl}">`,
    `<link rel="alternate" hreflang="zh-CN" href="${zhUrl}">`,
    `<link rel="alternate" hreflang="x-default" href="${enUrl}">`,
    `<link rel="canonical" href="${url}">`,
    `<link rel="sitemap" type="application/xml" href="${siteUrl}sitemap.xml">`,
    `<meta property="og:type" content="${home ? 'profile' : 'website'}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${image}">`,
    `<meta property="og:image:alt" content="Qi Qin, Tsinghua University">`,
    `<meta property="og:locale" content="${zh ? 'zh_CN' : 'en_US'}">`,
    `<meta name="twitter:card" content="summary">`,
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<meta name="twitter:image" content="${image}">`
  ];
  if (home) {
    const person = {
      '@type': 'Person', '@id': siteUrl + '#person', name: 'Qi Qin', alternateName: '秦琦',
      url: siteUrl, image: image, jobTitle: 'Postdoctoral Researcher',
      description, affiliation: {'@type': 'CollegeOrUniversity', name: 'Tsinghua University',
        department: {'@type': 'Organization', name: 'School of Integrated Circuits'}},
      knowsAbout: ['Computing-in-memory', 'On-chip learning', 'Neuromorphic computing', 'AI hardware', 'Large language model inference'],
      sameAs: [
        "https://scholar.google.com/citations?user=krv0LagAAAAJ&hl=en",
        "https://github.com/QI-N-QIGT",
        "https://www.researchgate.net/profile/Qi-Qin-5?ev=hdr_xprf",
        "https://www.linkedin.com/in/%E7%90%A6-%E7%A7%A6-24aa80203/?locale=en_US"
      ]
    };
    const schema = {'@context': 'https://schema.org', '@type': 'ProfilePage', '@id': url + '#profile', url, inLanguage: zh ? 'zh-CN' : 'en', mainEntity: person};
    fields.push('<script type="application/ld+json">\n' + JSON.stringify(schema, null, 2).replace(/</g, '\\u003c') + '\n</script>');
  }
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
const modified = '2026-12-24';
const locations = pages.map(page => page === 'index.html' ? siteUrl : siteUrl + page);
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  locations.map(url => `  <url><loc>${escape(url)}</loc><lastmod>${modified}</lastmod></url>`).join('\n') + '\n</urlset>\n';
fs.writeFileSync(path.join(root, 'sitemap.xml'), sitemap);

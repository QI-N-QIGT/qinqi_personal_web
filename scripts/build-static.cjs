// Rebuild crawlable English HTML from the same renderer used by the language toggle.
// Run from this repository with: node scripts/build-static.cjs
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const siteUrl = 'https://qi-n-qigt.github.io/qinqi_personal_web/';
const pages = ['index.html', 'publications.html', 'advice.html', 'gallery.html'];
const code = fs.readFileSync(path.join(root, 'assets/js/main.js'), 'utf8');
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const makeNode = () => ({attributes: {}, setAttribute(key, value) {this.attributes[key] = value;}, addEventListener() {}});
for (const page of pages) {
  const file = path.join(root, page);
  let html = fs.readFileSync(file, 'utf8').replace(/\r\n?/g, '\n');
  const nodes = Object.fromEntries([...html.matchAll(/\bid="([^"]+)"/g)].map(match => [match[1], makeNode()]));
  const title = makeNode();
  const meta = {};
  vm.runInNewContext(code, {
    document: {documentElement: {}, getElementById: id => nodes[id] || null,
      querySelector: selector => selector === 'title' ? title : (meta[selector] ||= makeNode()), addEventListener() {}},
    location: {pathname: '/' + page}, localStorage: {getItem: () => null, setItem() {}}, Date
  });
  for (const [id, node] of Object.entries(nodes)) {
    const content = node.innerHTML !== undefined ? node.innerHTML : node.textContent !== undefined ? escape(node.textContent) : undefined;
    if (content === undefined) continue;
    const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const element = new RegExp(`(<([a-z][a-z0-9]*)\\b[^>]*\\bid="${escapedId}"[^>]*>)[\\s\\S]*?(<\\/\\2>)`, 'i');
    if (!element.test(html)) throw new Error(`Cannot render ${page}#${id}`);
    html = html.replace(element, (_, open, tag, close) => open + content + close);
  }
  html = html.replace(/<title>[\s\S]*?<\/title>/, '<title>' + escape(title.textContent) + '</title>');
  const url = page === 'index.html' ? siteUrl : siteUrl + page;
  const description = meta['meta[name="description"]'].attributes.content;
  const fields = [
    `<meta name="description" content="${escape(description)}">`,
    `<meta name="author" content="Qi Qin">`,
    `<link rel="canonical" href="${url}">`,
    `<link rel="sitemap" type="application/xml" href="${siteUrl}sitemap.xml">`,
    `<meta property="og:type" content="${page === 'index.html' ? 'profile' : 'website'}">`,
    `<meta property="og:title" content="${escape(title.textContent)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${siteUrl}qq_jpg.jpg">`,
    `<meta property="og:image:alt" content="Qi Qin, Tsinghua University">`,
    `<meta property="og:locale" content="en_US">`,
    `<meta name="twitter:card" content="summary">`,
    `<meta name="twitter:title" content="${escape(title.textContent)}">`,
    `<meta name="twitter:description" content="${escape(description)}">`,
    `<meta name="twitter:image" content="${siteUrl}qq_jpg.jpg">`
  ];
  if (page === 'index.html') {
    const person = {
      '@type': 'Person', '@id': siteUrl + '#person', name: 'Qi Qin', alternateName: '秦琦',
      url: siteUrl, image: siteUrl + 'qq_jpg.jpg', jobTitle: 'Postdoctoral Researcher',
      description, affiliation: {'@type': 'CollegeOrUniversity', name: 'Tsinghua University',
        department: {'@type': 'Organization', name: 'School of Integrated Circuits'}},
      knowsAbout: ['Computing-in-memory', 'On-chip learning', 'Neuromorphic computing', 'AI hardware', 'Large language model inference'],
      sameAs: ['scholar-link', 'github-link', 'researchgate-link', 'linkedin-link'].map(id => {
        const link = html.match(new RegExp(`<a\\b[^>]*id="${id}"[^>]*href="([^"]+)"`));
        if (!link) throw new Error(`Missing verified profile link: ${id}`);
        return link[1].replace(/&amp;/g, '&');
      })
    };
    const schema = {'@context': 'https://schema.org', '@type': 'ProfilePage', '@id': siteUrl + '#profile', url: siteUrl, mainEntity: person};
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
const modified = '2026-11-05';
const locations = pages.map(page => page === 'index.html' ? siteUrl : siteUrl + page);
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  locations.map(url => `  <url><loc>${escape(url)}</loc><lastmod>${modified}</lastmod></url>`).join('\n') + '\n</urlset>\n';
fs.writeFileSync(path.join(root, 'sitemap.xml'), sitemap);

import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

function rehypeLazyImages() {
  function walk(node) {
    if (node.type === 'element' && node.tagName === 'img') {
      node.properties = node.properties || {};
      if (!node.properties.loading) node.properties.loading = 'lazy';
      if (!node.properties.decoding) node.properties.decoding = 'async';
    }
    if (node.children) node.children.forEach(walk);
  }
  return (tree) => walk(tree);
}

// ── sitemap lastmod ──
//
// 안내: Notion updatedAt을 그대로 내보내면 가짜 신선도 신호가 될 수 있어
// 2026-08-19 썸네일 동기화로 98/102개가 같은 날짜로 뭉쳤던 때는 꺼 두었었다.
// 판정 기준: 아래가 최소 10 이상이면 의미 있는 분포로 본다.
//   node -e "const c=require('./src/data/notion-cache.json');
//     console.log(new Set(c.guides.map(g=>g.updatedAt.slice(0,10))).size)"
// 2026-12-26 기준 14개 날짜로 갈라졌다(2026-08-19~12-26; 최근 30일 신규·수정 17편이
// 12-03·12-11·12-18·12-22·12-25·12-26 등으로 나뉨) → 기준을 넘겨 켠다.
// 다시 10 미만으로 뭉치면(일괄 수정 등) false로 되돌릴 것.
const EMIT_LASTMOD = true;

function buildLastmodMap() {
  const { guides } = JSON.parse(readFileSync('./src/data/notion-cache.json', 'utf8'));
  const map = new Map();

  const latest = (key, iso) => {
    const prev = map.get(key);
    if (!prev || iso > prev) map.set(key, iso);
  };

  for (const g of guides) {
    const iso = new Date(g.updatedAt).toISOString();
    map.set(`/선물/${g.slug}/`, iso);

    latest('/', iso);
    latest('/선물/', iso);
    for (const v of g.ageGroup) { latest(`/나이/${v}/`, iso); latest('/나이/', iso); }
    for (const v of g.occasion) { latest(`/상황/${v}/`, iso); latest('/상황/', iso); }
    for (const v of g.relation) { latest(`/관계/${v}/`, iso); latest('/관계/', iso); }
    for (const v of g.budgetTag) { latest(`/예산/${v}/`, iso); latest('/예산/', iso); }
  }

  // 키를 sitemap이 내보내는 형태(퍼센트 인코딩)로 맞춰 둔다
  return new Map([...map].map(([path, iso]) => [encodeURI(path), iso]));
}

const lastmodByPath = EMIT_LASTMOD ? buildLastmodMap() : new Map();

export default defineConfig({
  site: 'https://gift.infoepic.com',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/search'),
      serialize(item) {
        const path = new URL(item.url).pathname;
        const lastmod = lastmodByPath.get(path) ?? lastmodByPath.get(`${path}/`);
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
  ],
  markdown: {
    rehypePlugins: [rehypeLazyImages],
  },
  output: 'static',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});

// Exposes a flat post list to React pages via usePluginData('site-posts').
// The blog plugin does not publish its post list as global data, so this
// plugin reads blog/ itself. Only the front matter fields used by the site
// are parsed (title, description, tags, featured, draft, slug, date).
// Permalinks follow the blog plugin default in Docusaurus v3: /blog/<slug>,
// where slug is the front matter `slug` or the file name without its date.

const fs = require('fs');
const path = require('path');

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December',
];

function unquote(s) {
  return s.replace(/^(['"])(.*)\1$/, '$2');
}

function parseValue(raw) {
  const v = raw.trim();
  if (v === 'true') return true;
  if (v === 'false') return false;
  if (v.startsWith('[') && v.endsWith(']')) {
    return v
      .slice(1, -1)
      .split(',')
      .map((s) => unquote(s.trim()))
      .filter(Boolean);
  }
  return unquote(v);
}

function parseFrontMatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const data = {};
  if (!match) return data;
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (kv) data[kv[1]] = parseValue(kv[2]);
  }
  return data;
}

// Returns {year, month, day, slug} from a blog entry path, or null.
function fromName(name) {
  const m = name.match(/^(\d{4})-(\d{2})-(\d{2})-(.+)$/);
  if (!m) return {slug: name, date: null};
  return {
    slug: m[4],
    date: `${m[1]}-${m[2]}-${m[3]}`,
  };
}

function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

function collectEntries(blogDir) {
  const entries = [];
  for (const name of fs.readdirSync(blogDir)) {
    const full = path.join(blogDir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      const index = ['index.mdx', 'index.md']
        .map((f) => path.join(full, f))
        .find((f) => fs.existsSync(f));
      if (index) entries.push({file: index, base: name, folder: true});
    } else if (/\.mdx?$/.test(name)) {
      entries.push({file: full, base: name.replace(/\.mdx?$/, ''), folder: false});
    }
  }
  return entries;
}

function loadPosts(blogDir) {
  if (!fs.existsSync(blogDir)) return [];
  const posts = [];
  for (const entry of collectEntries(blogDir)) {
    const fm = parseFrontMatter(fs.readFileSync(entry.file, 'utf8'));
    if (fm.draft === true || fm.unlisted === true) continue;

    const fromFile = fromName(entry.base);
    const date = fm.date || fromFile.date;
    const slug = fm.slug || fromFile.slug;
    if (!date) continue;

    // Observed Docusaurus 3.10 output: file posts -> /blog/<slug>; folder posts
    // without `slug` -> /blog/YYYY/MM/DD/<slug>; `slug` in front matter wins.
    const [y, m, d] = date.split('-');
    let permalink;
    if (fm.slug) {
      permalink = `/blog/${String(fm.slug).replace(/^\/+/, '')}`;
    } else if (entry.folder) {
      permalink = `/blog/${y}/${m}/${d}/${slug}`;
    } else {
      permalink = `/blog/${slug}`;
    }

    const description = fm.description || '';
    const tags = (Array.isArray(fm.tags) ? fm.tags : []).map((t) => ({
      label: t,
      permalink: `/blog/tags/${t.toLowerCase().replace(/\s+/g, '-')}`,
    }));

    posts.push({
      id: permalink,
      title: fm.title || slug,
      permalink,
      description,
      date,
      formattedDate: formatDate(date),
      tags,
      featured: fm.featured === true,
    });
  }
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

// One 1200x630 PNG per post (social card). Text only: site title, post title,
// date. Inter (@fontsource/inter, woff) is read from node_modules because
// satori needs font bytes.
async function renderOgPng(post, site, fontDir) {
  const {default: satori} = await import('satori');
  const {Resvg} = require('@resvg/resvg-js');
  const regular = fs.readFileSync(path.join(fontDir, 'inter-latin-400-normal.woff'));
  const bold = fs.readFileSync(path.join(fontDir, 'inter-latin-700-normal.woff'));

  const element = {
    type: 'div',
    props: {
      style: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: '72px',
        background: '#FFFFFF',
        color: '#000000',
        fontFamily: 'Inter',
        borderTop: '16px solid #000000',
      },
      children: [
        {
          type: 'div',
          props: {
            style: {fontSize: 28, color: '#4B5563'},
            children: site.title,
          },
        },
        {
          type: 'div',
          props: {
            style: {fontSize: 76, fontWeight: 700, lineHeight: 1.1},
            children: post.title,
          },
        },
        {
          type: 'div',
          props: {
            style: {fontSize: 28, color: '#4B5563'},
            children: post.formattedDate,
          },
        },
      ],
    },
  };

  const svg = await satori(element, {
    width: 1200,
    height: 630,
    fonts: [
      {name: 'Inter', data: regular, weight: 400, style: 'normal'},
      {name: 'Inter', data: bold, weight: 700, style: 'normal'},
    ],
  });
  return new Resvg(svg, {fitTo: {mode: 'width', value: 1200}}).render().asPng();
}

module.exports = function sitePostsPlugin(context) {
  const blogDir = path.join(context.siteDir, 'blog');
  return {
    name: 'site-posts',
    async contentLoaded({actions}) {
      actions.setGlobalData({posts: loadPosts(blogDir)});
    },
    // Writes build/og/<slug>.png for every listed post, when enabled in
    // src/site.config.js (features.dynamicOgImage).
    async postBuild({outDir}) {
      const {pathToFileURL} = require('url');
      const configUrl = pathToFileURL(
        path.join(context.siteDir, 'src', 'site.config.js'),
      ).href;
      const {site} = await import(configUrl);
      if (!site.features.dynamicOgImage) return;

      const posts = loadPosts(blogDir);
      const fontDir = path.join(
        context.siteDir,
        'node_modules',
        '@fontsource',
        'inter',
        'files',
      );
      const ogDir = path.join(outDir, 'og');
      fs.mkdirSync(ogDir, {recursive: true});
      for (const post of posts) {
        const slug = post.permalink.split('/').pop();
        fs.writeFileSync(
          path.join(ogDir, `${slug}.png`),
          await renderOgPng(post, site, fontDir),
        );
      }
    },
  };
};

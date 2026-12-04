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
      if (index) entries.push({file: index, base: name});
    } else if (/\.mdx?$/.test(name)) {
      entries.push({file: full, base: name.replace(/\.mdx?$/, '')});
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

    const permalink = `/blog/${String(slug).replace(/^\/+/, '')}`;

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

module.exports = function sitePostsPlugin(context) {
  return {
    name: 'site-posts',
    async contentLoaded({actions}) {
      const posts = loadPosts(path.join(context.siteDir, 'blog'));
      actions.setGlobalData({posts});
    },
  };
};

import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import {site} from '@site/src/site.config.js';

// All posts, newest first, grouped by year. Disabled via
// site.features.showArchives: the page then shows a notice instead.
export default function Archive() {
  if (!site.features.showArchives) {
    return (
      <Layout title="Archives">
        <div className="max-w-app archive">
          <Heading as="h1">Archives</Heading>
          <p>
            Halaman ini tidak aktif. <Link to="/">Kembali ke home</Link>.
          </p>
        </div>
      </Layout>
    );
  }

  const posts = usePluginData('site-posts')?.posts ?? [];
  const byYear = new Map();
  for (const post of posts) {
    const year = Number(post.date.slice(0, 4));
    if (!byYear.has(year)) {
      byYear.set(year, []);
    }
    byYear.get(year).push(post);
  }

  return (
    <Layout title="Archives" description="Semua post, urut dari yang terbaru">
      <div className="max-w-app archive">
        <header>
          <Heading as="h1">Archives</Heading>
        </header>
        {[...byYear.entries()].map(([year, posts]) => (
          <section key={year} className="archive__year">
            <h2 className="eyebrow">{year}</h2>
            <ul className="archive__list">
              {posts.map((post) => (
                <li key={post.id}>
                  <span className="archive__date">{post.formattedDate}</span>
                  <Link to={post.permalink}>{post.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Layout>
  );
}

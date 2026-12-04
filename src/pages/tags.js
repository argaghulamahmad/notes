import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {usePluginData} from '@docusaurus/useGlobalData';

// Index of all tags used across posts, with post counts. Built from the
// site-posts plugin data, so it works even when no post carries a tag yet.
export default function Tags() {
  const posts = usePluginData('site-posts')?.posts ?? [];
  const counts = new Map();
  for (const post of posts) {
    for (const tag of post.tags) {
      counts.set(tag.label, (counts.get(tag.label) ?? 0) + 1);
    }
  }
  const entries = [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));

  return (
    <Layout title="Tags" description="Semua tag yang dipakai di post">
      <div className="max-w-app archive">
        <Heading as="h1">Tags</Heading>
        {entries.length > 0 ? (
          <ul className="archive__list">
            {entries.map(([label, count]) => (
              <li key={label}>
                <span className="archive__date">
                  {count} post
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>Belum ada tag.</p>
        )}
      </div>
    </Layout>
  );
}

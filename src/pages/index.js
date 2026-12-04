import clsx from 'clsx';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {usePluginData} from '@docusaurus/useGlobalData';
import Link from '@docusaurus/Link';
import {site} from '@site/src/site.config.js';
import PostCard from '@site/src/components/PostCard';
import styles from './index.module.css';

function HomepageHeader() {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {site.title}
        </Heading>
        <p className="hero__subtitle">{site.tagline}</p>
        {site.socials.length > 0 && (
          <ul className={styles.socials} aria-label="Social media">
            {site.socials.map((social) => (
              <li key={social.name}>
                <a
                  className="button button--outline button--sm"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer">
                  {social.name}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}

export default function Home() {
  const posts = usePluginData('site-posts')?.posts ?? [];
  const featured = posts.filter((post) => post.featured);
  const recent = posts.slice(0, site.posts.perIndex);

  return (
    <Layout title={site.title} description={site.tagline}>
      <HomepageHeader />
      <main>
        {featured.length > 0 && (
          <section className="band">
            <div className="max-w-app">
              <h2 className={styles.sectionTitle}>Featured</h2>
              <div className={styles.postList}>
                {featured.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </div>
          </section>
        )}
        <section>
          <div className="max-w-app">
            <h2 className={styles.sectionTitle}>Recent Posts</h2>
            {recent.length > 0 ? (
              <div className={styles.postList}>
                {recent.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <p>Belum ada post.</p>
            )}
            <p className={styles.more}>
              <Link className="button button--lg" to="/blog">
                Semua post
              </Link>
            </p>
          </div>
        </section>
      </main>
    </Layout>
  );
}

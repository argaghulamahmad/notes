import BlogPostItem from '@theme-original/BlogPostItem';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {site} from '@site/src/site.config.js';
import ShareLinks from '@site/src/components/ShareLinks';

// Post page only (isBlogPostPage): share links after the body, and the
// per-post OG image generated at build time (see plugins/site-posts).
// List views are left untouched.
export default function BlogPostItemWrapper(props) {
  const {isBlogPostPage, metadata} = useBlogPost();
  const {siteConfig} = useDocusaurusContext();
  const slug = metadata.permalink.split('/').pop();
  const ogImage = siteConfig.url + useBaseUrl(`/og/${slug}.png`);

  return (
    <>
      {isBlogPostPage && site.features.dynamicOgImage && (
        <Head>
          <meta property="og:image" content={ogImage} />
          <meta name="twitter:image" content={ogImage} />
          <meta name="twitter:card" content="summary_large_image" />
        </Head>
      )}
      <BlogPostItem {...props} />
      {isBlogPostPage && (
        <ShareLinks title={metadata.title} permalink={metadata.permalink} />
      )}
    </>
  );
}

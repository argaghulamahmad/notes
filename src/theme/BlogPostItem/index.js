import BlogPostItem from '@theme-original/BlogPostItem';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import ShareLinks from '@site/src/components/ShareLinks';

// Adds share links after the article body on the post page only.
// List views (isBlogPostPage = false) are left untouched.
export default function BlogPostItemWrapper(props) {
  const {isBlogPostPage, metadata} = useBlogPost();
  return (
    <>
      <BlogPostItem {...props} />
      {isBlogPostPage && (
        <ShareLinks title={metadata.title} permalink={metadata.permalink} />
      )}
    </>
  );
}

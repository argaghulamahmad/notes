import {useEffect, useRef} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {site} from '@site/src/site.config.js';

// Client-side search over the static PageFind index written to build/pagefind
// by the `postbuild` script. The index only exists after `npm run build`;
// `npm run start` shows the notice below instead.
export default function Search() {
  const containerRef = useRef(null);
  const cssHref = useBaseUrl('/pagefind/pagefind-ui.css');
  const jsSrc = useBaseUrl('/pagefind/pagefind-ui.js');

  useEffect(() => {
    if (site.features.search !== 'pagefind' || !containerRef.current) {
      return undefined;
    }
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = cssHref;
    document.head.appendChild(link);

    const script = document.createElement('script');
    script.src = jsSrc;
    script.onload = () => {
      if (window.PagefindUI && containerRef.current) {
        new window.PagefindUI({
          element: containerRef.current,
          showSubResults: true,
        });
      }
    };
    document.body.appendChild(script);

    return () => {
      link.remove();
      script.remove();
    };
  }, [cssHref, jsSrc]);

  return (
    <Layout title="Search" description="Cari di semua post">
      <div className="max-w-app archive">
        <Heading as="h1">Search</Heading>
        {site.features.search === 'pagefind' ? (
          <div ref={containerRef} className="search-page" />
        ) : (
          <p>Search tidak aktif.</p>
        )}
      </div>
    </Layout>
  );
}

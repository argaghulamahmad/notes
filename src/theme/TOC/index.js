import TOC from '@theme-original/TOC';

// Collapsible "On this page" table of contents. Open by default, so the
// desktop layout looks the same until the reader collapses it.
export default function TOCWrapper(props) {
  if (!props.toc || props.toc.length === 0) {
    return null;
  }
  return (
    <details className="toc-collapsible" open>
      <summary>Daftar isi</summary>
      <TOC {...props} />
    </details>
  );
}

import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {site} from '@site/src/site.config.js';

// Share links for a single post. Only X and LinkedIn, as configured in
// site.config.js (shareLinks). Renders nothing when none are enabled.
export default function ShareLinks({title, permalink}) {
  const {siteConfig} = useDocusaurusContext();
  const url = encodeURIComponent(siteConfig.url + useBaseUrl(permalink));
  const text = encodeURIComponent(title);

  const targets = {
    x: {
      label: 'X',
      href: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
    },
    linkedin: {
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    },
  };

  const enabled = site.shareLinks.filter((key) => targets[key]);
  if (enabled.length === 0) {
    return null;
  }

  return (
    <nav className="share-links" aria-label="Bagikan post ini">
      <span className="eyebrow">Bagikan</span>
      <ul>
        {enabled.map((key) => (
          <li key={key}>
            <a
              className="button button--outline button--sm"
              href={targets[key].href}
              target="_blank"
              rel="noopener noreferrer">
              {targets[key].label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

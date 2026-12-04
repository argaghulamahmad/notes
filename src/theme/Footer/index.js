import {site} from '@site/src/site.config.js';

// Simple footer: copyright line and social links. Replaces the template's
// link columns (Docusaurus Tutorial / Stack Overflow / Discord / X).
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="swiss-footer">
      <div className="swiss-footer__inner">
        <p className="swiss-footer__copy">
          &copy; {year} {site.author}. {site.title}.
        </p>
        {site.socials.length > 0 && (
          <ul className="swiss-footer__socials" aria-label="Social media">
            {site.socials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}>
                  {social.name}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  );
}

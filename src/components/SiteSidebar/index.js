import Link from '@docusaurus/Link';
import {site} from '@site/src/site.config.js';
import {navItems} from './nav';

// Left sidebar: search trigger, site navigation, recent posts, theme toggle.
// Desktop: collapsed/expanded by the shell. Mobile: slide-in drawer.
export default function SiteSidebar({
  id,
  posts,
  onNavigate,
  onOpenPalette,
  themeLabel,
  onToggleTheme,
}) {
  const recent = posts.slice(0, 20);
  return (
    <aside id={id} className="site-sidebar" aria-label="Navigasi situs">
      <div className="site-sidebar__inner">
        {site.features.commandPalette && (
          <button
            type="button"
            className="site-sidebar__search"
            onClick={onOpenPalette}
            aria-haspopup="dialog">
            <span>Cari atau lompat</span>
            <kbd>Ctrl/⌘ K</kbd>
          </button>
        )}

        <nav aria-label="Halaman">
          <p className="eyebrow">Navigasi</p>
          <ul className="site-sidebar__list">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} onClick={onNavigate}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Post terbaru">
          <p className="eyebrow">Post terbaru</p>
          {recent.length > 0 ? (
            <ul className="site-sidebar__list">
              {recent.map((post) => (
                <li key={post.id}>
                  <Link to={post.permalink} onClick={onNavigate}>
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="site-sidebar__empty">Belum ada post.</p>
          )}
          {posts.length > recent.length && (
            <p>
              <Link to="/archive" onClick={onNavigate}>
                Semua post
              </Link>
            </p>
          )}
        </nav>

        {site.features.lightAndDarkMode && (
          <button
            type="button"
            className="site-sidebar__theme"
            onClick={onToggleTheme}>
            {themeLabel}
          </button>
        )}
      </div>
    </aside>
  );
}

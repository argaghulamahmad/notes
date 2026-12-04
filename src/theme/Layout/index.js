import {useCallback, useEffect, useMemo, useState} from 'react';
import clsx from 'clsx';
import OriginalLayout from '@theme-original/Layout';
import {useHistory} from '@docusaurus/router';
import {useColorMode} from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {usePluginData} from '@docusaurus/useGlobalData';
import {site} from '@site/src/site.config.js';
import {navItems} from '@site/src/components/SiteSidebar/nav';
import SiteSidebar from '@site/src/components/SiteSidebar';
import CommandPalette from '@site/src/components/CommandPalette';

const MOBILE_QUERY = '(max-width: 995px)';
const STORAGE_KEY = 'site-sidebar';

// Site shell around every page: collapsible sidebar (desktop) or drawer
// (mobile), command palette (Ctrl/Cmd + K), and a mobile search button.
// Hooks that need the color mode provider run inside OriginalLayout, so the
// shell is a child component rendered there (see LayoutWrapper at the bottom).
function Shell({children}) {
  const history = useHistory();
  const {siteConfig} = useDocusaurusContext();
  // history.push does not add baseUrl, so prefix it here (e.g. /notes/tags).
  const go = (path) => history.push(siteConfig.baseUrl + path.replace(/^\//, ''));
  const {colorMode, setColorMode} = useColorMode();
  const posts = usePluginData('site-posts')?.posts ?? [];

  const [isMobile, setIsMobile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Mobile detection + desktop sidebar preference (remembered per browser).
  useEffect(() => {
    const mql = window.matchMedia(MOBILE_QUERY);
    const apply = () => {
      setIsMobile(mql.matches);
      if (mql.matches) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(localStorage.getItem(STORAGE_KEY) !== 'closed');
      }
    };
    apply();
    mql.addEventListener('change', apply);
    return () => mql.removeEventListener('change', apply);
  }, []);

  // Keyboard: Ctrl/Cmd + K toggles the palette; Escape closes the drawer.
  useEffect(() => {
    const onKey = (event) => {
      if (site.features.commandPalette && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      } else if (event.key === 'Escape' && isMobile) {
        setSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobile]);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    if (isMobile && sidebarOpen) {
      document.body.classList.add('is-drawer-open');
      return () => document.body.classList.remove('is-drawer-open');
    }
    return undefined;
  }, [isMobile, sidebarOpen]);

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((open) => {
      const next = !open;
      if (!isMobile) {
        localStorage.setItem(STORAGE_KEY, next ? 'open' : 'closed');
      }
      return next;
    });
  }, [isMobile]);

  const closeDrawerOnMobile = useCallback(() => {
    if (isMobile) setSidebarOpen(false);
  }, [isMobile]);

  const commands = useMemo(() => {
    const nav = navItems.map((item) => ({
      id: `nav:${item.to}`,
      label: item.label,
      hint: item.to,
      run: () => go(item.to),
    }));
    const external = [
      {
        id: 'ext:github',
        label: 'GitHub repo',
        hint: 'Buka di tab baru',
        run: () => window.open(site.repoUrl, '_blank', 'noopener,noreferrer'),
      },
    ];
    const actions = [
      {
        id: 'act:sidebar',
        label: sidebarOpen ? 'Tutup sidebar' : 'Buka sidebar',
        hint: 'Aksi',
        run: toggleSidebar,
      },
    ];
    if (site.features.lightAndDarkMode) {
      actions.push({
        id: 'act:theme',
        label: colorMode === 'dark' ? 'Mode terang' : 'Mode gelap',
        hint: 'Aksi',
        run: () => setColorMode(colorMode === 'dark' ? 'light' : 'dark'),
      });
    }
    const postItems = posts.map((post) => ({
      id: `post:${post.id}`,
      label: post.title,
      hint: post.formattedDate,
      run: () => go(post.permalink),
    }));
    return [...nav, ...actions, ...external, ...postItems];
  }, [history, posts, sidebarOpen, toggleSidebar, colorMode, setColorMode]);

  const themeLabel = colorMode === 'dark' ? 'Mode terang' : 'Mode gelap';

  return (
    <>
      <div
        className={clsx(
          'site-shell',
          sidebarOpen ? 'is-sidebar-open' : 'is-sidebar-closed',
          isMobile && 'is-mobile',
        )}>
        <div className="site-shell__bar">
          <button
            type="button"
            className="site-shell__toggle"
            aria-expanded={sidebarOpen}
            aria-controls="site-sidebar"
            onClick={toggleSidebar}>
            <span aria-hidden="true">{sidebarOpen ? '←' : '☰'}</span>
            <span>{sidebarOpen ? 'Tutup sidebar' : 'Buka sidebar'}</span>
          </button>
        </div>

        <SiteSidebar
          id="site-sidebar"
          posts={posts}
          onNavigate={closeDrawerOnMobile}
          onOpenPalette={() => setPaletteOpen(true)}
          themeLabel={themeLabel}
          onToggleTheme={() =>
            setColorMode(colorMode === 'dark' ? 'light' : 'dark')
          }
        />

        {isMobile && sidebarOpen && (
          <button
            type="button"
            className="site-shell__overlay"
            aria-label="Tutup sidebar"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <div className="site-shell__content">{children}</div>
      </div>

      {site.features.commandPalette && (
        <>
          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            commands={commands}
          />
          <button
            type="button"
            className="cmdk-fab"
            aria-haspopup="dialog"
            onClick={() => setPaletteOpen(true)}>
            Cari
          </button>
        </>
      )}
    </>
  );
}

export default function LayoutWrapper(props) {
  return (
    <OriginalLayout {...props}>
      <Shell>{props.children}</Shell>
    </OriginalLayout>
  );
}

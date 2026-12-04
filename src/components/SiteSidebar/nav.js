import {site} from '@site/src/site.config.js';

// Site navigation shared by the sidebar and the command palette.
// Routes are relative to baseUrl (the Docusaurus router adds it).
export const navItems = [
  {label: 'Home', to: '/'},
  {label: 'Posts', to: '/blog'},
  {label: 'Tags', to: '/tags'},
  {label: 'About', to: '/about'},
  ...(site.features.showArchives ? [{label: 'Archives', to: '/archive'}] : []),
  ...(site.features.search === 'pagefind' ? [{label: 'Search', to: '/search'}] : []),
];

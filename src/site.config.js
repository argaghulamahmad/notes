// Unified site config (AstroPaper-style). Read by docusaurus.config.js and by
// theme/page components. Keep this file free of Node-only or browser-only APIs.

export const site = {
  title: "Arga's Notes",
  tagline: 'Catatan teknis dan eksperimen',
  author: 'Arga',
  siteUrl: 'https://argaghulamahmad.github.io',
  baseUrl: '/notes/',
  repoUrl: 'https://github.com/argaghulamahmad/notes',

  posts: {
    perIndex: 4, // Recent Posts count on the home page
  },

  features: {
    showArchives: true, // Archives page + nav link
    commandPalette: true, // Ctrl/Cmd + K palette and mobile "Cari" button
    lightAndDarkMode: true, // dark mode toggle
    search: 'pagefind', // static PageFind index built by `postbuild`; false to disable
    dynamicOgImage: true, // per-post PNG generated in postBuild (plugins/site-posts)
    editPost: {
      enabled: true,
      url: 'https://github.com/argaghulamahmad/notes/tree/main/',
    },
  },

  socials: [
    {name: 'GitHub', href: 'https://github.com/argaghulamahmad'},
    // Add X / LinkedIn handles here when known.
  ],

  shareLinks: ['x', 'linkedin'],
};

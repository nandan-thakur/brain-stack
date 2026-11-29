import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://nandan-thakur.github.io',
  base: '/brain-stack',
  integrations: [
    starlight({
      title: 'BrainStack',
      description: 'Personal engineering handbook: backend, frontend, AI and system design notes with Q&A.',
      customCss: ['./src/styles/custom.css'],
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      social: {
        github: 'https://github.com/nandan-thakur/brain-stack',
      },
      sidebar: [
        { label: 'Start here', link: '/' },
        {
          label: 'Backend',
          collapsed: false,
          autogenerate: { directory: 'backend' },
        },
      ],
    }),
  ],
});

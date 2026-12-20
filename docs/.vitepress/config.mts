import { defineConfig } from 'vitepress'

const base = process.env.VITEPRESS_BASE || '/'

export default defineConfig({
  lang: 'en-US',
  title: 'MAD 2 PYQs',
  description: 'Week-wise Previous Year Questions for Modern Application Development II',
  base,
  lastUpdated: false,
  cleanUrls: true,
  head: [
    [
      'link',
      {
        rel: 'icon',
        type: 'image/x-icon',
        href: `${base}favicon.ico`,
      },
    ],
  ],

  themeConfig: {
    siteTitle: 'MAD 2 PYQs',

    search: {
      provider: 'local',
    },

    outline: {
      level: [2, 3],
      label: 'On this page',
    },

    nav: [],

    sidebar: [
      { text: 'About', link: '/' },
      { text: 'Week 1', link: '/weeks/week-01' },
      { text: 'Week 2', link: '/weeks/week-02' },
      { text: 'Week 3', link: '/weeks/week-03' },
      { text: 'Week 4', link: '/weeks/week-04' },
      { text: 'Week 5', link: '/weeks/week-05' },
      { text: 'Week 6', link: '/weeks/week-06' },
      { text: 'Week 7', link: '/weeks/week-07' },
      { text: 'Week 8', link: '/weeks/week-08' },
      { text: 'Week 9', link: '/weeks/week-09' },
      { text: 'Week 10', link: '/weeks/week-10' },
      { text: 'Week 11', link: '/weeks/week-11' },
      { text: 'Week 12', link: '/weeks/week-12' },
      { text: 'Summary', link: '/stats' },
    ],

    docFooter: {
      prev: 'Previous Week',
      next: 'Next Week',
    },
  },
})

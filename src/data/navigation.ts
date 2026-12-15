/** Navigation und Footer an einer Stelle. */
import siteConfig from '@/config/site.config';

export const mainLinks = [
  { href: '/#idee', label: 'Die Idee' },
  { href: '/#funktionen', label: 'Funktionen' },
  { href: '/#daten', label: 'Deine Daten' },
  { href: '/#open-source', label: 'Open Source' },
];

export const footerColumns = [
  {
    title: 'Projekt',
    links: [
      { href: '/#idee', label: 'Die Idee' },
      { href: '/#funktionen', label: 'Funktionen' },
      { href: '/#daten', label: 'Deine Daten' },
    ],
  },
  {
    title: 'Mitmachen',
    links: [
      { href: siteConfig.repo.url, label: 'Quellcode' },
      { href: `${siteConfig.repo.url}/issues`, label: 'Issues' },
    ],
  },
  {
    title: 'Rechtliches',
    links: [
      { href: '/impressum/', label: 'Impressum' },
      { href: '/datenschutz/', label: 'Datenschutz' },
    ],
  },
];

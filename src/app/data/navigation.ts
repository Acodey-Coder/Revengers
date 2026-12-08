import { NavItem, SiteConfig } from '../models/navigation.model';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', fragment: 'home' },
  { label: 'Universe', fragment: 'universe' },
  { label: 'Leads', fragment: 'leads' },
  { label: 'Comics', fragment: 'comics' },
  { label: 'Characters', fragment: 'characters' },
  { label: 'Create Your Character', fragment: 'commission' },
  { label: 'Contact', fragment: 'contact' },
];

export const SITE_CONFIG: SiteConfig = {
  brandName: 'REVENGERS',
  tagline: 'The world is broken. The fight is not over.',
  footerTagline: 'REVENGERS WILL BE BACK SOON.',
  contactEmail: 'Rolijoles@gmail.com',
  socialLinks: [
    {
      label: 'Rita Henry',
      url: 'https://www.instagram.com/riita_henry/',
      icon: 'instagram',
      enabled: true,
    },
    {
      label: 'REVENGERS',
      url: 'https://www.instagram.com/therevengerzz/',
      icon: 'instagram',
      enabled: true,
    },
    { label: 'X / Twitter', url: '#', icon: 'twitter', enabled: false },
    { label: 'YouTube', url: '#', icon: 'youtube', enabled: false },
    { label: 'Email', url: 'mailto:Rolijoles@gmail.com', icon: 'mail', enabled: true },
  ],
};

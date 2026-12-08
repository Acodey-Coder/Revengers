export interface NavItem {
  label: string;
  fragment: string;
  route?: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: 'instagram' | 'twitter' | 'youtube' | 'facebook' | 'mail';
  enabled: boolean;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  footerTagline: string;
  contactEmail: string;
  socialLinks: SocialLink[];
}

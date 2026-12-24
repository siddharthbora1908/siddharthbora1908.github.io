import type { SocialLinkItem } from '../types/portfolio';

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'siddharthbora00@gmail.com',
    href: 'mailto:siddharthbora00@gmail.com',
    status: 'active',
    helper: 'Direct inbox — click to email or copy',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/siddharthbora1908',
    href: 'https://github.com/siddharthbora1908',
    status: 'active',
    helper: 'Open @siddharthbora1908 on GitHub',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'in/siddharth-bora-623938370',
    href: 'https://www.linkedin.com/in/siddharth-bora-623938370/',
    status: 'active',
    helper: 'Connect on LinkedIn',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: '@siddharth_bora_19',
    href: 'https://www.instagram.com/siddharth_bora_19/?hl=en',
    status: 'active',
    helper: 'Follow @siddharth_bora_19 on Instagram',
  },
];

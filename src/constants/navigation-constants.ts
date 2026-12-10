import type { NavigationItem } from '../types/navigation-types';
import { SECTION_IDS } from './sections/section-ids';

export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  { id: SECTION_IDS.home, label: 'Home', href: `#${SECTION_IDS.home}` },
  { id: SECTION_IDS.about, label: 'About', href: `#${SECTION_IDS.about}` },
  { id: SECTION_IDS.experience, label: 'Experience', href: `#${SECTION_IDS.experience}` },
  { id: SECTION_IDS.skills, label: 'Skills', href: `#${SECTION_IDS.skills}` },
  { id: SECTION_IDS.projects, label: 'Projects', href: `#${SECTION_IDS.projects}` },
  { id: SECTION_IDS.leadership, label: 'Leadership', href: `#${SECTION_IDS.leadership}` },
  { id: SECTION_IDS.contact, label: 'Contact', href: `#${SECTION_IDS.contact}` },
] as const;

export const NAVBAR_LINKS = {
  home: NAVIGATION_ITEMS[0].href,
  contact: NAVIGATION_ITEMS[NAVIGATION_ITEMS.length - 1].href,
} as const;

export const NAVBAR_COPY = {
  contactAction: 'Hire Me',
  openMenu: 'Open navigation menu',
  closeMenu: 'Close navigation menu',
} as const;

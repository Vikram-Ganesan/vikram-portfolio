import { PROFILE_CONFIG } from './profile-constants';

export const WHATSAPP_LINK = {
  id: 'whatsapp',
  label: `Message ${PROFILE_CONFIG.fullName} on WhatsApp`,
  displayText: 'WhatsApp',
  href: `https://wa.me/${PROFILE_CONFIG.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent('Hi Vikram, I came across your portfolio and would like to connect.')}`,
  external: true,
} as const;

export const SOCIAL_LINKS = [
  {
    id: 'email',
    label: `Email ${PROFILE_CONFIG.fullName}`,
    displayText: PROFILE_CONFIG.email,
    href: `mailto:${PROFILE_CONFIG.email}`,
    external: false,
  },
  {
    id: 'github',
    label: `${PROFILE_CONFIG.fullName} on GitHub`,
    displayText: PROFILE_CONFIG.githubUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''),
    href: PROFILE_CONFIG.githubUrl,
    external: true,
  },
  {
    id: 'linkedin',
    label: `${PROFILE_CONFIG.fullName} on LinkedIn`,
    displayText: PROFILE_CONFIG.linkedInUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''),
    href: PROFILE_CONFIG.linkedInUrl,
    external: true,
  },
  WHATSAPP_LINK,
] as const;

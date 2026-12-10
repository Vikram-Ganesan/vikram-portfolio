import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import type { ComponentType } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { SOCIAL_LINKS } from '../../../constants/social-links-constants';

type SocialLinkId = (typeof SOCIAL_LINKS)[number]['id'];

const socialIcons = {
  email: EmailOutlinedIcon,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  whatsapp: FaWhatsapp,
} satisfies Record<SocialLinkId, ComponentType<SvgIconProps>>;

interface SocialLinkIconProps extends SvgIconProps {
  readonly id: SocialLinkId;
}

export function SocialLinkIcon({ id, ...props }: SocialLinkIconProps) {
  const Icon = socialIcons[id];
  return <Icon {...props} />;
}

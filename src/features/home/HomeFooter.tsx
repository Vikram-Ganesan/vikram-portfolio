import { PROFILE_CONFIG } from '../../constants/profile-constants';
import { SOCIAL_LINKS } from '../../constants/social-links-constants';
import { footerNote } from '../../constants/sections/footer-section';
import { DateFormat, formatDate } from '../../utils/time-stamp';
import { SocialLinkIcon } from '../../components/reusable/features/SocialLinkIcon';

export function HomeFooter() {
  return (
    <footer className="page-width flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-muted">
        © {formatDate(DateFormat.YYYY, null)} {PROFILE_CONFIG.fullName}. {footerNote}
      </p>
      <div className="flex items-center gap-2">
        {SOCIAL_LINKS.map((link) => {
          return (
            <a
              className="social-link"
              href={link.href}
              key={link.id}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noreferrer' : undefined}
              aria-label={link.label}
            >
              <SocialLinkIcon id={link.id} fontSize="small" aria-hidden="true" />
            </a>
          );
        })}
      </div>
    </footer>
  );
}

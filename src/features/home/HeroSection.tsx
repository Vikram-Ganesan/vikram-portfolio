import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import profileCutout from '../../assets/images/profile/Vikram-BG-Removed.png';
import resumePdf from '../../assets/resume/Vikram G Full Stack Developer.pdf';
import { PROFILE_CONFIG } from '../../constants/profile-constants';
import { heroSection } from '../../constants/sections/hero-section';
import { ButtonLink } from '../../components/reusable/base/button';
import { TopographyCanvas } from '../../components/reusable/features/canvas';
import { TechOrbit } from '../../components/reusable/features/technology-orbit';
import { SECTION_IDS } from '../../constants/sections/section-ids';

export function HeroSection() {
  return (
    <section
      id={SECTION_IDS.home}
      className="relative isolate border-b border-line"
      aria-label={`Introduction to ${PROFILE_CONFIG.fullName}`}
    >
      <TopographyCanvas />
      <div className="page-width grid items-center gap-8 py-10 sm:gap-12 sm:py-16 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div className="relative z-10 order-1 max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-ink sm:text-base">
            <span>{PROFILE_CONFIG.fullName}</span>
            <span className="mx-2 text-muted" aria-hidden="true">
              ·
            </span>
            <span className="font-medium text-accent">{PROFILE_CONFIG.role}</span>
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.12] text-ink sm:text-5xl lg:text-6xl">
            {heroSection.headline}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
            {heroSection.description}
          </p>
          <p className="mt-3 text-sm font-medium text-accent">{PROFILE_CONFIG.location}</p>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
            {heroSection.availabilityLine}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink
              href={`#${SECTION_IDS.contact}`}
              variant="primary"
              rightIcon={<ArrowDownwardIcon fontSize="small" />}
            >
              {heroSection.primaryAction}
            </ButtonLink>
            <ButtonLink
              href={`#${SECTION_IDS.experience}`}
              variant="secondary"
              leftIcon={<ArrowOutwardIcon fontSize="small" />}
            >
              {heroSection.secondaryAction}
            </ButtonLink>
            <ButtonLink href={`#${SECTION_IDS.projects}`} variant="outline">
              {heroSection.tertiaryAction}
            </ButtonLink>
            <ButtonLink
              href={resumePdf}
              variant="secondary"
              target="_blank"
              rel="noopener noreferrer"
              rightIcon={<OpenInNewRoundedIcon fontSize="small" />}
            >
              {heroSection.viewResumeAction}
            </ButtonLink>
            <ButtonLink
              href={resumePdf}
              variant="ghost"
              download={heroSection.resumeDownloadFilename}
              leftIcon={<DownloadRoundedIcon fontSize="small" />}
            >
              {heroSection.downloadResumeAction}
            </ButtonLink>
          </div>
        </div>
        <div className="relative order-2 w-full">
          <TechOrbit
            portraitSrc={profileCutout}
            portraitAlt={`Portrait of ${PROFILE_CONFIG.fullName}`}
          />
        </div>
      </div>
    </section>
  );
}

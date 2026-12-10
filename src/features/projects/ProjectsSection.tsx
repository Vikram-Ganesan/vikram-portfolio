import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { useEffect, useRef, useState } from 'react';
import {
  projectDetailsCopy,
  projectsHeading,
  portfolioProjects,
} from '../../constants/sections/projects';
import { SectionHeading } from '../../components/reusable/features/section-heading';
import { Modal } from '../../components/reusable/base/modal';
import { TechnologyTag } from '../../components/reusable/features/TechnologyTag';
import { SECTION_IDS } from '../../constants/sections/section-ids';

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedProject, setSelectedProject] = useState<(typeof portfolioProjects)[number] | null>(
    null,
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = Array.from(section.querySelectorAll<HTMLElement>('.project-reveal-item'));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cards.forEach((card) => {
        card.dataset.revealed = 'true';
      });
      return;
    }

    if (!('IntersectionObserver' in window)) {
      cards.forEach((card) => {
        card.dataset.revealed = 'true';
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target instanceof HTMLElement) {
            entry.target.dataset.revealed = 'true';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -24px 0px' },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id={SECTION_IDS.projects} ref={sectionRef} className="page-width section-space">
      <SectionHeading content={projectsHeading} />
      <div className="project-grid mt-8 grid items-start gap-4 md:grid-cols-2">
        {portfolioProjects.map((project, index) => (
          <article
            className="project-item project-reveal-item group self-start rounded-lg border border-line bg-surface-primary/70 p-6 shadow-sm transition-colors hover:border-brand-600/50 sm:p-8"
            key={project.title}
          >
            <p className="eyebrow">{project.category}</p>
            <div className="flex items-start justify-between gap-4">
              <span className="mono mt-4 text-xs text-muted">0{index + 1}</span>
              <button
                className="grid size-9 place-items-center rounded-control text-muted transition-colors hover:bg-surface-secondary hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                type="button"
                aria-label={`View details for ${project.title}`}
                onClick={() => setSelectedProject(project)}
              >
                <ArrowOutwardIcon
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                  fontSize="small"
                />
              </button>
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">
              {project.title}
            </h3>
            <p className="mt-3 max-w-lg text-sm leading-7 text-muted">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <TechnologyTag key={technology}>{technology}</TechnologyTag>
              ))}
            </div>
          </article>
        ))}
      </div>
      <Modal
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title}
      >
        {selectedProject && (
          <div>
            <p className="eyebrow">{selectedProject.category}</p>
            <p className="mt-4 text-sm leading-7 text-muted">{selectedProject.overview}</p>
            {selectedProject.architecture && (
              <>
                <h3 className="mt-7 font-display text-lg font-semibold">
                  {projectDetailsCopy.architecture}
                </h3>
                <ol className="mt-3 grid gap-2 sm:grid-cols-2">
                  {selectedProject.architecture.map((step, stepIndex) => (
                    <li
                      className="rounded-control border border-line bg-surface-secondary px-3 py-3 text-sm text-muted"
                      key={step}
                    >
                      <span className="mono mr-2 text-xs text-accent">
                        {String(stepIndex + 1).padStart(2, '0')}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </>
            )}
            <h3 className="mt-7 font-display text-lg font-semibold">
              {projectDetailsCopy.contribution}
            </h3>
            <ul className="mt-3 space-y-3">
              {selectedProject.details.map((detail) => (
                <li className="flex gap-3 text-sm leading-6 text-muted" key={detail}>
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-7 font-display text-lg font-semibold">
              {projectDetailsCopy.technologies}
            </h3>
            {selectedProject.technologyGroups ? (
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {selectedProject.technologyGroups.map((group) => (
                  <div className="rounded-control border border-line p-3" key={group.label}>
                    <p className="text-xs font-semibold text-content-primary">{group.label}</p>
                    <p className="mt-2 text-xs leading-6 text-muted">
                      {group.technologies.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedProject.technologies.map((technology) => (
                  <TechnologyTag key={technology} appearance="solid">
                    {technology}
                  </TechnologyTag>
                ))}
              </div>
            )}
          </div>
        )}
      </Modal>
    </section>
  );
}

import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { useEffect, useRef, useState } from 'react';
import { projectsHeading, portfolioProjects } from '../../constants/sections/projects';
import { SectionHeading } from '../../components/reusable/features/section-heading';
import { Modal } from '../../components/reusable/base/modal';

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
    <section id="projects" ref={sectionRef} className="page-width section-space">
      <SectionHeading content={projectsHeading} />
      <div className="project-grid mt-12 grid items-start gap-4 md:grid-cols-2">
        {portfolioProjects.map((project, index) => (
          <article
            className="project-item project-reveal-item group self-start rounded-lg border border-line bg-surface-primary/70 p-6 shadow-sm transition-colors hover:border-brand-600/50 sm:p-8"
            key={project.title}
          >
            <div className="flex items-start justify-between gap-4">
              <span className="mono text-xs text-muted">0{index + 1}</span>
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
            <h3 className="mt-10 font-display text-2xl font-semibold tracking-tight">
              {project.title}
            </h3>
            <p className="mt-3 max-w-lg text-sm leading-7 text-muted">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  className="inline-flex min-h-7 items-center rounded-full border border-line bg-surface/50 px-2.5 py-1 text-xs text-muted"
                  key={technology}
                >
                  {technology}
                </span>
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
            <p className="text-sm leading-7 text-muted">{selectedProject.description}</p>
            <h3 className="mt-7 font-display text-lg font-semibold">What I worked on</h3>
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
            <h3 className="mt-7 font-display text-lg font-semibold">Tools and technologies</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {selectedProject.technologies.map((technology) => (
                <span
                  className="inline-flex min-h-7 items-center rounded-full border border-line bg-surface-secondary px-2.5 py-1 text-xs text-muted"
                  key={technology}
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

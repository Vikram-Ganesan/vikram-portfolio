import TaskAltIcon from '@mui/icons-material/TaskAlt';
import { educationSection, leadershipSection } from '../../constants/sections/leadership-section';
import { SECTION_IDS } from '../../constants/sections/section-ids';

export function LeadershipSection() {
  return (
    <section id={SECTION_IDS.leadership} className="border-y border-line bg-surface-primary/25">
      <div className="page-width section-space">
        <div className="max-w-2xl">
          <p className="eyebrow">{leadershipSection.eyebrow}</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {leadershipSection.title}
          </h2>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <article className="rounded-lg border border-line bg-surface-primary/70 p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold">Engineering ownership</h3>
            <ul className="mt-5 space-y-3">
              {leadershipSection.engineering.map((item) => (
                <li className="flex gap-3 text-sm leading-6 text-muted" key={item}>
                  <TaskAltIcon
                    className="mt-1 shrink-0 text-accent"
                    fontSize="small"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-lg border border-line bg-surface-primary/70 p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold">Mentoring and leadership</h3>
            <ul className="mt-5 space-y-3">
              {leadershipSection.mentoring.map((item) => (
                <li className="flex gap-3 text-sm leading-6 text-muted" key={item}>
                  <TaskAltIcon
                    className="mt-1 shrink-0 text-accent"
                    fontSize="small"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <article className="mt-5 flex flex-col gap-3 rounded-lg border border-line px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="eyebrow">{educationSection.eyebrow}</p>
            <h3 className="mt-2 font-display text-lg font-semibold">{educationSection.degree}</h3>
            <p className="mt-1 text-sm text-muted">
              {educationSection.institution} · {educationSection.location}
            </p>
          </div>
          <p className="mono shrink-0 text-xs text-muted">{educationSection.dates}</p>
        </article>
      </div>
    </section>
  );
}

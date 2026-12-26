import { LuGithub, LuExternalLink } from 'react-icons/lu';
import { useLocale } from '../context/LocaleContext';
import { content } from '../data/content';

export default function Projects() {
  const { locale } = useLocale();
  const projects = content[locale].projects;

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-12"
    >
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-teal-deep dark:text-cream">
          {projects.title}
        </h2>
        <div className="mt-2 h-1 w-16 rounded-full bg-terracotta" />
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {projects.items.map((project) => (
          <article
            key={project.id}
            className="flex h-full flex-col justify-between rounded-2xl border border-sand bg-cream-soft p-6 transition-all duration-300 hover:border-terracotta dark:border-teal-border dark:bg-teal-deep dark:hover:border-terracotta"
          >
            <div>
              {/* Judul Proyek */}
              <h3 className="text-xl font-bold leading-snug text-teal-deep dark:text-cream">
                {project.title}
              </h3>

              {/* Deskripsi */}
              <p className="mt-4 text-sm leading-relaxed text-teal-muted dark:text-sand">
                {project.description}
              </p>

              {/* Highlight */}
              <div className="mt-5 rounded-xl border border-sand/60 bg-cream/60 p-4 dark:border-teal-border/60 dark:bg-teal-dark/50">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
                  {projects.highlightLabel}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-teal-deep dark:text-cream/90">
                  {project.highlight}
                </p>
              </div>

              {/* Tech Stack Badges */}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-sand bg-cream px-2.5 py-1 font-mono text-xs font-medium text-teal-deep dark:border-teal-border dark:bg-teal-dark dark:text-sand"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Tautan Repo & Demo */}
            <div className="mt-8 flex items-center gap-4 border-t border-sand/60 pt-4 dark:border-teal-border/60">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-teal-deep transition-colors hover:text-terracotta dark:text-cream dark:hover:text-terracotta"
                >
                  <LuGithub size={18} />
                  <span>GitHub</span>
                </a>
              )}

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-teal-deep transition-colors hover:text-terracotta dark:text-cream dark:hover:text-terracotta"
                >
                  <LuExternalLink size={18} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
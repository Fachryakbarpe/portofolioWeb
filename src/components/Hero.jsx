import { LuArrowDown, LuDownload } from 'react-icons/lu';
import { useLocale } from '../context/LocaleContext';
import { content } from '../data/content';

export default function Hero() {
  const { locale } = useLocale();
  const hero = content[locale].hero;

  return (
    <section className="mx-auto flex min-h-[calc(100vh-73px)] max-w-6xl flex-col justify-center px-6 py-12">
      <div className="max-w-3xl">

        {/* Headline */}
        <h1 className="text-4xl font-bold tracking-tight text-teal-deep sm:text-5xl md:text-6xl dark:text-cream">
          {hero.greeting}
        </h1>

        {/* Role */}
        <h2 className="mt-3 text-2xl font-semibold text-terracotta sm:text-3xl">
          {hero.role}
        </h2>

        {/* Tagline */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-teal-muted sm:text-lg dark:text-sand">
          {hero.tagline}
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-terracotta px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-terracotta-hover dark:text-teal-dark"
          >
            {hero.ctaProjects}
            <LuArrowDown size={18} />
          </a>

          <a
            href="/cv-fachry.pdf"
            download
            className="inline-flex items-center gap-2 rounded-lg border border-sand bg-cream-soft px-6 py-3 text-sm font-semibold text-teal-deep transition-colors hover:border-terracotta hover:text-terracotta dark:border-teal-border dark:bg-teal-deep dark:text-cream dark:hover:border-terracotta dark:hover:text-terracotta"
          >
            {hero.ctaCv}
            <LuDownload size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
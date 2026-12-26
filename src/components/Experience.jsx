import { LuExternalLink, LuAward, LuBriefcase } from 'react-icons/lu';
import { useLocale } from '../context/LocaleContext';
import { content } from '../data/content';

export default function Experience() {
  const { locale } = useLocale();
  const experience = content[locale].experience;

  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-12"
    >
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-teal-deep dark:text-cream">
          {experience.title}
        </h2>
        <div className="mt-2 h-1 w-16 rounded-full bg-terracotta" />
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-5">
        {/* Kolom Kiri: Pengalaman */}
        <div className="lg:col-span-3">
          <div className="mb-6 flex items-center gap-2 text-lg font-bold text-teal-deep dark:text-cream">
            <LuBriefcase className="text-terracotta" size={20} />
            <h3>{experience.expHeading}</h3>
          </div>

          <div className="space-y-6 border-l-2 border-sand pl-6 dark:border-teal-border">
            {experience.items.map((item, index) => (
              <div key={index} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-terracotta" />
                <p className="font-mono text-xs font-medium text-terracotta">
                  {item.period}
                </p>
                <h4 className="mt-1 text-lg font-bold text-teal-deep dark:text-cream">
                  {item.role}
                </h4>
                <p className="text-sm font-medium text-teal-muted dark:text-sand">
                  {item.org}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-teal-muted dark:text-sand/90">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Kolom Kanan: Sertifikasi Ringkas */}
        <div className="lg:col-span-2">
          <div className="mb-6 flex items-center gap-2 text-lg font-bold text-teal-deep dark:text-cream">
            <LuAward className="text-terracotta" size={20} />
            <h3>{experience.certHeading}</h3>
          </div>

          <div className="space-y-4">
            {experience.certifications.map((cert, index) => (
              <div
                key={index}
                className="rounded-xl border border-sand bg-cream-soft p-4 transition-colors hover:border-terracotta dark:border-teal-border dark:bg-teal-deep dark:hover:border-terracotta"
              >
                <h4 className="text-sm font-bold leading-snug text-teal-deep dark:text-cream">
                  {cert.title}
                </h4>
                <p className="mt-1 font-mono text-xs text-teal-muted dark:text-sand">
                  {cert.issuer}, {cert.date}
                </p>

                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta transition-opacity hover:opacity-80"
                  >
                    <span>{experience.verifyLabel}</span>
                    <LuExternalLink size={14} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
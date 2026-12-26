import { useLocale } from '../context/LocaleContext';
import { content } from '../data/content';

export default function About() {
  const { locale } = useLocale();
  const about = content[locale].about;

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20"
    >
      <div className="max-w-3xl">
        <h2 className="text-3xl font-bold tracking-tight text-teal-deep dark:text-cream">
          {about.title}
        </h2>
        <div className="mt-2 h-1 w-16 rounded-full bg-terracotta" />

        <div className="mt-8 space-y-5 text-base leading-relaxed text-teal-muted sm:text-lg dark:text-sand">
          {about.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
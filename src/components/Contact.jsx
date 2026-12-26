import { LuMail, LuGithub, LuLinkedin } from 'react-icons/lu';
import { useLocale } from '../context/LocaleContext';
import { content } from '../data/content';

export default function Contact() {
  const { locale } = useLocale();
  const contact = content[locale].contact;

  const socialLinks = [
    {
      label: 'Email',
      href: 'mailto:fachryakbarpe@gmail.com',
      icon: LuMail,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/fachryedies/',
      icon: LuLinkedin,
    },
    {
      label: 'GitHub',
      href: 'https://github.com/Fachryakbarpe',
      icon: LuGithub,
    },
  ];

  return (
    <footer
      id="contact"
      className="border-t border-sand/60 bg-cream-soft/50 dark:border-teal-border/60 dark:bg-teal-deep/40"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-teal-deep dark:text-cream">
          {contact.title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-teal-muted dark:text-sand">
          {contact.text}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={label === 'Email' ? undefined : '_blank'}
              rel={label === 'Email' ? undefined : 'noopener noreferrer'}
              className="inline-flex items-center gap-2 rounded-lg border border-sand bg-cream px-5 py-2.5 text-sm font-semibold text-teal-deep transition-colors hover:border-terracotta hover:text-terracotta dark:border-teal-border dark:bg-teal-dark dark:text-cream dark:hover:border-terracotta dark:hover:text-terracotta"
            >
              <Icon size={18} />
              <span>{label}</span>
            </a>
          ))}
        </div>

        <p className="mt-16 font-mono text-xs text-teal-muted/80 dark:text-sand/70">
          {contact.copyright} &copy; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
import { useState } from 'react';
import { LuSun, LuMoon, LuMenu, LuX } from 'react-icons/lu';
import { useTheme } from '../context/ThemeContext';
import { useLocale } from '../context/LocaleContext';
import { content } from '../data/content';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale } = useLocale();
  const [isOpen, setIsOpen] = useState(false);

  // State untuk efek sliding pill
  const [pillStyle, setPillStyle] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const nav = content[locale].nav;

  const navLinks = [
    { href: '#about', label: nav.about },
    { href: '#projects', label: nav.projects },
    { href: '#tech-stack', label: nav.techStack },
    { href: '#experience', label: nav.experience },
  ];

  const handleMouseEnter = (e) => {
    const { offsetLeft, offsetWidth } = e.currentTarget;
    setPillStyle({
      left: offsetLeft,
      width: offsetWidth,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setPillStyle((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <header className="sticky top-0 z-50 border-b border-sand/60 bg-cream/85 backdrop-blur-md transition-colors duration-300 dark:border-teal-border/60 dark:bg-teal-dark/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo / Nama */}
        <a
          href="#"
          className="text-lg font-bold tracking-tight text-teal-deep transition-colors hover:text-terracotta dark:text-cream dark:hover:text-terracotta"
        >
          Fachry<span className="text-terracotta">.</span>
        </a>

        {/* Menu Desktop dengan Sliding Pill */}
        <nav
          onMouseLeave={handleMouseLeave}
          className="relative hidden items-center gap-1 md:flex"
        >
          {/* Elemen Pill yang Meluncur */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 rounded-lg bg-sand/45 transition-all duration-300 ease-out dark:bg-teal-deep"
            style={{
              left: `${pillStyle.left}px`,
              width: `${pillStyle.width}px`,
              opacity: pillStyle.opacity,
            }}
          />

          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onMouseEnter={handleMouseEnter}
              className="relative z-10 rounded-lg px-4 py-2 text-sm font-medium text-teal-muted transition-colors duration-200 hover:text-teal-deep dark:text-sand dark:hover:text-cream"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Aksi Kanan (Theme, Locale, Contact) */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="rounded-lg border border-sand p-2 text-teal-deep transition-colors hover:bg-cream-soft dark:border-teal-border dark:text-cream dark:hover:bg-teal-deep"
          >
            {theme === 'dark' ? <LuSun size={18} /> : <LuMoon size={18} />}
          </button>

          <button
            onClick={toggleLocale}
            aria-label="Toggle Language"
            className="rounded-lg border border-sand px-3 py-1.5 font-mono text-xs font-medium uppercase text-teal-deep transition-colors hover:bg-cream-soft dark:border-teal-border dark:text-cream dark:hover:bg-teal-deep"
          >
            {locale}
          </button>

          <div className="mx-1 h-5 w-px bg-sand dark:bg-teal-border" />

          <a
            href="#contact"
            className="rounded-lg bg-terracotta px-4 py-2 text-sm font-semibold text-cream transition-colors hover:bg-terracotta-hover dark:text-teal-dark"
          >
            {nav.contact}
          </a>
        </div>

        {/* Tombol Menu Mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="rounded-lg border border-sand p-2 text-teal-deep dark:border-teal-border dark:text-cream"
          >
            {theme === 'dark' ? <LuSun size={18} /> : <LuMoon size={18} />}
          </button>
          <button
            onClick={toggleLocale}
            aria-label="Toggle Language"
            className="rounded-lg border border-sand px-2.5 py-1.5 font-mono text-xs font-medium uppercase text-teal-deep dark:border-teal-border dark:text-cream"
          >
            {locale}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            className="rounded-lg p-2 text-teal-deep dark:text-cream"
          >
            {isOpen ? <LuX size={22} /> : <LuMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Dropdown Menu Mobile */}
      {isOpen && (
        <div className="border-t border-sand/60 bg-cream px-6 py-4 dark:border-teal-border/60 dark:bg-teal-dark md:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-teal-muted hover:text-teal-deep dark:text-sand dark:hover:text-cream"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-block w-full rounded-lg bg-terracotta px-4 py-2.5 text-center text-sm font-semibold text-cream dark:text-teal-dark"
            >
              {nav.contact}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
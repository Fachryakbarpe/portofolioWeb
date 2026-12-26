import { useState } from 'react';
import {
  LuExternalLink,
  LuAward,
  LuBriefcase,
  LuChevronLeft,
  LuChevronRight,
} from 'react-icons/lu';
import { useLocale } from '../context/LocaleContext';
import { content } from '../data/content';

const EXPERIENCES_PER_PAGE = 3;
const CERTS_PER_PAGE = 2;

function Pagination({ currentPage, totalPages, onPageChange, labels }) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label={`${labels.pageLabel} ${currentPage} / ${totalPages}`}
      className="mt-6 flex items-center justify-between border-t border-sand/60 pt-4 dark:border-teal-border/60"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label={labels.prevLabel}
        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-sand bg-cream-soft text-teal-deep transition-colors hover:border-terracotta hover:text-terracotta disabled:cursor-not-allowed disabled:opacity-40 dark:border-teal-border dark:bg-teal-deep dark:text-cream dark:hover:border-terracotta dark:hover:text-terracotta"
      >
        <LuChevronLeft size={16} />
      </button>

      <div className="flex items-center gap-1.5">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
          const isActive = page === currentPage;
          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={`${labels.pageLabel} ${page}`}
              className={`inline-flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-lg border px-2 font-mono text-xs font-semibold transition-colors ${
                isActive
                  ? 'border-terracotta bg-terracotta text-cream-soft'
                  : 'border-sand bg-cream-soft text-teal-deep hover:border-terracotta hover:text-terracotta dark:border-teal-border dark:bg-teal-deep dark:text-cream dark:hover:border-terracotta dark:hover:text-terracotta'
              }`}
            >
              {page}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label={labels.nextLabel}
        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-sand bg-cream-soft text-teal-deep transition-colors hover:border-terracotta hover:text-terracotta disabled:cursor-not-allowed disabled:opacity-40 dark:border-teal-border dark:bg-teal-deep dark:text-cream dark:hover:border-terracotta dark:hover:text-terracotta"
      >
        <LuChevronRight size={16} />
      </button>
    </nav>
  );
}

export default function Experience() {
  const { locale } = useLocale();
  const experience = content[locale].experience;

  const [expPage, setExpPage] = useState(1);
  const [certPage, setCertPage] = useState(1);

  const totalExpPages = Math.max(
    1,
    Math.ceil(experience.items.length / EXPERIENCES_PER_PAGE)
  );
  const safeExpPage = Math.min(expPage, totalExpPages);
  const paginatedItems = experience.items.slice(
    (safeExpPage - 1) * EXPERIENCES_PER_PAGE,
    safeExpPage * EXPERIENCES_PER_PAGE
  );

  const totalCertPages = Math.max(
    1,
    Math.ceil(experience.certifications.length / CERTS_PER_PAGE)
  );
  const safeCertPage = Math.min(certPage, totalCertPages);
  const paginatedCerts = experience.certifications.slice(
    (safeCertPage - 1) * CERTS_PER_PAGE,
    safeCertPage * CERTS_PER_PAGE
  );

  const paginationLabels = {
    prevLabel: experience.prevLabel,
    nextLabel: experience.nextLabel,
    pageLabel: experience.pageLabel,
  };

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
        <div className="flex flex-col lg:col-span-3">
          <div className="mb-6 flex items-center gap-2 text-lg font-bold text-teal-deep dark:text-cream">
            <LuBriefcase className="text-terracotta" size={20} />
            <h3>{experience.expHeading}</h3>
          </div>

          <div className="space-y-6 border-l-2 border-sand pl-6 dark:border-teal-border">
            {paginatedItems.map((item, index) => (
              <div key={`${item.role}-${index}`} className="relative">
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

          <Pagination
            currentPage={safeExpPage}
            totalPages={totalExpPages}
            onPageChange={setExpPage}
            labels={paginationLabels}
          />
        </div>

        {/* Kolom Kanan: Sertifikasi Ringkas */}
        <div className="flex flex-col lg:col-span-2">
          <div className="mb-6 flex items-center gap-2 text-lg font-bold text-teal-deep dark:text-cream">
            <LuAward className="text-terracotta" size={20} />
            <h3>{experience.certHeading}</h3>
          </div>

          <div className="space-y-4">
            {paginatedCerts.map((cert, index) => (
              <div
                key={`${cert.title}-${index}`}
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

          <Pagination
            currentPage={safeCertPage}
            totalPages={totalCertPages}
            onPageChange={setCertPage}
            labels={paginationLabels}
          />
        </div>
      </div>
    </section>
  );
}
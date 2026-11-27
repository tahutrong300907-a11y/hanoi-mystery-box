import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { assetUrl } from '@/lib/utils';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  backgroundImage?: string;
  actions?: ReactNode;
  compact?: boolean;
}

export function PageBanner({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  backgroundImage = '/images/hero-hanoi.jpg',
  actions,
  compact = false,
}: PageBannerProps) {
  return (
    <section
      className={`relative overflow-hidden bg-charcoal-800 ${
        compact ? 'py-10 lg:py-14' : 'py-14 lg:py-20'
      }`}
    >
      {/* Background artwork + gradient overlay */}
      <img
        src={assetUrl(backgroundImage)}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-35 animate-ken-burns"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal-900/90 via-deep-red-900/80 to-charcoal-900/90" />
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='48' height='48' viewBox='0 0 48 48' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23D4A843' stroke-opacity='0.25' stroke-width='1'%3E%3Cpath d='M24 4v40M4 24h40'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-cream-300 mb-5"
          >
            {breadcrumbs.map((item, idx) => (
              <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-cream-400/70" />}
                {item.href ? (
                  <Link href={item.href} className="hover:text-golden-200 transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-white font-medium">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="max-w-3xl animate-slide-up">
          {eyebrow && (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-golden-500/15 border border-golden-400/40 text-golden-200 text-xs font-semibold uppercase tracking-widest mb-4">
              {eyebrow}
            </span>
          )}
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 sm:mt-4 text-cream-200 text-base sm:text-lg leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
          {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  );
}

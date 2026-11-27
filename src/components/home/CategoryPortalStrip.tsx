import Link from 'next/link';
import {
  Landmark,
  Building2,
  Crown,
  Hammer,
  TreePine,
  GalleryHorizontalEnd,
  UtensilsCrossed,
  ArrowRight,
} from 'lucide-react';
import { LOCATION_CATEGORIES } from '@/constants';
import { INITIAL_LANDMARKS } from '@/data/hanoi-data';
import { FadeIn, StaggerGroup, StaggerItem } from '@/components/ui/MotionPrimitives';

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Landmark,
  Building2,
  Crown,
  Hammer,
  TreePine,
  GalleryHorizontalEnd,
  UtensilsCrossed,
};

export function CategoryPortalStrip() {
  return (
    <section className="py-12 lg:py-16 bg-cream-50 border-b border-cream-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-golden-600 font-semibold text-xs tracking-widest uppercase">
              Cổng khám phá Hà Nội
            </span>
            <h2 className="mt-1.5 font-heading text-2xl sm:text-3xl font-bold text-charcoal-600">
              Danh mục điểm đến di sản
            </h2>
          </div>
          <Link
            href="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-deep-red-500 hover:text-deep-red-600 transition-colors group"
          >
            Xem toàn bộ danh mục
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </FadeIn>

        <StaggerGroup
          staggerDelay={0.06}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 sm:gap-4"
        >
          {LOCATION_CATEGORIES.map((cat) => {
            const Icon = categoryIcons[cat.icon] || Landmark;
            const count = INITIAL_LANDMARKS.filter(
              (loc) => loc.categorySlug === cat.slug
            ).length;

            return (
              <StaggerItem key={cat.slug}>
                <Link
                  href={`/explore?category=${cat.slug}`}
                  className="group h-full p-4 rounded-2xl bg-white border border-cream-200 hover:border-deep-red-200 hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center"
                >
                  <div className="w-12 h-12 rounded-xl bg-deep-red-50 text-deep-red-500 flex items-center justify-center group-hover:bg-deep-red-500 group-hover:text-white group-hover:scale-110 transition-all duration-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="mt-3 font-heading font-semibold text-xs sm:text-sm text-charcoal-600 group-hover:text-deep-red-600 transition-colors line-clamp-2">
                    {cat.name}
                  </p>
                  <span className="mt-1 text-[11px] text-charcoal-300">
                    {count} điểm đến
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { INITIAL_LANDMARKS } from '@/data/hanoi-data';
import { LocationCard } from '@/components/explore/LocationCard';

export function FeaturedLocations() {
  const featured = INITIAL_LANDMARKS.slice(0, 6);

  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-golden-600 font-semibold text-xs tracking-widest uppercase">
              Điểm đến tiêu biểu
            </span>
            <h2 className="mt-2 section-heading">Những địa danh nổi bật</h2>
            <p className="section-subheading">
              Khám phá các di tích lịch sử, kiến trúc Đông Dương, làng nghề và không gian văn hóa đặc sắc
            </p>
          </div>
          <Link
            href="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-deep-red-500 hover:text-deep-red-600 transition-colors shrink-0"
          >
            Xem tất cả {INITIAL_LANDMARKS.length} địa danh
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((loc) => (
            <LocationCard key={loc.slug} location={loc} viewMode="grid" />
          ))}
        </div>
      </div>
    </section>
  );
}

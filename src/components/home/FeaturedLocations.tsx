import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { INITIAL_LANDMARKS } from '@/data/hanoi-data';
import { LocationCard } from '@/components/explore/LocationCard';
import { FadeIn, StaggerGroup, StaggerItem } from '@/components/ui/MotionPrimitives';

export function FeaturedLocations() {
  const featured = INITIAL_LANDMARKS.filter((l) => l.is_featured).slice(0, 9);

  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-golden-600 font-semibold text-xs tracking-widest uppercase">
              Điểm đến tiêu biểu
            </span>
            <h2 className="mt-2 section-heading">Những địa danh nổi tiếng Hà Nội</h2>
            <p className="section-subheading">
              Khám phá Lăng Bác, Hồ Gươm, Chùa Một Cột, Nhà hát Lớn, Hoàng thành và những di sản biểu tượng của Thủ đô
            </p>
          </div>
          <Link
            href="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-deep-red-500 hover:text-deep-red-600 transition-colors shrink-0 group"
          >
            Xem tất cả {INITIAL_LANDMARKS.length} địa danh
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </FadeIn>

        <StaggerGroup staggerDelay={0.07} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((loc) => (
            <StaggerItem key={loc.slug} className="h-full">
              <LocationCard location={loc} viewMode="grid" />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

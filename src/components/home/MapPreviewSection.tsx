import Link from 'next/link';
import { Map as MapIcon, Compass, Navigation, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { INITIAL_LANDMARKS } from '@/data/hanoi-data';
import { FadeIn } from '@/components/ui/MotionPrimitives';

export function MapPreviewSection() {
  const highlights = INITIAL_LANDMARKS.slice(0, 4);

  return (
    <section className="py-20 lg:py-24 bg-cream-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="rounded-3xl bg-white border border-cream-200 shadow-sm overflow-hidden grid lg:grid-cols-12">
          {/* Left info */}
          <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-golden-600">
              <Compass className="h-4 w-4" />
              Bản đồ số di sản
            </span>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-bold text-charcoal-600 leading-tight">
              Định vị mọi điểm đến Hà Nội trên một bản đồ
            </h2>
            <p className="mt-4 text-charcoal-400 text-sm sm:text-base leading-relaxed">
              Tra cứu tọa độ chuẩn xác từng cổng di tích, giờ mở cửa, giá vé và lọc theo
              7 nhóm trải nghiệm từ Phố Cổ, Hoàng thành Thăng Long đến làng gốm Bát Tràng.
            </p>

            <div className="mt-6 space-y-2.5">
              {highlights.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/map?lat=${loc.latitude}&lng=${loc.longitude}&slug=${loc.slug}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-cream-50 border border-cream-200 hover:border-deep-red-200 hover:bg-deep-red-50/40 transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <MapPin className="h-4 w-4 text-deep-red-500 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-charcoal-600 group-hover:text-deep-red-600 truncate">
                        {loc.name}
                      </p>
                      <p className="text-xs text-charcoal-400 truncate">
                        {loc.district} · {loc.admissionFee}
                      </p>
                    </div>
                  </div>
                  <Navigation className="h-4 w-4 text-charcoal-300 group-hover:text-deep-red-500 shrink-0 ml-2" />
                </Link>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/map">
                <Button variant="primary" size="lg" iconLeft={<MapIcon className="h-5 w-5" />}>
                  Mở bản đồ tương tác
                </Button>
              </Link>
              <Link href="/explore">
                <Button variant="outline" size="lg">
                  Thư viện địa danh
                </Button>
              </Link>
            </div>
          </div>

          {/* Right visual collage */}
          <div className="lg:col-span-7 bg-gradient-to-br from-charcoal-700 via-charcoal-800 to-deep-red-900 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="grid grid-cols-2 gap-4 relative z-10">
              {highlights.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/explore/${loc.slug}`}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 shadow-lg"
                >
                  {loc.cover_image && (
                    <img
                      src={loc.cover_image}
                      alt={loc.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] uppercase tracking-wider text-golden-300 font-semibold">
                      {loc.district}
                    </span>
                    <p className="font-heading font-bold text-sm sm:text-base leading-snug">
                      {loc.name}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between text-xs text-cream-300 relative z-10 pt-4 border-t border-white/10">
              <span>{INITIAL_LANDMARKS.length} địa danh đã xác minh tọa độ OpenStreetMap</span>
              <span className="text-golden-300 font-medium">Cập nhật liên tục</span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  MapPin,
  Clock,
  Ticket,
  ChevronRight,
  Puzzle,
  ArrowLeft,
  Bus,
  Sparkles,
  CheckCircle2,
  Compass,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { INITIAL_LANDMARKS, INITIAL_ROUTES } from '@/data/hanoi-data';
import { assetUrl } from '@/lib/utils';
import {
  LocationMiniMap,
  LocationShareButton,
} from '@/components/explore/LocationDetailActions';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return INITIAL_LANDMARKS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = INITIAL_LANDMARKS.find((l) => l.slug === slug);
  if (!location) return { title: 'Không tìm thấy địa danh' };
  return {
    title: `${location.name} – Khám phá Hà Nội`,
    description: location.description,
  };
}

export default async function LocationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const location = INITIAL_LANDMARKS.find((l) => l.slug === slug);

  if (!location) {
    notFound();
  }

  const relatedLocations = location.relatedSlugs
    .map((s) => INITIAL_LANDMARKS.find((l) => l.slug === s))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const routesThroughHere = INITIAL_ROUTES.filter((r) =>
    r.locationSlugs.includes(location.slug)
  );

  return (
    <div className="pt-16 lg:pt-20 overflow-x-clip">
      {/* Hero */}
      <section className={`relative bg-gradient-to-br ${location.color} py-16 lg:py-24 overflow-hidden`}>
        {location.cover_image && (
          <img
            src={assetUrl(location.cover_image)}
            alt={location.name}
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/55 to-charcoal-900/45" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-cream-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Trang chủ</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/explore" className="hover:text-white transition-colors">Khám phá</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href={`/explore?category=${location.categorySlug}`}
              className="hover:text-white transition-colors"
            >
              {location.categoryName}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white font-medium">{location.name}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <Badge variant="golden" size="sm">{location.categoryName}</Badge>
            {location.district && (
              <span className="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-xs text-cream-100">
                Quận {location.district}
              </span>
            )}
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
            {location.name}
          </h1>
          <div className="mt-4 flex items-center gap-2 text-cream-200">
            <MapPin className="h-5 w-5 text-golden-300 shrink-0" />
            <span className="text-base sm:text-lg">{location.address}</span>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={`/map?lat=${location.latitude}&lng=${location.longitude}&slug=${location.slug}`}>
              <Button variant="golden" size="md">
                Xem vị trí trên bản đồ
              </Button>
            </Link>
            <Link href="/play?code=HMB-DEMO-2024">
              <Button
                variant="outline"
                size="md"
                className="border-white/40 text-white hover:bg-white/15 hover:text-white"
              >
                Thử thách giải mã
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Practical Visitor Quick Strip (HanoiGo style) */}
      <section className="bg-white border-b border-cream-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid sm:grid-cols-3 gap-4 text-sm">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-cream-50 border border-cream-200">
              <Clock className="h-5 w-5 text-golden-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-charcoal-600 text-xs uppercase tracking-wider">Giờ mở cửa</p>
                <p className="text-charcoal-500 mt-0.5">{location.openingHours}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-xl bg-cream-50 border border-cream-200">
              <Ticket className="h-5 w-5 text-deep-red-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-charcoal-600 text-xs uppercase tracking-wider">Giá vé tham khảo</p>
                <p className="text-charcoal-500 mt-0.5">{location.admissionFee}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-xl bg-cream-50 border border-cream-200">
              <Bus className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-charcoal-600 text-xs uppercase tracking-wider">Di chuyển gợi ý</p>
                <p className="text-charcoal-500 mt-0.5 line-clamp-2">{location.transportInfo}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 lg:py-16 bg-cream-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-12">
            <div className="lg:col-span-2 space-y-10 min-w-0">
              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-cream-200 shadow-sm space-y-8">
                <div>
                  <h2 className="font-heading text-2xl font-bold text-charcoal-600 mb-3">Tổng quan</h2>
                  <p className="text-charcoal-500 leading-relaxed text-base sm:text-lg">{location.description}</p>
                </div>

                <div>
                  <h2 className="font-heading text-2xl font-bold text-charcoal-600 mb-3">Lịch sử &amp; Di sản văn hóa</h2>
                  <p className="text-charcoal-500 leading-relaxed">{location.history}</p>
                </div>

                {location.highlights && location.highlights.length > 0 && (
                  <div>
                    <h3 className="font-heading text-lg font-bold text-charcoal-600 mb-3 flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-golden-500" />
                      Điểm nhấn không thể bỏ qua
                    </h3>
                    <div className="grid sm:grid-cols-3 gap-3">
                      {location.highlights.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2 p-3.5 rounded-xl bg-cream-50 border border-cream-200 text-sm text-charcoal-600 font-medium"
                        >
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-900">
                  <strong>Mẹo tham quan:</strong> {location.visitorTips}
                </div>
              </div>

              {/* Gallery */}
              <div>
                <h2 className="font-heading text-2xl font-bold text-charcoal-600 mb-4">Thư viện hình ảnh</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {location.gallery.map((imgUrl, idx) => (
                    <div key={`${imgUrl}-${idx}`} className="aspect-[4/3] rounded-xl overflow-hidden border border-cream-200 shadow-sm bg-white">
                      <img
                        src={assetUrl(imgUrl)}
                        alt={`${location.name} - hình ảnh ${idx + 1}`}
                        className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Map */}
              <div>
                <h2 className="font-heading text-2xl font-bold text-charcoal-600 mb-4">Vị trí trên bản đồ</h2>
                <LocationMiniMap
                  slug={location.slug}
                  lat={location.latitude}
                  lng={location.longitude}
                />
              </div>

              {/* Puzzle teaser */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-deep-red-50 to-golden-50 border border-deep-red-100">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-deep-red-100 flex items-center justify-center">
                    <Puzzle className="h-7 w-7 text-deep-red-500" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-charcoal-600">
                      Câu đố Mystery Box về {location.name}
                    </h3>
                    <p className="mt-1 text-charcoal-400 text-sm">
                      Thử thách kiến thức của bạn với chuỗi câu đố gắn liền với địa danh này.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Link href="/play?code=HMB-DEMO-2024">
                        <Button variant="primary" size="sm">
                          Bắt đầu thử thách
                        </Button>
                      </Link>
                      <Link href="/box">
                        <Button variant="outline" size="sm">
                          Mua Mystery Box
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {routesThroughHere.length > 0 && (
                <div className="p-6 rounded-2xl bg-white border border-cream-200 shadow-sm">
                  <h3 className="font-heading text-lg font-bold text-charcoal-600 mb-4 flex items-center gap-2">
                    <Compass className="h-5 w-5 text-deep-red-500" />
                    Hành trình đi qua
                  </h3>
                  <div className="space-y-3">
                    {routesThroughHere.map((r) => (
                      <Link
                        key={r.slug}
                        href={`/explore?route=${r.slug}`}
                        className="block p-3.5 rounded-xl bg-cream-50 border border-cream-200 hover:border-deep-red-200 transition-colors"
                      >
                        <p className="font-heading font-semibold text-sm text-charcoal-600">{r.name}</p>
                        <p className="text-xs text-charcoal-400 mt-0.5">
                          {r.estimated_time} · {r.locationCount} địa danh
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-6 rounded-2xl bg-white border border-cream-200 shadow-sm">
                <h3 className="font-heading text-lg font-bold text-charcoal-600 mb-3">Chia sẻ địa danh</h3>
                <LocationShareButton name={location.name} />
              </div>

              {relatedLocations.length > 0 && (
                <div className="p-6 rounded-2xl bg-white border border-cream-200 shadow-sm">
                  <h3 className="font-heading text-lg font-bold text-charcoal-600 mb-4">Địa điểm gợi ý lân cận</h3>
                  <div className="space-y-3">
                    {relatedLocations.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/explore/${rel.slug}`}
                        className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-cream-50 transition-colors group"
                      >
                        {rel.cover_image ? (
                          <img
                            src={assetUrl(rel.cover_image)}
                            alt={rel.name}
                            className="w-12 h-12 rounded-lg object-cover shrink-0"
                          />
                        ) : (
                          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${rel.color} flex-shrink-0`} />
                        )}
                        <div className="min-w-0">
                          <p className="font-medium text-charcoal-600 text-sm group-hover:text-deep-red-500 transition-colors truncate">
                            {rel.name}
                          </p>
                          <p className="text-charcoal-300 text-xs truncate">{rel.categoryName}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <Link
                href="/explore"
                className="flex items-center gap-2 text-deep-red-500 font-medium hover:underline text-sm"
              >
                <ArrowLeft className="h-4 w-4" />
                Quay lại danh sách địa danh
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

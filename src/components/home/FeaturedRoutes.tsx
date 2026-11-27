import Link from 'next/link';
import { Clock, MapPin, KeyRound } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { INITIAL_ROUTES } from '@/data/hanoi-data';
import { FadeIn, StaggerGroup, StaggerItem } from '@/components/ui/MotionPrimitives';

const difficultyLabels = { easy: 'Dễ', medium: 'Trung bình', hard: 'Khó' };
const difficultyColors = { easy: 'success' as const, medium: 'warning' as const, hard: 'danger' as const };

export function FeaturedRoutes() {
  return (
    <section className="py-20 lg:py-28 bg-cream-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-14">
          <span className="text-golden-500 font-medium text-sm tracking-widest uppercase">Hành trình</span>
          <h2 className="mt-3 section-heading">Các hành trình khám phá</h2>
          <p className="section-subheading mx-auto">
            Chọn hành trình phù hợp và bắt đầu cuộc phiêu lưu khám phá Hà Nội
          </p>
        </FadeIn>

        <StaggerGroup staggerDelay={0.1} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INITIAL_ROUTES.map((route) => (
            <StaggerItem key={route.slug} className="h-full">
              <div className="h-full rounded-2xl bg-white border border-cream-300 overflow-hidden card-hover flex flex-col">
              <Link href={`/explore?route=${route.slug}`} className="block relative h-48 overflow-hidden bg-charcoal-800">
                {route.cover_image ? (
                  <img
                    src={route.cover_image}
                    alt={route.name}
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className={`h-full w-full bg-gradient-to-br ${route.color}`} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-charcoal-900/20 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="text-white font-heading text-xl font-bold">{route.name}</p>
                </div>
              </Link>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge variant={difficultyColors[route.difficulty]} size="sm">
                    {difficultyLabels[route.difficulty]}
                  </Badge>
                  <span className="text-xs font-mono text-charcoal-400 bg-cream-100 px-2 py-0.5 rounded">
                    Mã thử: {route.activationCodeHint}
                  </span>
                </div>
                <p className="text-charcoal-400 text-sm leading-relaxed flex-1">
                  {route.description}
                </p>
                <div className="mt-4 pt-4 border-t border-cream-100 flex items-center justify-between text-sm text-charcoal-400">
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-golden-500" />
                    {route.estimated_time}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-deep-red-500" />
                    {route.locationCount} địa danh
                  </span>
                </div>
                <div className="mt-4 flex gap-2">
                  <Link
                    href={`/explore?route=${route.slug}`}
                    className="flex-1 text-center py-2 rounded-lg border border-cream-300 text-xs font-medium text-charcoal-600 hover:bg-cream-50 transition-colors"
                  >
                    Xem lộ trình
                  </Link>
                  <Link
                    href={`/play?code=${route.activationCodeHint}`}
                    className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-lg bg-deep-red-500 text-xs font-medium text-white hover:bg-deep-red-600 transition-colors"
                  >
                    <KeyRound className="h-3.5 w-3.5" />
                    Chơi thử
                  </Link>
                </div>
              </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

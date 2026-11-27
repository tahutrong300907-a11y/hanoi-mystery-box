import Link from 'next/link';
import { Clock, MapPin, Navigation } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { assetUrl, cn } from '@/lib/utils';

interface LocationCardProps {
  location: {
    slug: string;
    name: string;
    categoryName: string;
    district?: string | null;
    address: string;
    description: string;
    shortDesc?: string;
    openingHours?: string;
    admissionFee?: string;
    cover_image?: string | null;
    color: string;
    is_featured?: boolean;
    latitude?: number;
    longitude?: number;
  };
  viewMode?: 'grid' | 'list';
}

export function LocationCard({ location, viewMode = 'grid' }: LocationCardProps) {
  const mapHref =
    location.latitude && location.longitude
      ? `/map?lat=${location.latitude}&lng=${location.longitude}&slug=${location.slug}`
      : `/map?slug=${location.slug}`;

  if (viewMode === 'list') {
    return (
      <div className="min-w-0 rounded-2xl bg-white border border-cream-200 overflow-hidden card-hover flex flex-col sm:flex-row">
        <Link
          href={`/explore/${location.slug}`}
          className={cn(
            'sm:w-64 h-48 sm:h-auto relative overflow-hidden shrink-0 bg-gradient-to-br block group',
            location.color
          )}
        >
          {location.cover_image && (
            <img
              src={assetUrl(location.cover_image)}
              alt={location.name}
              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/55 to-transparent" />
          {location.is_featured && (
            <div className="absolute top-3 left-3">
              <Badge variant="danger" size="sm">Nổi bật</Badge>
            </div>
          )}
        </Link>

        <div className="p-5 flex-1 min-w-0 flex flex-col justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge variant="golden" size="sm">{location.categoryName}</Badge>
              {location.district && (
                <span className="text-[11px] font-medium text-charcoal-400 bg-cream-100 px-2 py-0.5 rounded-full">
                  {location.district}
                </span>
              )}
            </div>
            <Link href={`/explore/${location.slug}`} className="group block">
              <h3 className="font-heading text-xl font-bold text-charcoal-600 group-hover:text-deep-red-500 transition-colors">
                {location.name}
              </h3>
            </Link>
            <div className="flex items-center gap-1.5 mt-1.5 text-charcoal-400 text-sm min-w-0">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-deep-red-500" />
              <span className="truncate">{location.address}</span>
            </div>
            <p className="mt-2.5 text-charcoal-400 text-sm line-clamp-2">
              {location.shortDesc || location.description}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-cream-100 flex flex-wrap items-center justify-between gap-2">
            <Link
              href={`/explore/${location.slug}`}
              className="text-deep-red-500 text-sm font-medium hover:underline"
            >
              Khám phá chi tiết →
            </Link>
            <Link
              href={mapHref}
              className="inline-flex items-center gap-1 text-xs font-medium text-charcoal-500 hover:text-deep-red-500 transition-colors"
            >
              <Navigation className="h-3.5 w-3.5" />
              Xem bản đồ
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-w-0 h-full rounded-2xl bg-white border border-cream-200 overflow-hidden card-hover flex flex-col">
      <Link
        href={`/explore/${location.slug}`}
        className={cn('h-48 bg-gradient-to-br relative overflow-hidden block group', location.color)}
      >
        {location.cover_image && (
          <img
            src={assetUrl(location.cover_image)}
            alt={location.name}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/75 via-charcoal-900/20 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-1.5">
          <Badge variant="golden" size="sm">{location.categoryName}</Badge>
        </div>
        {location.is_featured && (
          <div className="absolute top-3 right-3">
            <Badge variant="danger" size="sm">Nổi bật</Badge>
          </div>
        )}
        {location.district && (
          <div className="absolute top-3 left-3">
            <span className="px-2 py-0.5 rounded-full bg-charcoal-900/65 backdrop-blur-sm text-[10px] font-medium text-cream-100">
              {location.district}
            </span>
          </div>
        )}
      </Link>

      <div className="p-5 flex-1 min-w-0 flex flex-col">
        <Link href={`/explore/${location.slug}`} className="group block">
          <h3 className="font-heading text-lg font-bold text-charcoal-600 group-hover:text-deep-red-500 transition-colors line-clamp-1">
            {location.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1.5 mt-2 text-charcoal-400 text-xs min-w-0">
          <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-deep-red-500" />
          <span className="truncate">{location.address}</span>
        </div>
        <p className="mt-2.5 text-charcoal-400 text-sm line-clamp-2 flex-1 leading-relaxed">
          {location.shortDesc || location.description}
        </p>

        {location.openingHours && (
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-charcoal-400 min-w-0">
            <Clock className="h-3 w-3 shrink-0 text-golden-600" />
            <span className="truncate">{location.openingHours}</span>
          </div>
        )}

        <div className="mt-4 pt-3 border-t border-cream-100 flex items-center justify-between gap-2">
          <Link
            href={`/explore/${location.slug}`}
            className="text-deep-red-500 text-sm font-medium hover:underline"
          >
            Xem chi tiết →
          </Link>
          <Link
            href={mapHref}
            className="inline-flex items-center gap-1 text-xs font-medium text-charcoal-400 hover:text-deep-red-500 transition-colors shrink-0"
          >
            <Navigation className="h-3.5 w-3.5" />
            Bản đồ
          </Link>
        </div>
      </div>
    </div>
  );
}

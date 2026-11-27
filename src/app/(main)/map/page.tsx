'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Search,
  MapPin,
  Filter,
  ExternalLink,
  LocateFixed,
  X,
  Clock,
  Ticket,
  Navigation,
} from 'lucide-react';
import DynamicMap from '@/components/map/DynamicMap';
import { LOCATION_CATEGORIES } from '@/constants';
import { INITIAL_LANDMARKS } from '@/data/hanoi-data';
import { useToast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';

function MapPageContent() {
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get('slug') || undefined;
  const latParam = searchParams.get('lat');
  const lngParam = searchParams.get('lng');
  const { addToast } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [focusSlug, setFocusSlug] = useState<string | undefined>(initialSlug);
  const [customCenter, setCustomCenter] = useState<[number, number] | undefined>(
    latParam && lngParam && !Number.isNaN(Number(latParam)) && !Number.isNaN(Number(lngParam))
      ? [Number(latParam), Number(lngParam)]
      : undefined
  );

  useEffect(() => {
    document.title = 'Bản đồ di tích Hà Nội | Hanoi Mystery Box';
  }, []);

  const toggleCategory = (slug: string) => {
    setSelectedCategories((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const filteredList = useMemo(() => {
    return INITIAL_LANDMARKS.filter((loc) => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(loc.categorySlug)) {
        return false;
      }
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (
          !loc.name.toLowerCase().includes(query) &&
          !loc.address.toLowerCase().includes(query) &&
          !loc.shortDesc.toLowerCase().includes(query)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [selectedCategories, searchQuery]);

  const selectedLocation = useMemo(
    () => INITIAL_LANDMARKS.find((l) => l.slug === focusSlug) || null,
    [focusSlug]
  );

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      addToast({
        variant: 'warning',
        title: 'Thiết bị không hỗ trợ GPS',
        description: 'Hiển thị bản đồ khu vực trung tâm Hà Nội.',
      });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setFocusSlug(undefined);
        setCustomCenter([pos.coords.latitude, pos.coords.longitude]);
        addToast({
          variant: 'success',
          title: 'Đã định vị vị trí của bạn',
        });
      },
      () => {
        setFocusSlug('ho-hoan-kiem');
        addToast({
          variant: 'info',
          title: 'Chưa cấp quyền vị trí',
          description: 'Đã đưa bản đồ về trung tâm Hồ Hoàn Kiếm.',
        });
      }
    );
  };

  const SidebarContent = (
    <>
      <div className="p-4 border-b border-cream-200 flex items-center justify-between lg:hidden">
        <span className="font-heading font-bold text-charcoal-600">Bộ lọc &amp; Địa điểm</span>
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(false)}
          className="p-1.5 rounded-lg text-charcoal-400 hover:bg-cream-100"
          aria-label="Đóng danh sách"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="p-4 border-b border-cream-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal-300" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm địa điểm..."
            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-cream-300 bg-cream-50 text-sm text-charcoal-600 placeholder:text-charcoal-300 focus:outline-none focus:ring-2 focus:ring-deep-red-200"
          />
        </div>
      </div>

      <div className="p-4 border-b border-cream-200">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-heading font-semibold text-charcoal-600 text-sm">Danh mục</h3>
          {selectedCategories.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedCategories([])}
              className="text-xs text-deep-red-500 hover:underline"
            >
              Xóa lọc
            </button>
          )}
        </div>
        <div className="space-y-2">
          {LOCATION_CATEGORIES.map((cat) => (
            <label key={cat.slug} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat.slug)}
                onChange={() => toggleCategory(cat.slug)}
                className="h-4 w-4 rounded border-cream-300 text-deep-red-500 focus:ring-deep-red-200"
              />
              <span className="text-sm text-charcoal-500">{cat.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-heading font-semibold text-charcoal-600 text-sm mb-3">
          Địa điểm ({filteredList.length})
        </h3>
        <div className="space-y-2">
          {filteredList.length === 0 ? (
            <p className="text-xs text-charcoal-300 py-4 text-center">
              Không có địa điểm khớp bộ lọc
            </p>
          ) : (
            filteredList.map((loc) => (
              <div
                key={loc.slug}
                className={cn(
                  'p-3 rounded-xl border transition-colors',
                  focusSlug === loc.slug
                    ? 'bg-deep-red-50 border-deep-red-200'
                    : 'border-cream-100 hover:bg-cream-50'
                )}
              >
                <button
                  type="button"
                  onClick={() => {
                    setFocusSlug(loc.slug);
                    setCustomCenter(undefined);
                    setMobileDrawerOpen(false);
                  }}
                  className="w-full flex items-start gap-2.5 text-left"
                >
                  <MapPin className="h-4 w-4 text-deep-red-500 mt-0.5 flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-charcoal-600 text-sm truncate">
                      {loc.name}
                    </p>
                    <p className="text-charcoal-400 text-xs truncate">{loc.address}</p>
                  </div>
                </button>
                <div className="mt-2 pl-6 flex items-center justify-between">
                  <Link
                    href={`/explore/${loc.slug}`}
                    className="inline-flex items-center gap-1 text-xs text-deep-red-500 font-medium hover:underline"
                  >
                    Chi tiết
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                  <span className="text-[10px] text-charcoal-400">{loc.district}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );

  return (
    <div className="pt-16 lg:pt-20 h-screen flex flex-col overflow-hidden">
      {/* Toolbar */}
      <div className="bg-white border-b border-cream-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2 flex-shrink-0">
        <div className="min-w-0">
          <h1 className="font-heading text-lg sm:text-xl font-bold text-charcoal-600 truncate">
            Bản đồ di tích Hà Nội
          </h1>
          <p className="text-xs text-charcoal-400 hidden sm:block">
            {filteredList.length} điểm đến văn hóa &amp; giải mã trên bản đồ số
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleUseMyLocation}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-cream-300 bg-cream-50 text-xs sm:text-sm font-medium text-charcoal-600 hover:border-deep-red-300 hover:text-deep-red-600 transition-colors"
          >
            <LocateFixed className="h-4 w-4 text-deep-red-500" />
            <span className="hidden sm:inline">Vị trí của tôi</span>
            <span className="sm:hidden">Gần tôi</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-deep-red-500 text-white text-xs sm:text-sm font-medium hover:bg-deep-red-600 transition-colors lg:hidden"
          >
            <Filter className="h-4 w-4" />
            Danh sách ({filteredList.length})
          </button>
        </div>
      </div>

      {/* Main split container */}
      <div className="flex-1 flex relative overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-80 xl:w-96 bg-white border-r border-cream-200 flex-shrink-0 overflow-y-auto">
          {SidebarContent}
        </aside>

        {/* Mobile Drawer Overlay (never squeezes the map!) */}
        {mobileDrawerOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div
              className="absolute inset-0 bg-charcoal-900/50 backdrop-blur-sm"
              onClick={() => setMobileDrawerOpen(false)}
            />
            <aside className="relative w-80 max-w-[85vw] h-full bg-white shadow-2xl overflow-y-auto z-10">
              {SidebarContent}
            </aside>
          </div>
        )}

        {/* Map Canvas */}
        <div className="flex-1 relative p-2 sm:p-4 bg-cream-50 min-w-0">
          <DynamicMap
            selectedCategories={selectedCategories}
            searchQuery={searchQuery}
            focusSlug={focusSlug}
            center={customCenter}
            zoom={customCenter ? 14 : 13}
            onSelectSlug={(slug) => setFocusSlug(slug)}
          />

          {/* Floating Selected Landmark Card (HanoiGo style) */}
          {selectedLocation && (
            <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:w-96 z-[400] bg-white rounded-2xl border border-cream-300 shadow-2xl p-4 animate-slide-up">
              <div className="flex items-start gap-3">
                {selectedLocation.cover_image && (
                  <img
                    src={selectedLocation.cover_image}
                    alt={selectedLocation.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-heading font-bold text-charcoal-600 text-base truncate">
                      {selectedLocation.name}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setFocusSlug(undefined)}
                      className="text-charcoal-300 hover:text-charcoal-600 p-0.5"
                      aria-label="Đóng thẻ địa điểm"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xs text-charcoal-400 truncate mt-0.5">
                    {selectedLocation.address}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-charcoal-500">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-golden-600" />
                      {selectedLocation.openingHours}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Ticket className="h-3 w-3 text-deep-red-500" />
                      {selectedLocation.admissionFee}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-cream-100 flex items-center justify-between gap-2">
                <Link
                  href={`/explore/${selectedLocation.slug}`}
                  className="text-xs font-semibold text-deep-red-500 hover:underline"
                >
                  Xem hồ sơ địa danh →
                </Link>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${selectedLocation.latitude},${selectedLocation.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cream-100 hover:bg-cream-200 text-xs font-medium text-charcoal-600"
                >
                  <Navigation className="h-3 w-3" />
                  Chỉ đường
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function MapPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-20 h-screen bg-cream-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-deep-red-500" />
        </div>
      }
    >
      <MapPageContent />
    </Suspense>
  );
}

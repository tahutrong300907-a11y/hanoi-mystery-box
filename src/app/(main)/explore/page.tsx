'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { KeyRound, Map as MapIcon } from 'lucide-react';
import { LocationCard } from '@/components/explore/LocationCard';
import { LocationFilter } from '@/components/explore/LocationFilter';
import { PageBanner } from '@/components/layout/PageBanner';
import { Button } from '@/components/ui/Button';
import { INITIAL_LANDMARKS, INITIAL_ROUTES, type LandmarkRecord } from '@/data/hanoi-data';
import { getLocalLocations } from '@/lib/local-store';

function ExploreContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || '';
  const initialRoute = searchParams.get('route') || '';

  const [locations, setLocations] = useState<LandmarkRecord[]>(INITIAL_LANDMARKS);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedRoute, setSelectedRoute] = useState(initialRoute);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('popular');

  useEffect(() => {
    document.title = 'Khám phá Hà Nội | Hanoi Mystery Box';
    setLocations(getLocalLocations());
  }, []);

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
    setSelectedCategory(searchParams.get('category') || '');
    setSelectedRoute(searchParams.get('route') || '');
  }, [searchParams]);

  const activeRoute = useMemo(
    () => INITIAL_ROUTES.find((r) => r.slug === selectedRoute) || null,
    [selectedRoute]
  );

  const filteredLocations = useMemo(() => {
    let result = locations;

    if (selectedCategory) {
      result = result.filter((loc) => loc.categorySlug === selectedCategory);
    }

    if (selectedDistrict) {
      result = result.filter((loc) => loc.district === selectedDistrict);
    }

    if (activeRoute) {
      result = result.filter((loc) => activeRoute.locationSlugs.includes(loc.slug));
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (loc) =>
          loc.name.toLowerCase().includes(query) ||
          loc.address.toLowerCase().includes(query) ||
          loc.description.toLowerCase().includes(query) ||
          loc.categoryName.toLowerCase().includes(query) ||
          (loc.district || '').toLowerCase().includes(query)
      );
    }

    if (sortBy === 'popular') {
      result = [...result].sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    } else {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name, 'vi'));
    }

    return result;
  }, [locations, selectedCategory, selectedDistrict, activeRoute, searchQuery, sortBy]);

  return (
    <div className="pt-16 lg:pt-20 overflow-x-clip">
      <PageBanner
        eyebrow="Cổng điểm đến Hà Nội"
        title="Khám phá địa danh Thủ đô"
        subtitle="Hệ thống di tích lịch sử, kiến trúc Đông Dương, làng nghề truyền thống, bảo tàng và không gian văn hóa đặc sắc"
        breadcrumbs={[
          { label: 'Trang chủ', href: '/' },
          { label: 'Khám phá' },
        ]}
        backgroundImage="/images/ho-hoan-kiem.jpg"
        actions={
          <Link href="/map">
            <Button variant="golden" size="md" iconLeft={<MapIcon className="h-4 w-4" />}>
              Xem trên bản đồ số
            </Button>
          </Link>
        }
      />

      <section className="py-10 lg:py-14 bg-cream-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 min-w-0">
          {activeRoute && (
            <div className="mb-6 p-5 rounded-2xl bg-golden-50 border border-golden-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-golden-700">
                  Đang lọc theo hành trình
                </p>
                <h2 className="font-heading text-xl font-bold text-charcoal-600 mt-0.5">
                  {activeRoute.name}
                </h2>
                <p className="text-sm text-charcoal-500 mt-1">{activeRoute.description}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Link
                  href={`/play?code=${activeRoute.activationCodeHint}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-deep-red-500 text-white text-sm font-medium hover:bg-deep-red-600 transition-colors"
                >
                  <KeyRound className="h-4 w-4" />
                  Chơi hành trình này
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedRoute('')}
                  className="px-3 py-2 rounded-lg border border-cream-300 bg-white text-sm text-charcoal-500 hover:bg-cream-50"
                >
                  Xem tất cả
                </button>
              </div>
            </div>
          )}

          <LocationFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedDistrict={selectedDistrict}
            onDistrictChange={setSelectedDistrict}
            selectedRoute={selectedRoute}
            onRouteChange={setSelectedRoute}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          {filteredLocations.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-2xl border border-cream-200">
              <p className="text-charcoal-400 text-lg">Không tìm thấy địa danh phù hợp.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('');
                  setSelectedDistrict('');
                  setSelectedRoute('');
                  setSearchQuery('');
                }}
                className="mt-4 text-deep-red-500 font-medium hover:underline"
              >
                Xóa tất cả bộ lọc
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-sm text-charcoal-400">
                <p>
                  Hiển thị <strong className="text-charcoal-600">{filteredLocations.length}</strong> địa danh Hà Nội
                </p>
                <Link href="/map" className="text-deep-red-500 font-medium hover:underline">
                  Chuyển sang xem bản đồ →
                </Link>
              </div>
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-6'
                    : 'space-y-4'
                }
              >
                {filteredLocations.map((loc, idx) => (
                  <motion.div
                    key={loc.slug}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(idx * 0.04, 0.32),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full"
                  >
                    <LocationCard location={loc} viewMode={viewMode} />
                  </motion.div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense
      fallback={
        <div className="pt-28 min-h-screen bg-cream-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-deep-red-500" />
        </div>
      }
    >
      <ExploreContent />
    </Suspense>
  );
}

'use client';

import { useState } from 'react';
import { Search, SlidersHorizontal, Grid3X3, List, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { LOCATION_CATEGORIES } from '@/constants';
import { INITIAL_ROUTES } from '@/data/hanoi-data';

interface LocationFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedDistrict: string;
  onDistrictChange: (district: string) => void;
  selectedRoute: string;
  onRouteChange: (route: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
}

const DISTRICTS = ['Hoàn Kiếm', 'Ba Đình', 'Đống Đa', 'Tây Hồ', 'Cầu Giấy', 'Hà Đông', 'Gia Lâm'];

export function LocationFilter({
  selectedCategory,
  onCategoryChange,
  selectedDistrict,
  onDistrictChange,
  selectedRoute,
  onRouteChange,
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
  sortBy,
  onSortChange,
}: LocationFilterProps) {
  const [showFilters, setShowFilters] = useState(Boolean(selectedDistrict || selectedRoute));

  return (
    <div className="mb-8 space-y-4 min-w-0">
      <div className="flex flex-col sm:flex-row gap-3 min-w-0">
        <div className="relative flex-1 min-w-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal-300" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm địa danh, quận, lịch sử..."
            className="w-full pl-10 pr-10 py-3 rounded-xl border border-cream-300 bg-white text-sm text-charcoal-600 placeholder:text-charcoal-300 focus:outline-none focus:ring-2 focus:ring-deep-red-200 focus:border-deep-red-400 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-300 hover:text-charcoal-500"
              aria-label="Xóa tìm kiếm"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap sm:flex-nowrap gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              'flex items-center gap-2 px-3.5 py-3 rounded-xl border text-sm font-medium transition-colors',
              showFilters || selectedDistrict || selectedRoute
                ? 'border-deep-red-200 bg-deep-red-50 text-deep-red-500'
                : 'border-cream-300 bg-white text-charcoal-500 hover:bg-cream-50'
            )}
          >
            <SlidersHorizontal className="h-4 w-4" />
            Bộ lọc
          </button>

          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sắp xếp địa danh"
            className="px-3.5 py-3 rounded-xl border border-cream-300 bg-white text-charcoal-500 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200 max-w-full"
          >
            <option value="popular">Phổ biến nhất</option>
            <option value="name">Theo tên (A-Z)</option>
          </select>

          <div className="hidden sm:flex items-center border border-cream-300 rounded-xl overflow-hidden bg-white">
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              className={cn(
                'flex h-full items-center justify-center px-3 transition-colors',
                viewMode === 'grid'
                  ? 'bg-deep-red-50 text-deep-red-500'
                  : 'text-charcoal-300 hover:bg-cream-50'
              )}
              aria-label="Chế độ lưới"
            >
              <Grid3X3 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('list')}
              className={cn(
                'flex h-full items-center justify-center px-3 border-l border-cream-300 transition-colors',
                viewMode === 'list'
                  ? 'bg-deep-red-50 text-deep-red-500'
                  : 'text-charcoal-300 hover:bg-cream-50'
              )}
              aria-label="Chế độ danh sách"
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onCategoryChange('')}
          className={cn(
            'px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors',
            !selectedCategory
              ? 'bg-deep-red-500 text-white shadow-sm'
              : 'bg-white border border-cream-300 text-charcoal-500 hover:bg-cream-50'
          )}
        >
          Tất cả
        </button>
        {LOCATION_CATEGORIES.map((cat) => (
          <button
            type="button"
            key={cat.slug}
            onClick={() => onCategoryChange(cat.slug === selectedCategory ? '' : cat.slug)}
            className={cn(
              'px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors',
              selectedCategory === cat.slug
                ? 'bg-deep-red-500 text-white shadow-sm'
                : 'bg-white border border-cream-300 text-charcoal-500 hover:bg-cream-50'
            )}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Extended Filters */}
      {showFilters && (
        <div className="p-4 rounded-xl bg-white border border-cream-200 animate-slide-down">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-charcoal-500 mb-2">
                Quận / Khu vực
              </label>
              <select
                value={selectedDistrict}
                onChange={(e) => onDistrictChange(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-cream-300 bg-white text-sm text-charcoal-600 focus:outline-none focus:ring-2 focus:ring-deep-red-200"
              >
                <option value="">Tất cả khu vực</option>
                {DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal-500 mb-2">
                Theo hành trình
              </label>
              <select
                value={selectedRoute}
                onChange={(e) => onRouteChange(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-cream-300 bg-white text-sm text-charcoal-600 focus:outline-none focus:ring-2 focus:ring-deep-red-200"
              >
                <option value="">Tất cả hành trình</option>
                {INITIAL_ROUTES.map((r) => (
                  <option key={r.slug} value={r.slug}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              {(selectedDistrict || selectedRoute || selectedCategory || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    onCategoryChange('');
                    onDistrictChange('');
                    onRouteChange('');
                    onSearchChange('');
                  }}
                  className="px-4 py-2 text-sm text-deep-red-500 hover:bg-deep-red-50 rounded-lg font-medium transition-colors"
                >
                  Đặt lại bộ lọc
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

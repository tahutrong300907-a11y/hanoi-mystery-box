'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  X,
  ArrowRight,
  MapPin,
  Package,
  Compass,
  Clock,
  KeyRound,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const quickLinks = [
  {
    label: 'Hồ Hoàn Kiếm – Hồ Gươm',
    href: '/explore/ho-hoan-kiem',
    icon: MapPin,
  },
  {
    label: 'Hoàng thành Thăng Long',
    href: '/explore/hoang-thanh-thang-long',
    icon: MapPin,
  },
  {
    label: 'Văn Miếu – Quốc Tử Giám',
    href: '/explore/van-mieu-quoc-tu-giam',
    icon: MapPin,
  },
  {
    label: 'Làng gốm Bát Tràng',
    href: '/explore/lang-gom-bat-trang',
    icon: MapPin,
  },
  {
    label: 'Bảo tàng Lịch sử Quốc gia',
    href: '/explore/bao-tang-lich-su-quoc-gia',
    icon: MapPin,
  },
  {
    label: 'Phố Cổ & Ẩm thực Tạ Hiện',
    href: '/explore/pho-co-ta-hien-am-thuc',
    icon: MapPin,
  },
  {
    label: 'Hộp Mystery Box',
    href: '/box',
    icon: Package,
  },
  {
    label: 'Nhập mã & Giải đố ngay',
    href: '/play',
    icon: KeyRound,
  },
  {
    label: 'Cách chơi Mystery Box',
    href: '/how-to-play',
    icon: Compass,
  },
  {
    label: 'Bản đồ di tích Hà Nội',
    href: '/map',
    icon: MapPin,
  },
];

const recentSearches = [
  'Hồ Hoàn Kiếm',
  'Văn Miếu',
  'Cầu Long Biên',
  'Mystery Box',
];

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isOpen]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleKeyDown]);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('scroll-locked');
    } else {
      document.body.classList.remove('scroll-locked');
    }
    return () => document.body.classList.remove('scroll-locked');
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    onClose();
    router.push(`/explore?q=${encodeURIComponent(query.trim())}`);
  };

  const handleQuickLink = (href: string) => {
    onClose();
    router.push(href);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-charcoal-900/80 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm"
    >
      <div className="flex items-center justify-end px-6 py-4">
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng tìm kiếm"
          className="flex h-10 w-10 items-center justify-center rounded-full text-cream-200 hover:bg-white/10 transition-colors"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center px-4 pt-8 md:pt-16 overflow-y-auto">
        <form onSubmit={handleSubmit} className="w-full max-w-2xl">
          <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-6 w-6 text-charcoal-300" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm kiếm địa điểm, hộp bí ẩn, trải nghiệm..."
              className="w-full rounded-2xl border border-charcoal-400 bg-charcoal-600/80 py-5 pl-14 pr-32 text-lg text-white placeholder:text-charcoal-300 focus:border-golden-500 focus:ring-2 focus:ring-golden-500/30 focus:outline-none transition-all"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <kbd className="hidden sm:inline-flex items-center rounded-md border border-charcoal-400 px-2 py-0.5 text-xs text-charcoal-300">
                ESC
              </kbd>
              <button
                type="submit"
                disabled={!query.trim()}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-deep-red-500 text-white hover:bg-deep-red-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                aria-label="Tìm kiếm"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </form>

        {recentSearches.length > 0 && !query && (
          <div className="w-full max-w-2xl mt-8">
            <h3 className="flex items-center gap-2 text-sm font-medium text-charcoal-300 mb-3">
              <Clock className="h-4 w-4" />
              Tìm kiếm phổ biến
            </h3>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    onClose();
                    router.push(`/explore?q=${encodeURIComponent(term)}`);
                  }}
                  className="rounded-full border border-charcoal-400 bg-charcoal-500/50 px-4 py-1.5 text-sm text-cream-200 hover:border-golden-500 hover:text-golden-300 transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="w-full max-w-2xl mt-8 pb-10">
          <h3 className="text-sm font-medium text-charcoal-300 mb-4">
            Truy cập nhanh
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {quickLinks
              .filter((link) =>
                query
                  ? link.label.toLowerCase().includes(query.toLowerCase())
                  : true
              )
              .map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleQuickLink(link.href)}
                  className={cn(
                    'flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors',
                    'text-cream-200 hover:bg-white/10'
                  )}
                >
                  <link.icon className="h-5 w-5 text-golden-400 shrink-0" />
                  <span className="text-sm font-medium">{link.label}</span>
                  <ArrowRight className="ml-auto h-4 w-4 text-charcoal-300" />
                </button>
              ))}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 text-xs text-charcoal-300 pb-8">
          <kbd className="rounded border border-charcoal-400 px-1.5 py-0.5">Ctrl</kbd>
          <span>+</span>
          <kbd className="rounded border border-charcoal-400 px-1.5 py-0.5">K</kbd>
          <span>để mở tìm kiếm nhanh</span>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronDown, KeyRound, Search, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { assetUrl } from '@/lib/utils';

const quickTags = [
  { label: 'Hồ Hoàn Kiếm', href: '/explore/ho-hoan-kiem' },
  { label: 'Hoàng thành Thăng Long', href: '/explore/hoang-thanh-thang-long' },
  { label: 'Làng gốm Bát Tràng', href: '/explore/lang-gom-bat-trang' },
  { label: 'Thử mã: HMB-DEMO-2024', href: '/play?code=HMB-DEMO-2024' },
];

export function HeroSection() {
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const val = searchTerm.trim();
    if (!val) {
      router.push('/explore');
      return;
    }
    if (/^(HMB-|DEMO)/i.test(val)) {
      router.push(`/play?code=${encodeURIComponent(val.toUpperCase())}`);
      return;
    }
    router.push(`/explore?q=${encodeURIComponent(val)}`);
  };

  return (
    <section className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-charcoal-900">
        <img
          src={assetUrl('/images/hero-hanoi.jpg')}
          alt="Hồ Hoàn Kiếm và Tháp Rùa lung linh trong ánh đèn Hà Nội"
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal-900/85 via-charcoal-800/65 to-deep-red-900/75" />
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-cream-50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl w-full px-4 text-center pt-24 pb-20">
        <div className="animate-fade-in">
          <span className="inline-block mb-5 px-4 py-1.5 rounded-full border border-golden-400/50 bg-charcoal-900/50 backdrop-blur-sm text-golden-200 text-xs sm:text-sm font-medium tracking-wide">
            Cổng trải nghiệm văn hóa &amp; hộp bí ẩn Hà Nội
          </span>

          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.08] tracking-tight drop-shadow-lg">
            HANOI
            <br />
            <span className="text-golden-300">MYSTERY BOX</span>
          </h1>

          <p className="mt-5 text-xl sm:text-2xl text-cream-200 font-heading italic drop-shadow">
            Mở hộp bí ẩn – Khám phá Hà Nội
          </p>

          <p className="mt-3 max-w-2xl mx-auto text-cream-300 text-sm sm:text-base lg:text-lg leading-relaxed">
            Kết hợp bản đồ di sản, hành trình khám phá các địa danh biểu tượng của Thủ đô
            và trò chơi giải mã tương tác độc đáo.
          </p>

          {/* Portal Quick Search Bar */}
          <form
            onSubmit={handleHeroSearch}
            className="mt-8 max-w-2xl mx-auto flex items-center gap-2 p-1.5 rounded-2xl bg-white/95 backdrop-blur shadow-2xl border border-white/40"
          >
            <div className="relative flex-1 min-w-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-charcoal-300" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm địa danh Hà Nội hoặc nhập mã HMB-..."
                aria-label="Tìm địa danh Hà Nội hoặc nhập mã kích hoạt"
                className="w-full bg-transparent py-2.5 sm:py-3 pl-10 pr-3 text-sm sm:text-base text-charcoal-700 placeholder:text-charcoal-300 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-deep-red-500 text-white text-sm font-semibold hover:bg-deep-red-600 transition-colors shrink-0"
            >
              <span className="hidden sm:inline">Tìm kiếm</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Quick portal tags */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {quickTags.map((tag) => (
              <Link
                key={tag.href}
                href={tag.href}
                className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs text-cream-200 transition-colors"
              >
                {tag.label}
              </Link>
            ))}
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link href="/box" className="w-full sm:w-auto">
              <Button size="lg" variant="golden" fullWidth>
                Đặt hộp bí ẩn
              </Button>
            </Link>
            <Link href="/play" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="primary"
                iconLeft={<KeyRound className="h-5 w-5" />}
                fullWidth
              >
                Nhập mã &amp; Chơi ngay
              </Button>
            </Link>
            <Link href="/map" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/15 hover:text-white"
                fullWidth
              >
                Mở bản đồ Hà Nội
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: window.innerHeight * 0.9, behavior: 'smooth' })}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-charcoal-600 hover:text-deep-red-600 transition-colors z-10"
        aria-label="Cuộn xuống"
      >
        <span className="text-[11px] font-semibold tracking-widest uppercase">Khám phá</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </button>
    </section>
  );
}

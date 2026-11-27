'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronDown, KeyRound, Search, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { FloatingLanternParticles } from '@/components/ui/MotionPrimitives';
import { assetUrl } from '@/lib/utils';

const quickTags = [
  { label: 'Lăng Chủ tịch Hồ Chí Minh', href: '/explore/lang-chu-tich-ho-chi-minh' },
  { label: 'Hồ Hoàn Kiếm', href: '/explore/ho-hoan-kiem' },
  { label: 'Nhà hát Lớn Hà Nội', href: '/explore/nha-hat-lon-ha-noi' },
  { label: 'Chùa Một Cột', href: '/explore/chua-mot-cot' },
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
          className="h-full w-full object-cover opacity-55 animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal-900/85 via-charcoal-800/65 to-deep-red-900/75" />
        <FloatingLanternParticles />
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-cream-50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl w-full px-4 text-center pt-24 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="inline-flex items-center gap-1.5 mb-5 px-4 py-1.5 rounded-full border border-golden-400/50 bg-charcoal-900/55 backdrop-blur-sm text-golden-200 text-xs sm:text-sm font-medium tracking-wide shadow-lg"
          >
            <Sparkles className="h-3.5 w-3.5 text-golden-300" />
            Cổng trải nghiệm văn hóa &amp; hộp bí ẩn Hà Nội
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.08] tracking-tight drop-shadow-lg"
          >
            HANOI
            <br />
            <span className="bg-gradient-to-r from-golden-200 via-golden-300 to-amber-400 bg-clip-text text-transparent">
              MYSTERY BOX
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="mt-5 text-xl sm:text-2xl text-cream-200 font-heading italic drop-shadow"
          >
            Mở hộp bí ẩn – Khám phá Hà Nội
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35 }}
            className="mt-3 max-w-2xl mx-auto text-cream-300 text-sm sm:text-base lg:text-lg leading-relaxed"
          >
            Kết hợp bản đồ di sản 18+ địa danh biểu tượng của Thủ đô, hộp vật phẩm thủ công
            và trò chơi giải mã tương tác độc đáo.
          </motion.p>

          {/* Portal Quick Search Bar */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42 }}
            onSubmit={handleHeroSearch}
            className="mt-8 max-w-2xl mx-auto flex items-center gap-2 p-1.5 rounded-2xl bg-white/95 backdrop-blur shadow-2xl border border-white/40"
          >
            <div className="relative flex-1 min-w-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-charcoal-300" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm địa danh Hà Nội (Lăng Bác, Hồ Gươm...) hoặc mã HMB-..."
                aria-label="Tìm địa danh Hà Nội hoặc nhập mã kích hoạt"
                className="w-full bg-transparent py-2.5 sm:py-3 pl-10 pr-3 text-sm sm:text-base text-charcoal-700 placeholder:text-charcoal-300 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="btn-shine inline-flex items-center gap-1.5 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-deep-red-500 text-white text-sm font-semibold hover:bg-deep-red-600 transition-colors shrink-0"
            >
              <span className="hidden sm:inline">Tìm kiếm</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.form>

          {/* Quick portal tags */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.5 }}
            className="mt-4 flex flex-wrap items-center justify-center gap-2"
          >
            {quickTags.map((tag) => (
              <Link
                key={tag.href}
                href={tag.href}
                className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/25 hover:-translate-y-0.5 border border-white/20 text-xs text-cream-200 transition-all duration-200"
              >
                {tag.label}
              </Link>
            ))}
          </motion.div>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.56 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
          >
            <Link href="/box" className="w-full sm:w-auto">
              <Button size="lg" variant="golden" className="btn-shine shadow-lg" fullWidth>
                Đặt hộp bí ẩn
              </Button>
            </Link>
            <Link href="/play" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="primary"
                className="btn-shine shadow-lg"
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
          </motion.div>
        </motion.div>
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

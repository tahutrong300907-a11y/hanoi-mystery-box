import Link from 'next/link';
import {
  Home,
  Map,
  Package,
  HelpCircle,
  ArrowLeft,
  Lock,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

const suggestedPages = [
  { label: 'Trang chủ', href: '/', icon: Home },
  { label: 'Mystery Box', href: '/box', icon: Package },
  { label: 'Bản đồ Hà Nội', href: '/map', icon: Map },
  { label: 'Cách chơi', href: '/how-to-play', icon: HelpCircle },
];

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-cream-50 px-4">
      <div className="w-full max-w-lg text-center animate-fade-in">
        {/* Mystery box illustration (CSS art) */}
        <div className="relative mx-auto mb-10 w-40 h-40">
          {/* Box body */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-28 h-24 bg-gradient-to-b from-deep-red-400 to-deep-red-600 rounded-lg shadow-lg" />
          {/* Box lid - slightly open */}
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-32 h-8 bg-deep-red-500 rounded-t-lg shadow-md -rotate-6 origin-bottom-left" />
          {/* Ribbon vertical */}
          <div className="absolute bottom-0 left-1/2 -translate-x-[3px] w-1.5 h-24 bg-golden-400" />
          {/* Ribbon horizontal */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-28 h-1.5 bg-golden-400" />
          {/* Question marks floating */}
          <span className="absolute top-2 right-2 text-golden-500 font-heading text-2xl font-bold animate-pulse-slow">
            ?
          </span>
          <span className="absolute top-6 left-4 text-golden-400 font-heading text-lg font-bold animate-pulse-slow stagger-2">
            ?
          </span>
          <span className="absolute -top-2 left-1/2 text-deep-red-300 font-heading text-3xl font-bold animate-pulse-slow stagger-3">
            ?
          </span>
          {/* Lock icon */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center justify-center">
            <Lock className="h-6 w-6 text-golden-300" />
          </div>
        </div>

        {/* Error code */}
        <p className="font-heading text-7xl sm:text-8xl font-bold text-deep-red-500 mb-4">
          404
        </p>

        {/* Message */}
        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-charcoal-600 mb-3">
          Hộp bí ẩn chưa được mở khóa!
        </h1>
        <p className="text-charcoal-400 text-base sm:text-lg mb-8 max-w-md mx-auto">
          Trang bạn tìm kiếm không tồn tại hoặc đã được di chuyển.
          Hãy quay lại và tiếp tục hành trình khám phá Hà Nội nhé!
        </p>

        {/* Back home button */}
        <Link href="/">
          <Button
            variant="primary"
            size="lg"
            iconLeft={<ArrowLeft className="h-5 w-5" />}
          >
            Về trang chủ
          </Button>
        </Link>

        {/* Suggested pages */}
        <div className="mt-12">
          <p className="text-sm font-medium text-charcoal-400 mb-4">
            Hoặc khám phá những trang này
          </p>
          <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
            {suggestedPages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="flex items-center gap-2 rounded-xl border border-cream-300 bg-white px-4 py-3 text-sm font-medium text-charcoal-500 hover:border-deep-red-200 hover:bg-deep-red-50 hover:text-deep-red-500 transition-all duration-200"
              >
                <page.icon className="h-4 w-4 shrink-0" />
                {page.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Decorative bottom */}
        <p className="mt-16 text-xs text-charcoal-300">
          Hanoi Mystery Box &mdash; Mở hộp bí ẩn, khám phá Hà Nội
        </p>
      </div>
    </main>
  );
}

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Shield, Truck, HeadphonesIcon } from 'lucide-react';
import { FadeIn, FloatingLanternParticles } from '@/components/ui/MotionPrimitives';

const badges = [
  { icon: Shield, label: 'Thanh toán an toàn' },
  { icon: Truck, label: 'Giao hàng toàn quốc' },
  { icon: HeadphonesIcon, label: 'Hỗ trợ 24/7' },
];

export function CTASection() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal-600 via-charcoal-700 to-deep-red-800" />
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23B8860B' fill-opacity='0.3'%3E%3Cpath d='M20 20h20v20H20z'/%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <FloatingLanternParticles />

      <FadeIn className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
          Sẵn sàng khám phá
          <br />
          <span className="text-golden-300">Hà Nội bí ẩn?</span>
        </h2>
        <p className="mt-6 text-cream-300 text-lg max-w-2xl mx-auto">
          Đặt mua Mystery Box ngay hôm nay và bắt đầu hành trình giải mã những bí mật 
          của thủ đô ngàn năm văn hiến.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/box">
            <Button size="lg" variant="golden" className="btn-shine shadow-lg">
              Đặt mua Mystery Box
            </Button>
          </Link>
          <Link href="/how-to-play">
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
              Tìm hiểu cách chơi
            </Button>
          </Link>
        </div>

        {/* Trust badges */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-8">
          {badges.map((badge) => (
            <div key={badge.label} className="flex items-center gap-2 text-cream-400">
              <badge.icon className="h-5 w-5" />
              <span className="text-sm">{badge.label}</span>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}

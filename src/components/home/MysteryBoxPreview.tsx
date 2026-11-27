import Link from 'next/link';
import { Gift, Key, Map, Award } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { assetUrl } from '@/lib/utils';
import { FadeIn, StaggerGroup, StaggerItem } from '@/components/ui/MotionPrimitives';

const features = [
  { icon: Gift, title: 'Vật phẩm bí ẩn', desc: 'Mỗi hộp chứa các vật phẩm, phong bì mật thư được thiết kế thủ công' },
  { icon: Key, title: 'Mã kích hoạt QR', desc: 'Mở khóa chuỗi thử thách giải mã trực tuyến tại các địa danh' },
  { icon: Map, title: 'Bản đồ hành trình', desc: 'Bản đồ vẽ tay với các ký hiệu ẩn dẫn lối qua 36 phố phường' },
  { icon: Award, title: 'Chứng nhận hoàn thành', desc: 'Lưu danh bảng điểm và nhận chứng nhận nhà thám hiểm Hà Nội' },
];

export function MysteryBoxPreview() {
  return (
    <section className="py-20 lg:py-28 bg-cream-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-14">
          <span className="text-golden-500 font-medium text-sm tracking-widest uppercase">Sản phẩm</span>
          <h2 className="mt-3 section-heading">Mystery Box</h2>
          <p className="section-subheading mx-auto">
            Hộp bí ẩn chứa đựng những trải nghiệm khám phá Hà Nội độc đáo
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Box Visual */}
          <FadeIn direction="right" className="relative group">
            <div className="aspect-[4/3] rounded-2xl bg-charcoal-800 overflow-hidden shadow-2xl border border-golden-400/20 relative">
              <img
                src={assetUrl('/images/mystery-box.jpg')}
                alt="Hanoi Mystery Box — Hộp gỗ sơn mài đỏ chứa bản đồ cổ, phong bì mật thư và la bàn"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                <div>
                  <span className="text-xs uppercase tracking-widest text-golden-300 font-semibold">
                    3 Phiên Bản
                  </span>
                  <p className="font-heading text-lg font-bold">Từ 350.000đ</p>
                </div>
                <span className="rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-medium border border-white/20">
                  Kèm mã chơi trực tuyến
                </span>
              </div>
            </div>
          </FadeIn>

          {/* Features */}
          <FadeIn direction="left" delay={0.1}>
            <h3 className="font-heading text-2xl font-bold text-charcoal-600 mb-6">
              Bên trong mỗi hộp bí ẩn
            </h3>
            <StaggerGroup staggerDelay={0.08} className="space-y-4">
              {features.map((feature) => (
                <StaggerItem key={feature.title}>
                  <div className="flex gap-4 p-4 rounded-xl bg-white border border-cream-300 hover:border-golden-300 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-deep-red-50 flex items-center justify-center">
                      <feature.icon className="h-6 w-6 text-deep-red-500" />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-charcoal-600">{feature.title}</h4>
                      <p className="mt-1 text-charcoal-400 text-sm">{feature.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/box">
                <Button variant="primary" size="lg" className="btn-shine">
                  Xem chi tiết sản phẩm
                </Button>
              </Link>
              <Link href="/play">
                <Button variant="outline" size="lg">
                  Thử giải mã Demo
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

import { MapPin, Puzzle, Users, Award } from 'lucide-react';
import { assetUrl } from '@/lib/utils';
import {
  AnimatedCounter,
  FadeIn,
  StaggerGroup,
  StaggerItem,
} from '@/components/ui/MotionPrimitives';

const stats = [
  { icon: MapPin, target: 18, suffix: '+', label: 'Địa danh nổi tiếng Hà Nội' },
  { icon: Puzzle, target: 7, suffix: '', label: 'Nhóm trải nghiệm văn hóa' },
  { icon: Users, target: 3, suffix: '', label: 'Tuyến hành trình giải mã' },
  { icon: Award, target: 100, suffix: '%', label: 'Trải nghiệm tương tác sống động' },
];

export function AboutSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <FadeIn direction="right">
            <span className="text-golden-500 font-medium text-sm tracking-widest uppercase">
              Về dự án
            </span>
            <h2 className="mt-3 section-heading">
              Hanoi Mystery Box là gì?
            </h2>
            <p className="mt-6 text-charcoal-400 text-lg leading-relaxed">
              Hanoi Mystery Box là sản phẩm trải nghiệm khám phá văn hóa, lịch sử và địa danh
              Hà Nội thông qua các thử thách giải mã. Mỗi hộp bí ẩn chứa đựng các vật phẩm,
              manh mối và câu đố dẫn bạn đến những địa danh nổi tiếng của thủ đô.
            </p>
            <p className="mt-4 text-charcoal-400 leading-relaxed">
              Thay vì chỉ đọc về lịch sử, bạn sẽ được sống trong câu chuyện – giải mã những
              bí ẩn, khám phá những góc khuất và tìm hiểu Hà Nội theo cách chưa từng có.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { title: 'Trải nghiệm thực tế', desc: 'Khám phá trực tiếp tại các địa danh' },
                { title: 'Giải đố sáng tạo', desc: 'Câu đố kết hợp lịch sử và văn hóa' },
                { title: 'Phù hợp nhóm bạn', desc: 'Chơi cùng bạn bè, gia đình' },
                { title: 'Học qua trải nghiệm', desc: 'Kiến thức lịch sử thú vị' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-xl bg-cream-100 border border-cream-300 hover:border-golden-300 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-300"
                >
                  <h3 className="font-heading font-semibold text-charcoal-600 text-sm">{item.title}</h3>
                  <p className="mt-1 text-charcoal-400 text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.12} className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden border border-cream-300 shadow-xl relative group">
              <img
                src={assetUrl('/images/ho-hoan-kiem.jpg')}
                alt="Minh họa Hồ Hoàn Kiếm và Cầu Thê Húc – Di sản Hà Nội"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/75 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="font-heading text-2xl font-bold">Unlock the Secrets of Hanoi</p>
                <p className="mt-1 text-cream-200 text-sm">
                  Kết hợp hộp quà thủ công &amp; bản đồ tương tác 18+ điểm đến Hà Nội
                </p>
              </div>
            </div>
            <div className="animate-float-gentle absolute -top-4 -right-4 w-24 h-24 rounded-full bg-golden-100 opacity-50 -z-10" />
            <div className="animate-float-gentle absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-deep-red-50 opacity-60 -z-10" />
          </FadeIn>
        </div>

        <StaggerGroup staggerDelay={0.09} className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="text-center p-6 rounded-2xl bg-cream-50 border border-cream-200 hover:border-golden-300 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                <stat.icon className="h-8 w-8 mx-auto text-deep-red-500" />
                <p className="mt-3 font-heading text-3xl font-bold text-charcoal-600">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-charcoal-400 text-sm">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

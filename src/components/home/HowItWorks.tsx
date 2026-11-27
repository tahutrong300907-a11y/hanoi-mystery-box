import { ShoppingBag, Package, QrCode, Trophy } from 'lucide-react';
import { FadeIn, StaggerGroup, StaggerItem } from '@/components/ui/MotionPrimitives';

const steps = [
  {
    icon: ShoppingBag,
    step: '01',
    title: 'Đặt mua Mystery Box',
    description: 'Chọn hộp bí ẩn phù hợp với sở thích và đặt hàng trực tuyến. Hộp sẽ được giao đến tận nơi.',
  },
  {
    icon: Package,
    step: '02',
    title: 'Mở hộp và khám phá',
    description: 'Mở hộp bí ẩn, khám phá các vật phẩm bên trong: bản đồ, manh mối, thẻ bí ẩn và mã kích hoạt.',
  },
  {
    icon: QrCode,
    step: '03',
    title: 'Quét mã QR, giải mã câu đố',
    description: 'Sử dụng mã kích hoạt để bắt đầu hành trình giải mã trực tuyến. Trả lời câu đố để mở khóa nhiệm vụ tiếp theo.',
  },
  {
    icon: Trophy,
    step: '04',
    title: 'Khám phá và nhận chứng nhận',
    description: 'Đến các địa danh thực tế, hoàn thành tất cả nhiệm vụ và nhận chứng nhận hoàn thành hành trình.',
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-14">
          <span className="text-golden-500 font-medium text-sm tracking-widest uppercase">Hướng dẫn</span>
          <h2 className="mt-3 section-heading">Quy trình chơi</h2>
          <p className="section-subheading mx-auto">
            Chỉ cần 4 bước đơn giản để bắt đầu hành trình khám phá
          </p>
        </FadeIn>

        <StaggerGroup staggerDelay={0.1} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <StaggerItem key={item.step} className="relative text-center group">
              {/* Connecting line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-14 left-[60%] w-[80%] h-[2px] bg-cream-300" />
              )}

              <div className="relative z-10 inline-block">
                <div className="inline-flex items-center justify-center w-28 h-28 rounded-2xl bg-cream-100 border-2 border-cream-300 group-hover:border-deep-red-200 group-hover:bg-deep-red-50 group-hover:-translate-y-1.5 transition-all duration-300">
                  <item.icon className="h-12 w-12 text-deep-red-500 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-golden-500 text-white text-sm font-bold flex items-center justify-center shadow-md">
                  {item.step}
                </div>
              </div>

              <h3 className="mt-6 font-heading text-lg font-bold text-charcoal-600">
                {item.title}
              </h3>
              <p className="mt-3 text-charcoal-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

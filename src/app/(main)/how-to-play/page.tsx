import { Metadata } from 'next';
import Link from 'next/link';
import {
  ShoppingBag,
  Package,
  QrCode,
  Trophy,
  Lightbulb,
  Lock,
  CheckCircle2,
  KeyRound,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { PageBanner } from '@/components/layout/PageBanner';
import { assetUrl } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Hướng dẫn chơi',
  description:
    'Hướng dẫn chi tiết cách chơi Hanoi Mystery Box - từ mở hộp đến hoàn thành hành trình giải mã.',
};

const steps = [
  {
    icon: ShoppingBag,
    title: 'Bước 1: Đặt mua Mystery Box',
    desc: 'Truy cập trang sản phẩm, chọn phiên bản hộp bí ẩn phù hợp và đặt hàng. Hộp sẽ được giao đến tận nơi trong 1–5 ngày làm việc.',
  },
  {
    icon: Package,
    title: 'Bước 2: Mở hộp & khám phá vật phẩm',
    desc: 'Mở hộp bí ẩn và kiểm tra bản đồ hành trình vẽ tay, phong bì niêm phong sáp, la bàn/đĩa giải mã và thẻ mã kích hoạt.',
  },
  {
    icon: QrCode,
    title: 'Bước 3: Nhập mã kích hoạt',
    desc: 'Tìm mã kích hoạt in trên thẻ trong hộp. Truy cập trang "Chơi ngay" và nhập mã để bắt đầu hành trình giải mã.',
  },
  {
    icon: Lightbulb,
    title: 'Bước 4: Giải các câu đố',
    desc: 'Mỗi nhiệm vụ gắn với một địa danh Hà Nội. Bạn có 5 lần thử cho mỗi câu và có thể mở gợi ý 3 cấp độ nếu cần.',
  },
  {
    icon: Lock,
    title: 'Bước 5: Mở khóa nhiệm vụ tiếp theo',
    desc: 'Hoàn thành câu đố hiện tại để mở khóa thử thách tiếp theo theo đúng thứ tự của lộ trình.',
  },
  {
    icon: Trophy,
    title: 'Bước 6: Hoàn thành & nhận chứng nhận',
    desc: 'Giải đáp toàn bộ câu đố, tổng kết điểm và tải hoặc in chứng nhận hoàn thành hành trình.',
  },
];

const faqItems = [
  {
    id: '1',
    title: 'Mã kích hoạt ở đâu?',
    content:
      'Mã kích hoạt được in trên thẻ đặc biệt bên trong hộp Mystery Box, có dạng chữ in hoa và số (VD: HMB-XXXX-YYYY). Bạn cũng có thể dùng mã trải nghiệm HMB-DEMO-2024 để chơi thử ngay.',
  },
  {
    id: '2',
    title: 'Có giới hạn thời gian chơi không?',
    content:
      'Không có giới hạn thời gian. Bạn có thể tạm dừng bất cứ lúc nào và quay lại tiếp tục.',
  },
  {
    id: '3',
    title: 'Nếu trả lời sai thì sao?',
    content:
      'Mỗi câu đố có tối đa 5 lần thử. Nếu gặp khó khăn, bạn có thể mở gợi ý cấp 1, 2 hoặc 3.',
  },
  {
    id: '4',
    title: 'Hệ thống gợi ý hoạt động như thế nào?',
    content:
      'Mỗi câu đố có 3 cấp độ gợi ý. Cấp 1 gợi mở bối cảnh, cấp 2 thu hẹp phạm vi, cấp 3 gần sát đáp án. Mỗi gợi ý sẽ trừ một số điểm nhỏ tương ứng.',
  },
  {
    id: '5',
    title: 'Có thể chơi nhóm không?',
    content:
      'Có! Nhóm 2–5 người có thể cùng xem manh mối trên hộp và thảo luận giải đố trên một thiết bị.',
  },
];

export default function HowToPlayPage() {
  return (
    <div className="pt-16 lg:pt-20">
      <PageBanner
        eyebrow="Hướng dẫn trải nghiệm"
        title="Hướng dẫn chơi"
        subtitle="Tìm hiểu cách chơi Hanoi Mystery Box từ A đến Z và thử ngay bản trải nghiệm trực tuyến"
        breadcrumbs={[
          { label: 'Trang chủ', href: '/' },
          { label: 'Hướng dẫn chơi' },
        ]}
        backgroundImage="/images/van-mieu.jpg"
        actions={
          <Link href="/play?code=HMB-DEMO-2024">
            <Button variant="golden" size="md" iconLeft={<KeyRound className="h-4 w-4" />}>
              Thử chơi Demo ngay
            </Button>
          </Link>
        }
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center mb-12">Quy trình 6 bước</h2>
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={step.title} className="flex gap-6 items-start">
                <div className="flex-shrink-0 relative">
                  <div className="w-14 h-14 rounded-xl bg-deep-red-50 flex items-center justify-center border-2 border-deep-red-100">
                    <step.icon className="h-7 w-7 text-deep-red-500" />
                  </div>
                  {index < steps.length - 1 && (
                    <div className="absolute top-14 left-1/2 w-0.5 h-8 bg-cream-300 -translate-x-1/2" />
                  )}
                </div>
                <div className="pt-1">
                  <h3 className="font-heading text-lg font-bold text-charcoal-600">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-charcoal-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-cream-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center mb-12">Quy tắc quan trọng</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: CheckCircle2,
                title: 'Đáp án xác thực trên máy chủ',
                desc: 'Tất cả đáp án được chuẩn hóa tiếng Việt có/không dấu và kiểm tra trực tiếp trên máy chủ.',
              },
              {
                icon: Lock,
                title: 'Mở khóa tuần tự',
                desc: 'Hoàn thành nhiệm vụ hiện tại để mở khóa câu đố tại địa danh tiếp theo.',
              },
              {
                icon: Lightbulb,
                title: 'Gợi ý 3 cấp độ',
                desc: 'Mở gợi ý bất kỳ lúc nào khi bế tắc; mỗi cấp gợi ý chỉ trừ điểm một lần duy nhất.',
              },
              {
                icon: QrCode,
                title: 'Chứng nhận hoàn thành',
                desc: 'Tải hoặc in chứng nhận ghi nhận tổng điểm ngay khi giải xong toàn bộ hành trình.',
              },
            ].map((rule) => (
              <div key={rule.title} className="p-6 rounded-xl bg-white border border-cream-200">
                <rule.icon className="h-8 w-8 text-golden-500 mb-3" />
                <h3 className="font-heading font-bold text-charcoal-600">{rule.title}</h3>
                <p className="mt-2 text-charcoal-400 text-sm">{rule.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo Tryout Showcase */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-charcoal-700 to-deep-red-900 border border-golden-400/25 shadow-xl grid md:grid-cols-2 items-center">
            <div className="h-64 md:h-full">
              <img
                src={assetUrl('/images/mystery-box.jpg')}
                alt="Trải nghiệm mở hộp Hanoi Mystery Box"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-8 text-white">
              <span className="text-xs font-semibold uppercase tracking-widest text-golden-300">
                Trải nghiệm ngay
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold text-white">
                Chơi thử miễn phí với mã Demo
              </h2>
              <p className="mt-3 text-cream-200 text-sm leading-relaxed">
                Bạn chưa nhận hộp? Hãy sử dụng mã trải nghiệm <code className="bg-white/15 px-1.5 py-0.5 rounded font-mono text-golden-300">HMB-DEMO-2024</code> để thử ngay 3 câu đố về Hồ Hoàn Kiếm, Văn Miếu và Cầu Long Biên.
              </p>
              <div className="mt-6">
                <Link href="/play?code=HMB-DEMO-2024">
                  <Button variant="golden" size="lg" iconLeft={<KeyRound className="h-5 w-5" />}>
                    Bắt đầu chơi Demo ngay
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-cream-100">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center mb-10">Câu hỏi thường gặp</h2>
          <Accordion items={faqItems} />
        </div>
      </section>

      <section className="py-16 bg-white text-center">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="font-heading text-2xl font-bold text-charcoal-600 mb-4">
            Sẵn sàng thử sức?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/play">
              <Button variant="primary" size="lg">
                Chơi ngay
              </Button>
            </Link>
            <Link href="/box">
              <Button variant="outline" size="lg">
                Mua Mystery Box
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

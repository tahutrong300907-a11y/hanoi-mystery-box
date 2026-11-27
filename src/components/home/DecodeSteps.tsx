import { KeyRound, Target, Lightbulb, CheckCircle2, Lock } from 'lucide-react';
import { FadeIn, StaggerGroup, StaggerItem } from '@/components/ui/MotionPrimitives';

const decodeSteps = [
  {
    icon: KeyRound,
    title: 'Nhập mã kích hoạt',
    description: 'Tìm mã kích hoạt trong hộp Mystery Box và nhập vào trang trò chơi.',
    color: 'bg-amber-50 text-amber-600 border-amber-200',
  },
  {
    icon: Target,
    title: 'Nhận nhiệm vụ',
    description: 'Hệ thống sẽ hiển thị nhiệm vụ đầu tiên với câu đố liên quan đến một địa danh Hà Nội.',
    color: 'bg-blue-50 text-blue-600 border-blue-200',
  },
  {
    icon: Lightbulb,
    title: 'Giải đố và nhận gợi ý',
    description: 'Trả lời câu đố. Nếu cần, sử dụng hệ thống gợi ý 3 cấp độ (mỗi gợi ý sẽ trừ điểm).',
    color: 'bg-green-50 text-green-600 border-green-200',
  },
  {
    icon: Lock,
    title: 'Mở khóa nhiệm vụ tiếp theo',
    description: 'Hoàn thành câu đố để mở khóa nhiệm vụ tiếp theo. Các nhiệm vụ phải hoàn thành theo thứ tự.',
    color: 'bg-purple-50 text-purple-600 border-purple-200',
  },
  {
    icon: CheckCircle2,
    title: 'Hoàn thành hành trình',
    description: 'Giải đáp tất cả câu đố, tích lũy điểm và nhận chứng nhận hoàn thành.',
    color: 'bg-deep-red-50 text-deep-red-500 border-deep-red-200',
  },
];

export function DecodeSteps() {
  return (
    <section className="py-20 lg:py-28 bg-cream-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-14">
          <span className="text-golden-500 font-medium text-sm tracking-widest uppercase">Giải mã</span>
          <h2 className="mt-3 section-heading">Các bước giải mã</h2>
          <p className="section-subheading mx-auto">
            Quy trình giải mã từ khi nhận hộp đến khi hoàn thành hành trình
          </p>
        </FadeIn>

        <StaggerGroup staggerDelay={0.08} className="max-w-3xl mx-auto space-y-6">
          {decodeSteps.map((step, index) => (
            <StaggerItem key={step.title}>
              <div className="flex gap-6 items-start p-6 rounded-2xl bg-white border border-cream-300 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                <div className={`flex-shrink-0 w-14 h-14 rounded-xl border-2 flex items-center justify-center ${step.color}`}>
                  <step.icon className="h-7 w-7" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-charcoal-300 bg-cream-200 px-2 py-0.5 rounded">
                      Bước {index + 1}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-charcoal-600">{step.title}</h3>
                  </div>
                  <p className="mt-2 text-charcoal-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

import Link from 'next/link';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-100 to-cream-200 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <div className="inline-flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-deep-red-500 flex items-center justify-center shadow-lg">
                <span className="font-heading text-white font-bold">HM</span>
              </div>
              <div className="text-left">
                <span className="block font-heading text-xl font-bold text-charcoal-600">HANOI</span>
                <span className="block text-xs font-semibold text-golden-500 tracking-[0.2em] uppercase">Mystery Box</span>
              </div>
            </div>
          </Link>
        </div>
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-cream-200 p-8">
          {children}
        </div>
        <div className="mt-6 text-center">
          <Link href="/" className="text-xs text-charcoal-400 hover:text-deep-red-500 transition-colors">
            ← Quay về trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
}

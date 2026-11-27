import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import { AuthProvider } from '@/hooks/use-auth';
import { CartProvider } from '@/hooks/use-cart';
import { ToastProvider } from '@/components/ui/Toast';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-heading',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-body',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
});

const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: 'Hanoi Mystery Box — Khám phá Hà Nội qua những hộp bí ẩn',
    template: '%s | Hanoi Mystery Box',
  },
  description:
    'Nền tảng khám phá văn hóa, lịch sử và địa danh Hà Nội thông qua các hộp bí ẩn và trò chơi giải mã. Mở hộp bí ẩn – Khám phá Hà Nội.',
  keywords: [
    'Hanoi Mystery Box',
    'khám phá Hà Nội',
    'hộp bí ẩn',
    'du lịch Hà Nội',
    'trải nghiệm văn hóa',
    'giải đố',
    'mystery box',
    'Hà Nội',
  ],
  authors: [{ name: 'Hanoi Mystery Box', url: appUrl }],
  creator: 'Hanoi Mystery Box',
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: appUrl,
    siteName: 'Hanoi Mystery Box',
    title: 'Hanoi Mystery Box — Khám phá Hà Nội qua những hộp bí ẩn',
    description:
      'Mở hộp bí ẩn – Khám phá Hà Nội. Trải nghiệm văn hóa, lịch sử qua trò chơi giải mã độc đáo.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Hanoi Mystery Box — Khám phá Hà Nội',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hanoi Mystery Box — Khám phá Hà Nội qua những hộp bí ẩn',
    description:
      'Mở hộp bí ẩn – Khám phá Hà Nội. Trải nghiệm văn hóa, lịch sử qua trò chơi giải mã.',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#8B1A1A',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      className={`${playfair.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="font-body bg-cream-50 text-charcoal-600 antialiased">
        <AuthProvider>
          <CartProvider>
            <ToastProvider>{children}</ToastProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

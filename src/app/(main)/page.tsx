import { Metadata } from 'next';
import { HeroSection } from '@/components/home/HeroSection';
import { CategoryPortalStrip } from '@/components/home/CategoryPortalStrip';
import { AboutSection } from '@/components/home/AboutSection';
import { MysteryBoxPreview } from '@/components/home/MysteryBoxPreview';
import { FeaturedLocations } from '@/components/home/FeaturedLocations';
import { FeaturedRoutes } from '@/components/home/FeaturedRoutes';
import { MapPreviewSection } from '@/components/home/MapPreviewSection';
import { HowItWorks } from '@/components/home/HowItWorks';
import { DecodeSteps } from '@/components/home/DecodeSteps';
import { CustomerReviews } from '@/components/home/CustomerReviews';
import { CTASection } from '@/components/home/CTASection';

export const metadata: Metadata = {
  title: 'Hanoi Mystery Box — Mở hộp bí ẩn, Khám phá Hà Nội',
  description:
    'Nền tảng khám phá văn hóa, lịch sử và địa danh Hà Nội thông qua các hộp bí ẩn và trò chơi giải mã. Unlock the Secrets of Hanoi.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryPortalStrip />
      <AboutSection />
      <FeaturedLocations />
      <FeaturedRoutes />
      <MysteryBoxPreview />
      <MapPreviewSection />
      <HowItWorks />
      <DecodeSteps />
      <CustomerReviews />
      <CTASection />
    </>
  );
}

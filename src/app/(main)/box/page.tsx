'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Gift,
  Key,
  Map as MapIcon,
  Award,
  Truck,
  RotateCcw,
  ShoppingCart,
  Eye,
  Check,
  Sparkles,
  BookOpen,
  Compass,
  Mail,
  QrCode,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Accordion } from '@/components/ui/Accordion';
import { Modal } from '@/components/ui/Modal';
import { QuantitySelector } from '@/components/ui/QuantitySelector';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/components/ui/Toast';
import { assetUrl, formatPrice } from '@/lib/utils';
import { INITIAL_PRODUCTS, type ProductEdition } from '@/data/hanoi-data';
import { getLocalProducts } from '@/lib/local-store';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  map: MapIcon,
  mail: Mail,
  'qr-code': QrCode,
  gift: Gift,
  book: BookOpen,
  key: Key,
  award: Award,
  compass: Compass,
  sparkles: Sparkles,
};

function BoxPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const editionParam = searchParams.get('edition');

  const [products, setProducts] = useState<ProductEdition[]>(INITIAL_PRODUCTS);
  const [selectedSlug, setSelectedSlug] = useState<string>(
    editionParam || INITIAL_PRODUCTS[0].slug
  );
  const [quantity, setQuantity] = useState(1);
  const [unboxingOpen, setUnboxingOpen] = useState(false);

  const { addItem } = useCart();
  const { addToast } = useToast();

  useEffect(() => {
    document.title = 'Sản phẩm Mystery Box | Hanoi Mystery Box';
    const stored = getLocalProducts().filter((p) => p.is_active);
    if (stored.length > 0) {
      setProducts(stored);
    }
  }, []);

  useEffect(() => {
    if (editionParam && products.some((p) => p.slug === editionParam)) {
      setSelectedSlug(editionParam);
    }
  }, [editionParam, products]);

  const product =
    products.find((p) => p.slug === selectedSlug) || products[0] || INITIAL_PRODUCTS[0];

  const handleAddToCart = () => {
    addItem(product, quantity);
    addToast({
      variant: 'success',
      title: 'Đã thêm vào giỏ hàng',
      description: `${quantity} × ${product.name}`,
    });
  };

  const handleBuyNow = () => {
    addItem(product, quantity);
    router.push('/checkout');
  };

  const discountPercent =
    product.price && product.compare_price && product.compare_price > product.price
      ? Math.round(((product.compare_price - product.price) / product.compare_price) * 100)
      : 0;

  return (
    <div className="pt-20 lg:pt-24">
      {/* Hero */}
      <section className="bg-gradient-to-br from-charcoal-600 via-charcoal-700 to-deep-red-800 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Edition Selector Tabs */}
          <div className="mb-10 flex flex-wrap gap-2 justify-center lg:justify-start">
            {products.map((p) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => {
                  setSelectedSlug(p.slug);
                  setQuantity(1);
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  p.slug === product.slug
                    ? 'bg-golden-500 text-white shadow-md'
                    : 'bg-white/10 text-cream-200 hover:bg-white/20'
                }`}
              >
                {p.name.replace('Hanoi Mystery Box – ', '')}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Product Image */}
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-charcoal-800 border border-golden-400/25 overflow-hidden shadow-2xl relative group">
                <img
                  src={assetUrl(product.cover_image || '/images/mystery-box.jpg')}
                  alt={product.name}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/75 via-transparent to-transparent" />
                <button
                  type="button"
                  onClick={() => setUnboxingOpen(true)}
                  className="absolute bottom-5 right-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/95 text-charcoal-700 text-sm font-semibold shadow-lg hover:bg-white transition-colors"
                >
                  <Eye className="h-4 w-4 text-deep-red-500" />
                  Xem thành phần trong hộp
                </button>
                {discountPercent > 0 && (
                  <span className="absolute top-5 left-5 px-3 py-1 rounded-full bg-deep-red-500 text-white text-xs font-bold shadow">
                    -{discountPercent}%
                  </span>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="text-white">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="golden" size="sm">
                  {product.badgeText || 'Mystery Box'}
                </Badge>
                {typeof product.stock_quantity === 'number' && (
                  <Badge variant={product.stock_quantity > 0 ? 'success' : 'danger'} size="sm">
                    {product.stock_quantity > 0
                      ? `Còn ${product.stock_quantity} hộp`
                      : 'Tạm hết hàng'}
                  </Badge>
                )}
              </div>

              <h1 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white">
                {product.name}
              </h1>
              <p className="mt-4 text-cream-200 text-lg leading-relaxed">
                {product.description}
              </p>

              {/* Highlights */}
              {product.highlights && product.highlights.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {product.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1.5 text-xs text-cream-200 bg-white/10 px-3 py-1.5 rounded-lg"
                    >
                      <Check className="h-3.5 w-3.5 text-golden-300" />
                      {h}
                    </span>
                  ))}
                </div>
              )}

              {/* Price */}
              <div className="mt-7 p-5 rounded-xl bg-white/10 backdrop-blur border border-white/15">
                {product.price ? (
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="font-heading text-3xl font-bold text-golden-300">
                      {formatPrice(product.price)}
                    </span>
                    {product.compare_price && product.compare_price > product.price && (
                      <span className="text-cream-400 line-through text-lg">
                        {formatPrice(product.compare_price)}
                      </span>
                    )}
                  </div>
                ) : (
                  <span className="text-cream-300">Liên hệ để biết giá chi tiết</span>
                )}
              </div>

              {/* Quantity & Actions */}
              <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-end gap-4">
                <div>
                  <label className="block text-cream-300 text-sm mb-2">Số lượng</label>
                  <QuantitySelector value={quantity} onChange={setQuantity} className="bg-white" />
                </div>
                <div className="flex gap-3 flex-1">
                  <Button
                    variant="golden"
                    size="lg"
                    onClick={handleAddToCart}
                    iconLeft={<ShoppingCart className="h-5 w-5" />}
                    className="flex-1"
                  >
                    Thêm vào giỏ
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={handleBuyNow}
                    className="border-white/40 text-white hover:bg-white/15 hover:text-white"
                  >
                    Mua ngay
                  </Button>
                </div>
              </div>

              {/* Delivery info */}
              <div className="mt-6 flex flex-wrap gap-5 text-sm text-cream-300">
                <span className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-golden-300" /> Giao hàng toàn quốc
                </span>
                <span className="flex items-center gap-2">
                  <RotateCcw className="h-4 w-4 text-golden-300" /> Đổi trả trong 7 ngày
                </span>
                <Link
                  href={`/explore?route=${product.routeSlug}`}
                  className="text-golden-300 hover:underline font-medium"
                >
                  Xem lộ trình địa danh →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Inside */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center">Bên trong {product.name.replace('Hanoi Mystery Box – ', '')}</h2>
          <p className="section-subheading text-center mx-auto">
            Mỗi hộp bí ẩn được thiết kế thủ công với các vật phẩm chất lượng cao phục vụ hành trình giải mã
          </p>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {product.contents.map((item) => {
              const IconComp = iconMap[item.icon] || Gift;
              return (
                <div
                  key={item.name}
                  className="p-6 rounded-xl bg-cream-50 border border-cream-200 text-center hover:shadow-lg transition-all duration-300"
                >
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-xl bg-deep-red-50">
                    <IconComp className="h-8 w-8 text-deep-red-500" />
                  </div>
                  <h3 className="mt-4 font-heading font-semibold text-charcoal-600">{item.name}</h3>
                  <p className="mt-2 text-charcoal-400 text-sm">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compare Editions */}
      <section className="py-16 lg:py-20 bg-cream-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center">So sánh các phiên bản</h2>
          <p className="section-subheading text-center mx-auto">
            Chọn phiên bản phù hợp với thời gian và sở thích khám phá của bạn
          </p>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {products.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl bg-white border p-6 flex flex-col transition-all ${
                  item.slug === product.slug
                    ? 'border-deep-red-400 ring-2 ring-deep-red-100 shadow-lg'
                    : 'border-cream-200'
                }`}
              >
                <Badge variant="golden" size="sm" className="self-start mb-3">
                  {item.badgeText}
                </Badge>
                <h3 className="font-heading text-xl font-bold text-charcoal-600">{item.name}</h3>
                <p className="mt-2 text-sm text-charcoal-400 flex-1">{item.short_description}</p>
                <p className="mt-4 font-heading text-2xl font-bold text-deep-red-500">
                  {item.price ? formatPrice(item.price) : 'Liên hệ'}
                </p>
                <div className="mt-5 flex gap-2">
                  <Button
                    variant={item.slug === product.slug ? 'primary' : 'outline'}
                    size="sm"
                    fullWidth
                    onClick={() => {
                      setSelectedSlug(item.slug);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    {item.slug === product.slug ? 'Đang chọn' : 'Chọn phiên bản'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center">Câu hỏi thường gặp</h2>
          <p className="section-subheading text-center mx-auto">Giải đáp thắc mắc về Mystery Box</p>

          <div className="mt-10">
            <Accordion
              items={product.faq.map((faq, i) => ({
                id: `faq-${i}`,
                title: faq.question,
                content: faq.answer,
              }))}
            />
          </div>
        </div>
      </section>

      {/* Unboxing Preview Modal */}
      <Modal
        isOpen={unboxingOpen}
        onClose={() => setUnboxingOpen(false)}
        title={`Khám phá bên trong: ${product.name}`}
        size="lg"
      >
        <div className="space-y-6">
          <div className="aspect-video rounded-xl overflow-hidden border border-cream-200">
            <img
              src={assetUrl(product.cover_image || '/images/mystery-box.jpg')}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {product.contents.map((item) => {
              const IconComp = iconMap[item.icon] || Gift;
              return (
                <div key={item.name} className="flex gap-3 p-3 rounded-xl bg-cream-50 border border-cream-200">
                  <div className="w-10 h-10 rounded-lg bg-deep-red-50 flex items-center justify-center shrink-0">
                    <IconComp className="h-5 w-5 text-deep-red-500" />
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-charcoal-600 text-sm">{item.name}</p>
                    <p className="text-xs text-charcoal-400 mt-0.5">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setUnboxingOpen(false)}>
              Đóng
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setUnboxingOpen(false);
                handleAddToCart();
              }}
            >
              Thêm hộp này vào giỏ
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default function BoxPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-28 min-h-screen bg-cream-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-deep-red-500" />
        </div>
      }
    >
      <BoxPageContent />
    </Suspense>
  );
}

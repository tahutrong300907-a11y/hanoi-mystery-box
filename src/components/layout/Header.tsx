'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  Search,
  ShoppingBag,
  User,
  LogOut,
  Package,
  ChevronDown,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { NAV_ITEMS } from '@/constants';
import { useAuth } from '@/hooks/use-auth';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/Button';
import { SearchOverlay } from '@/components/layout/SearchOverlay';
import { ScrollProgressBar } from '@/components/ui/MotionPrimitives';

export function Header() {
  const pathname = usePathname();
  const { user, profile, signOut, isLoading: authLoading } = useAuth();
  const { itemCount } = useCart();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const userMenuRef = useRef<HTMLDivElement>(null);

  const isHomePage = pathname === '/';

  /* ----- Scroll listener ----- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ----- Close mobile nav on route change ----- */
  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

  /* ----- Close user menu on outside click ----- */
  useEffect(() => {
    function handleClickOutside(e: globalThis.MouseEvent) {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(e.target as Node)
      ) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  /* ----- Keyboard shortcut for search ----- */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  /* ----- Lock body when mobile menu open ----- */
  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add('scroll-locked');
    } else {
      document.body.classList.remove('scroll-locked');
    }
    return () => document.body.classList.remove('scroll-locked');
  }, [mobileOpen]);

  const headerBg =
    isHomePage && !scrolled
      ? 'bg-transparent'
      : 'bg-white/95 backdrop-blur-md shadow-sm';

  const textColor =
    isHomePage && !scrolled ? 'text-white' : 'text-charcoal-600';

  return (
    <>
      <ScrollProgressBar />
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
          headerBg
        )}
      >
        <div className="mx-auto max-w-7xl container-padding">
          <div className="flex h-16 items-center justify-between lg:h-20">
            {/* ---- Logo ---- */}
            <Link href="/" className="shrink-0 group" aria-label="Trang chủ Hanoi Mystery Box">
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    'flex h-9 w-9 items-center justify-center rounded-lg font-heading text-sm font-bold transition-colors',
                    isHomePage && !scrolled
                      ? 'bg-white/20 text-white border border-white/30'
                      : 'bg-deep-red-500 text-white'
                  )}
                >
                  HM
                </div>
                <div>
                  <span
                    className={cn(
                      'block font-heading text-base font-bold leading-tight tracking-wide transition-colors',
                      textColor
                    )}
                  >
                    HANOI
                  </span>
                  <span
                    className={cn(
                      'block text-[10px] font-semibold uppercase tracking-[0.2em] leading-tight transition-colors',
                      isHomePage && !scrolled
                        ? 'text-golden-200'
                        : 'text-golden-500'
                    )}
                  >
                    Mystery Box
                  </span>
                </div>
              </div>
            </Link>

            {/* ---- Desktop Nav ---- */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Menu chính"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'relative whitespace-nowrap px-2.5 xl:px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                      isActive
                        ? isHomePage && !scrolled
                          ? 'text-white bg-white/15'
                          : 'text-deep-red-500 bg-deep-red-50'
                        : cn(textColor, 'hover:bg-black/5')
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* ---- Right actions ---- */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Search */}
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Tìm kiếm (Ctrl+K)"
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-lg transition-colors',
                  textColor,
                  'hover:bg-black/5'
                )}
              >
                <Search className="h-5 w-5" />
              </button>

              {/* Cart */}
              <Link
                href="/checkout"
                aria-label={`Giỏ hàng, ${itemCount} sản phẩm`}
                className={cn(
                  'relative flex h-9 w-9 items-center justify-center rounded-lg transition-colors',
                  textColor,
                  'hover:bg-black/5'
                )}
              >
                <ShoppingBag className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-deep-red-500 px-1 text-[10px] font-bold text-white">
                    {itemCount > 99 ? '99+' : itemCount}
                  </span>
                )}
              </Link>

              {/* User menu */}
              <div ref={userMenuRef} className="relative hidden sm:block">
                {authLoading ? (
                  <div className="h-9 w-9 rounded-lg bg-cream-300 animate-pulse" />
                ) : user ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setUserMenuOpen((prev) => !prev)}
                      aria-label="Menu tài khoản"
                      aria-expanded={userMenuOpen}
                      className={cn(
                        'flex items-center gap-1.5 rounded-lg px-2 py-1.5 transition-colors',
                        textColor,
                        'hover:bg-black/5'
                      )}
                    >
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-deep-red-100 text-deep-red-500">
                        <User className="h-4 w-4" />
                      </div>
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>

                    {userMenuOpen && (
                      <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-cream-300 bg-white py-2 shadow-xl animate-slide-down">
                        <div className="px-4 py-2 border-b border-cream-200">
                          <p className="text-sm font-medium text-charcoal-600 truncate">
                            {profile?.full_name || 'Người dùng'}
                          </p>
                          <p className="text-xs text-charcoal-300 truncate">
                            {user.email}
                          </p>
                        </div>
                        <Link
                          href="/account"
                          className="flex items-center gap-2 px-4 py-2.5 text-sm text-charcoal-500 hover:bg-cream-100 transition-colors"
                        >
                          <User className="h-4 w-4" />
                          Tài khoản
                        </Link>
                        <Link
                          href="/account/orders"
                          className="flex items-center gap-2 px-4 py-2.5 text-sm text-charcoal-500 hover:bg-cream-100 transition-colors"
                        >
                          <Package className="h-4 w-4" />
                          Đơn hàng
                        </Link>
                        <div className="border-t border-cream-200 mt-1 pt-1">
                          <button
                            type="button"
                            onClick={signOut}
                            className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-deep-red-500 hover:bg-deep-red-50 transition-colors"
                          >
                            <LogOut className="h-4 w-4" />
                            Đăng xuất
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href="/login"
                    className={cn(
                      'flex h-9 w-9 items-center justify-center rounded-lg transition-colors',
                      textColor,
                      'hover:bg-black/5'
                    )}
                    aria-label="Đăng nhập"
                  >
                    <User className="h-5 w-5" />
                  </Link>
                )}
              </div>

              {/* CTA */}
              <Link href="/box" className="hidden md:block">
                <Button size="sm" variant="primary">
                  Đặt hộp ngay
                </Button>
              </Link>

              {/* Mobile hamburger */}
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Mở menu"
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-lg lg:hidden transition-colors',
                  textColor,
                  'hover:bg-black/5'
                )}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ============================================
          MOBILE DRAWER
          ============================================ */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-charcoal-900/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer */}
          <nav
            className="absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl animate-slide-down overflow-y-auto"
            aria-label="Menu di động"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-cream-200">
              <span className="font-heading text-lg font-bold text-charcoal-600">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Đóng menu"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-charcoal-400 hover:bg-cream-100 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-3 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-deep-red-50 text-deep-red-500'
                        : 'text-charcoal-500 hover:bg-cream-100'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="border-t border-cream-200 px-5 py-4 space-y-3">
              {user ? (
                <>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-deep-red-100 text-deep-red-500">
                      <User className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-charcoal-600">
                        {profile?.full_name || 'Người dùng'}
                      </p>
                      <p className="text-xs text-charcoal-300">{user.email}</p>
                    </div>
                  </div>
                  <Link href="/account" className="block">
                    <Button variant="outline" fullWidth size="sm">
                      Tài khoản
                    </Button>
                  </Link>
                  <button type="button" onClick={signOut} className="w-full">
                    <Button variant="ghost" fullWidth size="sm">
                      Đăng xuất
                    </Button>
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="block">
                    <Button variant="outline" fullWidth size="sm">
                      Đăng nhập
                    </Button>
                  </Link>
                  <Link href="/register" className="block">
                    <Button variant="primary" fullWidth size="sm">
                      Đăng ký
                    </Button>
                  </Link>
                </>
              )}
              <Link href="/box" className="block">
                <Button variant="golden" fullWidth size="md">
                  Đặt hộp ngay
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}

      {/* ---- Search overlay ---- */}
      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}

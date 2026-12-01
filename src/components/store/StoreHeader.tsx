import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { AdminPage, StorePage } from '../../types';

export const StoreHeader: React.FC = () => {
  const {
    storePage,
    navigateStore,
    navigateAdmin,
    cartCount,
    setCartOpen,
  } = usePrototype();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handlePhilosophyClick = () => {
    setMobileMenuOpen(false);
    if (storePage !== StorePage.Home) {
      navigateStore(StorePage.Home);
      setTimeout(() => {
        document.getElementById('brand-philosophy')?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.getElementById('brand-philosophy')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#111110]/10 bg-[#F7F5F0]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => navigateStore(StorePage.Home)}
          className="font-display text-2xl font-semibold tracking-[0.06em] text-[#111110] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111110]"
        >
          GOD&apos;S LOV8
        </button>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#575550]"
        >
          <button
            type="button"
            onClick={() => navigateStore(StorePage.Shop)}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#111110] ${
              storePage === StorePage.Shop || storePage === StorePage.ProductDetail
                ? 'text-[#111110] underline underline-offset-4'
                : ''
            }`}
          >
            Shop
          </button>
          <button
            type="button"
            onClick={handlePhilosophyClick}
            className="whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#111110]"
          >
            Philosophy
          </button>
          <button
            type="button"
            onClick={() => navigateStore(StorePage.TrackOrder)}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#111110] ${
              storePage === StorePage.TrackOrder || storePage === StorePage.OrderConfirmation
                ? 'text-[#111110] underline underline-offset-4'
                : ''
            }`}
          >
            Track Order
          </button>
          <button
            type="button"
            onClick={() => navigateAdmin(AdminPage.Overview)}
            className="whitespace-nowrap shrink-0 cursor-pointer text-[#8A6A3E] transition-colors hover:text-[#111110]"
          >
            Owner Portal
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex min-h-[40px] items-center gap-2 border border-[#111110] bg-[#111110] px-4 py-2 text-xs font-medium tracking-wide text-[#F7F5F0] transition-colors hover:bg-[#2B2B29] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111110] focus-visible:ring-offset-2"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">Bag ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#111110]/15 text-[#111110] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#111110]/10 bg-[#F7F5F0] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigateStore(StorePage.Shop);
              }}
              className="flex min-h-[44px] items-center text-left text-sm font-medium text-[#111110]"
            >
              Shop Collection
            </button>
            <button
              type="button"
              onClick={handlePhilosophyClick}
              className="flex min-h-[44px] items-center text-left text-sm font-medium text-[#111110]"
            >
              Philosophy
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigateStore(StorePage.TrackOrder);
              }}
              className="flex min-h-[44px] items-center text-left text-sm font-medium text-[#111110]"
            >
              Track Order
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigateAdmin(AdminPage.Overview);
              }}
              className="flex min-h-[44px] items-center text-left text-sm font-medium text-[#8A6A3E]"
            >
              Owner Portal (Admin Prototype)
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

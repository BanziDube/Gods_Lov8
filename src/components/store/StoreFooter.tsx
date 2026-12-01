import React from 'react';
import { BRAND_INFO } from '../../data/demoData';
import { usePrototype } from '../../context/PrototypeContext';
import { AdminPage, StorePage } from '../../types';

export const StoreFooter: React.FC = () => {
  const { navigateStore, navigateAdmin } = usePrototype();

  return (
    <footer className="border-t border-[#111110]/10 bg-[#111110] text-[#F7F5F0]">
      <div className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-medium tracking-[0.06em]">
              {BRAND_INFO.name}
            </p>
            <p className="mt-1.5 text-xs tracking-[0.18em] text-[#F7F5F0]/65">
              {BRAND_INFO.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F7F5F0]/75">
              Contemporary Christian fashion and lifestyle brand originating from Africa. Crafted on
              demand with purpose, agape love, and quiet conviction.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-[0.14em] text-[#F7F5F0]/60">
              NAVIGATION
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F5F0]/85">
              <li>
                <button
                  type="button"
                  onClick={() => navigateStore(StorePage.Home)}
                  className="hover:underline underline-offset-4 cursor-pointer"
                >
                  Homepage
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateStore(StorePage.Shop)}
                  className="hover:underline underline-offset-4 cursor-pointer"
                >
                  Shop Collection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateStore(StorePage.TrackOrder)}
                  className="hover:underline underline-offset-4 cursor-pointer"
                >
                  Track Order &amp; EFT
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateAdmin(AdminPage.Overview)}
                  className="text-[#E5C99B] hover:underline underline-offset-4 cursor-pointer"
                >
                  Owner Operations Portal
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] text-[#F7F5F0]/60">
              STUDIO &amp; CONTACT (PROTOTYPE)
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F5F0]/85">
              <li>Studio Enquiries: studio@godslov8-demo.example</li>
              <li>Fulfilment: Paxi Parcel Point or Studio Self-Collection</li>
              <li>Production Window: Approx. 3 business days after EFT verification</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#F7F5F0]/10 pt-6 text-xs text-[#F7F5F0]/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BRAND_INFO.name} · Stakeholder Validation Prototype
          </p>
          <p>
            Fictional prices, banking details, and sample orders for product concept review only.
          </p>
        </div>
      </div>
    </footer>
  );
};

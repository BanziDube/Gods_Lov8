import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  LayoutGrid,
  Package,
  RotateCcw,
  ShoppingCart,
  X,
} from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { AdminPage, ChangeRequestStatus, StorePage } from '../../types';

const WALKTHROUGH_STEPS = [
  '1. Start on Storefront Homepage — introduce GOD\'S LOV8 and "SINCE THE BEGINNING OF TIM8".',
  '2. Open Shop — browse made-to-order sample garments & filter by category.',
  '3. Open a Product Detail Page — select size & colour, review 3-day production & EFT rules, click Add to Bag.',
  '4. Proceed to Checkout — test Paxi Delivery (configurable fee) vs Self-Collection.',
  '5. Submit Prototype Order — view fictional EFT payment instructions and order number.',
  '6. Switch to Owner Portal — locate the new order in Order Management.',
  '7. Attempt Start Production before confirming EFT — observe the business rule lock.',
  '8. Confirm EFT Payment — watch Start Production unlock.',
  '9. Move order to In Production (~3 business days), then Ready, then Record Paxi Dispatch / Self-Collection.',
  '10. Inspect Order GL8-2026-1043 to demonstrate Change/Cancellation approval after production begins.',
  '11. Open Products in Owner Portal — adjust a price and verify historical orders retain their purchase price.',
];

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    adminPage,
    navigateAdmin,
    navigateStore,
    orders,
    resetDemoState,
  } = usePrototype();
  const [guideOpen, setGuideOpen] = useState(false);

  const pendingApprovals = orders.filter(
    (o) => o.changeRequest?.status === ChangeRequestStatus.PendingOwnerApproval
  ).length;

  const breadcrumbLabel =
    adminPage === AdminPage.Overview
      ? 'Overview'
      : adminPage === AdminPage.Orders
      ? 'Order Management'
      : adminPage === AdminPage.OrderDetail
      ? 'Order Detail'
      : 'Product Catalogue';

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111110] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full border-b border-[#111110]/10 bg-[#111110] text-[#F7F5F0] lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r lg:min-h-screen flex flex-col justify-between">
        <div>
          <div className="border-b border-[#F7F5F0]/10 px-6 py-5">
            <p className="font-display text-2xl font-medium tracking-[0.06em]">
              GOD&apos;S LOV8
            </p>
            <p className="mt-0.5 text-[11px] tracking-[0.12em] text-[#F7F5F0]/60">
              OWNER PORTAL · PROTOTYPE
            </p>
          </div>

          <nav aria-label="Admin navigation" className="p-4 space-y-1">
            <button
              type="button"
              onClick={() => navigateAdmin(AdminPage.Overview)}
              className={`flex w-full min-h-[42px] items-center gap-3 px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                adminPage === AdminPage.Overview
                  ? 'bg-[#F7F5F0] text-[#111110]'
                  : 'text-[#F7F5F0]/75 hover:bg-[#F7F5F0]/10 hover:text-[#F7F5F0]'
              }`}
            >
              <LayoutGrid className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Dashboard Overview</span>
            </button>

            <button
              type="button"
              onClick={() => navigateAdmin(AdminPage.Orders)}
              className={`flex w-full min-h-[42px] items-center justify-between gap-3 px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                adminPage === AdminPage.Orders || adminPage === AdminPage.OrderDetail
                  ? 'bg-[#F7F5F0] text-[#111110]'
                  : 'text-[#F7F5F0]/75 hover:bg-[#F7F5F0]/10 hover:text-[#F7F5F0]'
              }`}
            >
              <span className="flex items-center gap-3">
                <ShoppingCart className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Orders &amp; Production</span>
              </span>
              {pendingApprovals > 0 && (
                <span className="font-mono-tabular text-[11px] text-[#E5C99B]">
                  ({pendingApprovals})
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => navigateAdmin(AdminPage.Products)}
              className={`flex w-full min-h-[42px] items-center gap-3 px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                adminPage === AdminPage.Products
                  ? 'bg-[#F7F5F0] text-[#111110]'
                  : 'text-[#F7F5F0]/75 hover:bg-[#F7F5F0]/10 hover:text-[#F7F5F0]'
              }`}
            >
              <Package className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Product Management</span>
            </button>
          </nav>
        </div>

        <div className="border-t border-[#F7F5F0]/10 p-4 space-y-2">
          <button
            type="button"
            onClick={() => setGuideOpen(true)}
            className="flex w-full min-h-[40px] items-center gap-2.5 border border-[#F7F5F0]/20 px-3.5 py-2 text-xs font-medium text-[#F7F5F0]/85 transition-colors hover:bg-[#F7F5F0]/10 cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Meeting Walkthrough</span>
          </button>

          <button
            type="button"
            onClick={resetDemoState}
            className="flex w-full min-h-[40px] items-center gap-2.5 border border-[#F7F5F0]/15 px-3.5 py-2 text-xs font-medium text-[#F7F5F0]/70 transition-colors hover:bg-[#F7F5F0]/10 hover:text-[#F7F5F0] cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Reset Demo Data</span>
          </button>

          <button
            type="button"
            onClick={() => navigateStore(StorePage.Home)}
            className="flex w-full min-h-[40px] items-center gap-2.5 bg-[#8A6A3E] px-3.5 py-2 text-xs font-medium text-[#F7F5F0] transition-colors hover:bg-[#775B34] cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Return to Storefront</span>
          </button>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#111110]/10 bg-white px-6 py-4 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-[#575550]">
            <span className="font-medium text-[#111110]">Operations</span>
            <span aria-hidden="true">/</span>
            <span>{breadcrumbLabel}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline text-[#8A6A3E]">
              Demonstration Data (No Real Auth or Database)
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigateStore(StorePage.Shop)}
            className="border border-[#111110]/20 bg-[#F7F5F0] px-3.5 py-1.5 text-xs font-medium text-[#111110] transition-colors hover:bg-[#EAE6DE] cursor-pointer whitespace-nowrap shrink-0"
          >
            View Customer Storefront
          </button>
        </header>

        <main className="flex-1 p-6 lg:p-8">{children}</main>
      </div>

      {/* Stakeholder Meeting Walkthrough Drawer */}
      {guideOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Meeting walkthrough">
          <div
            className="fixed inset-0 bg-[#111110]/40"
            onClick={() => setGuideOpen(false)}
          />
          <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-white border-l border-[#111110]/15 p-6 shadow-xl overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#111110]/10 pb-4">
              <div>
                <h2 className="font-display text-2xl font-medium text-[#111110]">
                  Stakeholder Walkthrough
                </h2>
                <p className="text-xs text-[#575550]">
                  Guided validation flow for the business owner meeting
                </p>
              </div>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                aria-label="Close walkthrough"
                className="flex h-9 w-9 items-center justify-center border border-[#111110]/15 text-[#111110] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ol className="mt-6 space-y-3.5 text-xs leading-relaxed text-[#575550]">
              {WALKTHROUGH_STEPS.map((step) => (
                <li key={step} className="border-b border-[#111110]/10 pb-3">
                  {step}
                </li>
              ))}
            </ol>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setGuideOpen(false);
                  navigateStore(StorePage.Home);
                }}
                className="flex-1 bg-[#111110] px-4 py-2.5 text-xs font-medium text-[#F7F5F0] cursor-pointer"
              >
                Start at Homepage
              </button>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                className="border border-[#111110]/20 px-4 py-2.5 text-xs font-medium text-[#111110] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

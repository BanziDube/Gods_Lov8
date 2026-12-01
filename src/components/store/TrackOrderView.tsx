import React, { useState } from 'react';
import { usePrototype } from '../../context/PrototypeContext';
import { formatZar } from '../../utils/format';
import { OrderConfirmationPanel } from './OrderConfirmationView';

export const TrackOrderView: React.FC = () => {
  const { orders, lastCreatedOrderId } = usePrototype();
  const [selectedId, setSelectedId] = useState<string>(
    lastCreatedOrderId || orders[0]?.id || ''
  );
  const [lookupInput, setLookupInput] = useState('');
  const [lookupError, setLookupError] = useState<string | null>(null);

  const activeOrder = orders.find((o) => o.id === selectedId) ?? orders[0];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = lookupInput.trim().toLowerCase();
    if (!q) return;
    const match = orders.find(
      (o) =>
        o.orderNumber.toLowerCase() === q ||
        o.customerName.toLowerCase().includes(q)
    );
    if (match) {
      setSelectedId(match.id);
      setLookupError(null);
    } else {
      setLookupError(`No prototype order matching "${lookupInput}". Try e.g. GL8-2026-1043.`);
    }
  };

  return (
    <section className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-16">
      <div className="border-b border-[#111110]/10 pb-8">
        <p className="text-xs font-medium tracking-[0.16em] text-[#8A6A3E]">
          ORDER STATUS &amp; EFT TRACKING
        </p>
        <div className="mt-2 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="font-display text-4xl font-medium text-[#111110]">
              Track Your Made-to-Order Garment
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#575550]">
              Inspect fictional sample orders or the order you just created during this meeting to
              demonstrate live status updates from the Owner Portal.
            </p>
          </div>

          <form onSubmit={handleSearch} className="flex w-full max-w-sm gap-2">
            <input
              type="text"
              value={lookupInput}
              onChange={(e) => setLookupInput(e.target.value)}
              placeholder="Order no. (e.g. GL8-2026-1043)"
              className="flex-1 min-h-[40px] border border-[#111110]/20 bg-white px-3.5 py-2 font-mono-tabular text-xs text-[#111110] focus:border-[#111110] focus:outline-none"
            />
            <button
              type="submit"
              className="min-h-[40px] bg-[#111110] px-4 py-2 text-xs font-medium text-[#F7F5F0] hover:bg-[#2B2B29] cursor-pointer whitespace-nowrap shrink-0"
            >
              Find Order
            </button>
          </form>
        </div>

        {lookupError && (
          <p className="mt-3 text-xs font-medium text-[#B91C1C]">{lookupError}</p>
        )}

        {/* Quick Demo Order Selector for Stakeholder Meeting */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="text-xs text-[#575550] mr-1">Demo Orders:</span>
          {orders.map((ord) => (
            <button
              key={ord.id}
              type="button"
              onClick={() => {
                setSelectedId(ord.id);
                setLookupError(null);
              }}
              className={`px-3 py-1.5 font-mono-tabular text-xs transition-colors cursor-pointer whitespace-nowrap ${
                activeOrder?.id === ord.id
                  ? 'bg-[#111110] text-[#F7F5F0]'
                  : 'border border-[#111110]/15 bg-white text-[#575550] hover:text-[#111110]'
              }`}
            >
              {ord.orderNumber} · {formatZar(ord.totalZar)}
            </button>
          ))}
        </div>
      </div>

      {activeOrder && (
        <div className="mt-8">
          <OrderConfirmationPanel
            order={activeOrder}
            headingKicker="CUSTOMER TRACKING VIEW"
          />
        </div>
      )}
    </section>
  );
};

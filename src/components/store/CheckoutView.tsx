import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PAXI_DELIVERY_OPTIONS } from '../../data/demoData';
import { usePrototype } from '../../context/PrototypeContext';
import { FulfilmentMethod, StorePage } from '../../types';
import { formatZar } from '../../utils/format';
import { ProductMedia } from '../ProductMedia';

export const CheckoutView: React.FC = () => {
  const { cart, cartSubtotalZar, navigateStore, placeOrder } = usePrototype();

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [fulfilmentMethod, setFulfilmentMethod] = useState<FulfilmentMethod>(
    FulfilmentMethod.Paxi
  );
  const [selectedPaxiOptionId, setSelectedPaxiOptionId] = useState<string>(
    PAXI_DELIVERY_OPTIONS[0].id
  );
  const [customDeliveryFee, setCustomDeliveryFee] = useState<string>(
    String(PAXI_DELIVERY_OPTIONS[0].feeZar)
  );
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const deliveryChargeZar =
    fulfilmentMethod === FulfilmentMethod.SelfCollection
      ? 0
      : Math.max(0, Number(customDeliveryFee) || 0);

  const totalPayableZar = cartSubtotalZar + deliveryChargeZar;

  const handleSelectPaxiOption = (optionId: string) => {
    setSelectedPaxiOptionId(optionId);
    const found = PAXI_DELIVERY_OPTIONS.find((o) => o.id === optionId);
    if (found) {
      setCustomDeliveryFee(String(found.feeZar));
    }
  };

  const fillFictionalSample = () => {
    setCustomerName('Lethabo Sithole (Demo)');
    setCustomerEmail('lethabo.demo@example.co.za');
    setCustomerPhone('+27 82 000 0198');
    if (fulfilmentMethod === FulfilmentMethod.Paxi && !deliveryAddress.trim()) {
      setDeliveryAddress('Paxi Point: PEP Rosebank Mall, Johannesburg (Demo Code: P3014)');
    }
    setFormError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim() || !customerPhone.trim()) {
      setFormError('Please enter fictional customer name, email, and contact number.');
      return;
    }
    if (
      fulfilmentMethod === FulfilmentMethod.Paxi &&
      !deliveryAddress.trim()
    ) {
      setFormError('Please enter a Paxi parcel point or delivery address.');
      return;
    }

    placeOrder({
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim(),
      fulfilmentMethod,
      deliveryAddress: deliveryAddress.trim(),
      deliveryChargeZar,
    });
  };

  if (cart.length === 0) {
    return (
      <section className="mx-auto max-w-[960px] px-6 py-20 text-center">
        <h1 className="font-display text-4xl font-medium text-[#111110]">Your bag is empty</h1>
        <p className="mt-3 text-sm text-[#575550]">
          Add a sample garment from the catalogue before proceeding through the checkout prototype.
        </p>
        <button
          type="button"
          onClick={() => navigateStore(StorePage.Shop)}
          className="mt-6 bg-[#111110] px-6 py-3 text-xs font-medium text-[#F7F5F0] hover:bg-[#2B2B29] cursor-pointer"
        >
          Browse Catalogue
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-16">
      <button
        type="button"
        onClick={() => navigateStore(StorePage.Shop)}
        className="inline-flex items-center gap-2 text-xs font-medium text-[#575550] transition-colors hover:text-[#111110] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Return to Shop</span>
      </button>

      <div className="mt-6 flex flex-col gap-3 border-b border-[#111110]/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.16em] text-[#8A6A3E]">
            SIMULATED CHECKOUT PROTOTYPE
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium text-[#111110]">
            Order &amp; Fulfilment Details
          </h1>
          <p className="mt-1 text-sm text-[#575550]">
            Use fictional demonstration details only. No real payment or courier API is connected.
          </p>
        </div>

        <button
          type="button"
          onClick={fillFictionalSample}
          className="self-start border border-[#111110]/25 bg-white px-4 py-2 text-xs font-medium text-[#111110] transition-colors hover:bg-[#EAE6DE] cursor-pointer whitespace-nowrap shrink-0"
        >
          Fill Fictional Demo Details
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Customer & Fulfilment Form */}
        <div className="space-y-8 lg:col-span-7">
          <div className="border border-[#111110]/10 bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl font-medium text-[#111110]">
              01. Customer Information (Fictional)
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="checkout-name" className="block text-xs font-medium text-[#111110]">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Lethabo Sithole (Demo)"
                  className="mt-1.5 w-full min-h-[42px] border border-[#111110]/20 bg-[#F7F5F0]/40 px-3.5 py-2 text-sm text-[#111110] focus:border-[#111110] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-email" className="block text-xs font-medium text-[#111110]">
                  Email Address
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="e.g. demo@example.co.za"
                  className="mt-1.5 w-full min-h-[42px] border border-[#111110]/20 bg-[#F7F5F0]/40 px-3.5 py-2 text-sm text-[#111110] focus:border-[#111110] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-xs font-medium text-[#111110]">
                  Contact Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="e.g. +27 82 000 0000"
                  className="mt-1.5 w-full min-h-[42px] border border-[#111110]/20 bg-[#F7F5F0]/40 px-3.5 py-2 text-sm text-[#111110] focus:border-[#111110] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="border border-[#111110]/10 bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl font-medium text-[#111110]">
              02. Fulfilment Method
            </h2>
            <p className="mt-1 text-xs text-[#575550]">
              Select Paxi parcel delivery (owner-arranged shipment) or studio self-collection.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setFulfilmentMethod(FulfilmentMethod.Paxi)}
                className={`border p-4 text-left transition-colors cursor-pointer ${
                  fulfilmentMethod === FulfilmentMethod.Paxi
                    ? 'border-[#111110] bg-[#F7F5F0]'
                    : 'border-[#111110]/15 bg-white hover:border-[#111110]/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#111110]">Paxi Delivery</span>
                  <span className="font-mono-tabular text-xs font-medium text-[#111110]">
                    {formatZar(Number(customDeliveryFee) || 0)}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#575550]">
                  Delivered to your nominated PEP / Paxi point. Arranged manually by the studio owner.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setFulfilmentMethod(FulfilmentMethod.SelfCollection)}
                className={`border p-4 text-left transition-colors cursor-pointer ${
                  fulfilmentMethod === FulfilmentMethod.SelfCollection
                    ? 'border-[#111110] bg-[#F7F5F0]'
                    : 'border-[#111110]/15 bg-white hover:border-[#111110]/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#111110]">Self-Collection</span>
                  <span className="font-mono-tabular text-xs font-medium text-[#111110]">R 0</span>
                </div>
                <p className="mt-1.5 text-xs text-[#575550]">
                  Collect directly from the GOD&apos;S LOV8 studio once production is complete.
                </p>
              </button>
            </div>

            {fulfilmentMethod === FulfilmentMethod.Paxi ? (
              <div className="mt-6 space-y-5 border-t border-[#111110]/10 pt-6">
                <div>
                  <label htmlFor="paxi-address" className="block text-xs font-medium text-[#111110]">
                    Paxi Point / Delivery Address
                  </label>
                  <input
                    id="paxi-address"
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="e.g. PEP Sandton City Paxi Point (P4120) or street address"
                    className="mt-1.5 w-full min-h-[42px] border border-[#111110]/20 bg-[#F7F5F0]/40 px-3.5 py-2 text-sm text-[#111110] focus:border-[#111110] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <p className="text-xs font-medium text-[#111110]">
                    Configurable Prototype Paxi Charge
                  </p>
                  <p className="mt-0.5 text-xs text-[#575550]">
                    Prototype assumption: Actual Paxi rates may vary, so this fee is configurable for validation.
                  </p>

                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {PAXI_DELIVERY_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectPaxiOption(opt.id)}
                        className={`border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                          selectedPaxiOptionId === opt.id
                            ? 'border-[#111110] bg-[#F7F5F0] text-[#111110]'
                            : 'border-[#111110]/15 text-[#575550] hover:border-[#111110]/40'
                        }`}
                      >
                        <div className="flex items-center justify-between font-medium text-[#111110]">
                          <span>{opt.label}</span>
                          <span className="font-mono-tabular">{formatZar(opt.feeZar)}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center gap-3">
                    <label htmlFor="custom-paxi-fee" className="text-xs text-[#575550] whitespace-nowrap">
                      Adjust Prototype Charge (ZAR):
                    </label>
                    <input
                      id="custom-paxi-fee"
                      type="number"
                      min={0}
                      max={500}
                      value={customDeliveryFee}
                      onChange={(e) => setCustomDeliveryFee(e.target.value)}
                      className="w-28 min-h-[36px] border border-[#111110]/20 bg-white px-3 py-1 font-mono-tabular text-xs text-[#111110] focus:border-[#111110] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-6 border-t border-[#111110]/10 pt-5 text-xs text-[#575550]">
                <p className="font-medium text-[#111110]">Self-Collection Arrangement</p>
                <p className="mt-1">
                  Collection coordinates are shared after EFT confirmation and the 3-business-day
                  production window completes.
                </p>
              </div>
            )}
          </div>

          {formError && (
            <div className="border border-[#B91C1C]/40 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#B91C1C]">
              {formError}
            </div>
          )}
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
          <div className="border border-[#111110]/10 bg-white p-6 sm:p-8 lg:sticky lg:top-24">
            <h2 className="font-display text-2xl font-medium text-[#111110]">Order Summary</h2>
            <ul className="mt-5 divide-y divide-[#111110]/10">
              {cart.map((item) => (
                <li key={item.id} className="flex items-center gap-4 py-4 first:pt-0">
                  <div className="w-16 shrink-0">
                    <ProductMedia
                      imageUrl={item.imageUrl}
                      title={item.productName}
                      aspectClass="aspect-[4/3]"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-medium text-[#111110]">{item.productName}</p>
                    <p className="text-xs text-[#575550]">
                      {item.size} <span aria-hidden="true">·</span> {item.colour}{' '}
                      <span aria-hidden="true">·</span> Qty {item.quantity}
                    </p>
                  </div>
                  <p className="font-mono-tabular text-sm font-medium text-[#111110] whitespace-nowrap">
                    {formatZar(item.unitPriceZar * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2.5 border-t border-[#111110]/10 pt-5 text-sm">
              <div className="flex items-center justify-between text-[#575550]">
                <span>Merchandise Subtotal</span>
                <span className="font-mono-tabular text-[#111110]">
                  {formatZar(cartSubtotalZar)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#575550]">
                <span>Delivery Charge ({fulfilmentMethod})</span>
                <span className="font-mono-tabular text-[#111110]">
                  {formatZar(deliveryChargeZar)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#111110]/10 pt-3 text-base font-semibold text-[#111110]">
                <span>Total Payable (EFT)</span>
                <span className="font-mono-tabular">{formatZar(totalPayableZar)}</span>
              </div>
            </div>

            <div className="mt-6 bg-[#F7F5F0] p-4 text-xs leading-relaxed text-[#575550]">
              <p className="font-semibold text-[#111110]">EFT Payment &amp; Production Rule</p>
              <p className="mt-1">
                Upon placing this prototype order, you will receive fictional EFT instructions.
                Manufacturing (~3 business days) begins only after the business owner confirms full
                EFT payment.
              </p>
            </div>

            <button
              type="submit"
              className="mt-6 w-full min-h-[46px] bg-[#111110] px-6 py-3 text-xs font-medium tracking-wide text-[#F7F5F0] transition-colors hover:bg-[#2B2B29] cursor-pointer"
            >
              Confirm Prototype Order &amp; View EFT Details
            </button>
          </div>
        </div>
      </form>
    </section>
  );
};

import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { FICTIONAL_EFT_BANKING } from '../../data/demoData';
import { usePrototype } from '../../context/PrototypeContext';
import {
  AdminPage,
  ChangeRequestType,
  Order,
  OrderStatus,
  PaymentStatus,
  StorePage,
} from '../../types';
import { formatDateTime, formatZar } from '../../utils/format';

const ORDER_STEPS: OrderStatus[] = [
  OrderStatus.AwaitingPayment,
  OrderStatus.PaymentVerification,
  OrderStatus.Paid,
  OrderStatus.InProduction,
  OrderStatus.ReadyForFulfilment,
  OrderStatus.Dispatched,
  OrderStatus.Completed,
];

interface OrderStatusViewProps {
  order: Order;
  headingKicker?: string;
}

export const OrderProgressTracker: React.FC<{ status: OrderStatus }> = ({ status }) => {
  if (status === OrderStatus.Cancelled) {
    return (
      <div className="border border-[#B91C1C]/30 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#B91C1C]">
        Order Status: Cancelled (Approved by Business Owner)
      </div>
    );
  }

  const activeIndex = ORDER_STEPS.indexOf(status);

  return (
    <div className="overflow-x-auto pb-2">
      <div className="grid min-w-[680px] grid-cols-7 gap-2">
        {ORDER_STEPS.map((step, idx) => {
          const isCompleted = idx < activeIndex;
          const isCurrent = idx === activeIndex;
          return (
            <div key={step} className="flex flex-col">
              <div className="flex items-center gap-2">
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center border font-mono-tabular text-[11px] font-medium ${
                    isCurrent
                      ? 'border-[#111110] bg-[#111110] text-[#F7F5F0]'
                      : isCompleted
                      ? 'border-[#16A34A] bg-[#16A34A] text-white'
                      : 'border-[#111110]/20 bg-white text-[#575550]'
                  }`}
                >
                  {isCompleted ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                </span>
                <div
                  className={`h-px flex-1 ${
                    idx === ORDER_STEPS.length - 1
                      ? 'bg-transparent'
                      : isCompleted
                      ? 'bg-[#16A34A]'
                      : 'bg-[#111110]/15'
                  }`}
                />
              </div>
              <p
                className={`mt-2 text-[11px] leading-tight ${
                  isCurrent
                    ? 'font-semibold text-[#111110]'
                    : isCompleted
                    ? 'font-medium text-[#16A34A]'
                    : 'text-[#575550]'
                }`}
              >
                {step}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const OrderConfirmationPanel: React.FC<OrderStatusViewProps> = ({
  order,
  headingKicker = 'PROTOTYPE ORDER CONFIRMATION',
}) => {
  const {
    markEftReferenceSubmitted,
    submitChangeRequest,
    navigateAdmin,
    navigateStore,
  } = usePrototype();

  const [reqType, setReqType] = useState<ChangeRequestType>(ChangeRequestType.Modification);
  const [reqReason, setReqReason] = useState('');
  const [showChangeForm, setShowChangeForm] = useState(false);

  const productionStarted = [
    OrderStatus.InProduction,
    OrderStatus.ReadyForFulfilment,
    OrderStatus.Dispatched,
    OrderStatus.Completed,
  ].includes(order.orderStatus);

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqReason.trim()) return;
    submitChangeRequest(order.id, reqType, reqReason.trim());
    setReqReason('');
    setShowChangeForm(false);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="border border-[#111110]/10 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-4 border-b border-[#111110]/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#8A6A3E]">
              {headingKicker}
            </p>
            <h1 className="mt-2 font-display text-3xl font-medium text-[#111110] sm:text-4xl">
              Order <span className="font-mono-tabular">{order.orderNumber}</span>
            </h1>
            <p className="mt-1 text-xs text-[#575550]">
              Placed {formatDateTime(order.createdAt)} <span aria-hidden="true">·</span>{' '}
              {order.customerName}
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigateAdmin(AdminPage.OrderDetail, order.id)}
            className="inline-flex min-h-[40px] items-center gap-2 border border-[#111110] bg-[#111110] px-4 py-2 text-xs font-medium text-[#F7F5F0] transition-colors hover:bg-[#2B2B29] cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Inspect in Owner Portal</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Status Summary Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-4">
          <div>
            <p className="text-xs text-[#575550]">Payment Status</p>
            <p className="mt-1 text-sm font-semibold text-[#111110]">{order.paymentStatus}</p>
          </div>
          <div>
            <p className="text-xs text-[#575550]">Order Status</p>
            <p className="mt-1 text-sm font-semibold text-[#111110]">{order.orderStatus}</p>
          </div>
          <div>
            <p className="text-xs text-[#575550]">Fulfilment Method</p>
            <p className="mt-1 text-sm font-semibold text-[#111110]">{order.fulfilmentMethod}</p>
          </div>
          <div>
            <p className="text-xs text-[#575550]">Expected Production</p>
            <p className="mt-1 text-sm font-semibold text-[#111110]">
              Approx. {order.estimatedProductionDays} business days after EFT
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-[#111110]/10 pt-6">
          <p className="mb-4 text-xs font-medium text-[#111110]">
            Prototype Order Progress Indicator
          </p>
          <OrderProgressTracker status={order.orderStatus} />
        </div>
      </div>

      {/* Main Split: EFT Instructions & Order Summary */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="border border-[#111110]/10 bg-white p-6 sm:p-8">
            <p className="text-xs font-medium tracking-[0.12em] text-[#8A6A3E]">
              {FICTIONAL_EFT_BANKING.disclaimer}
            </p>
            <h2 className="mt-2 font-display text-2xl font-medium text-[#111110]">
              EFT Payment Instructions (Simulated)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#575550]">
              Full payment is required before manufacturing begins. Once you transfer the total
              payable amount using your order number as reference, the business owner will manually
              verify your EFT and begin production (~3 business days).
            </p>

            <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#111110]/10 pt-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-[#575550]">Bank Name (Fictional)</dt>
                <dd className="mt-0.5 font-medium text-[#111110]">{FICTIONAL_EFT_BANKING.bankName}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#575550]">Account Holder</dt>
                <dd className="mt-0.5 font-medium text-[#111110]">
                  {FICTIONAL_EFT_BANKING.accountHolder}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#575550]">Account Number (Placeholder)</dt>
                <dd className="mt-0.5 font-mono-tabular font-medium text-[#111110]">
                  {FICTIONAL_EFT_BANKING.accountNumber}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#575550]">Branch Code</dt>
                <dd className="mt-0.5 font-mono-tabular font-medium text-[#111110]">
                  {FICTIONAL_EFT_BANKING.branchCode}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#575550]">Payment Reference</dt>
                <dd className="mt-0.5 font-mono-tabular font-semibold text-[#111110]">
                  {order.orderNumber}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#575550]">Amount Payable</dt>
                <dd className="mt-0.5 font-mono-tabular font-semibold text-[#111110]">
                  {formatZar(order.totalZar)}
                </dd>
              </div>
            </dl>

            <div className="mt-6 border-t border-[#111110]/10 pt-5">
              {order.paymentStatus === PaymentStatus.AwaitingPayment && (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-[#575550]">
                    Optional simulation step: notify the studio that you have sent the fictional EFT.
                  </p>
                  <button
                    type="button"
                    onClick={() => markEftReferenceSubmitted(order.id)}
                    className="min-h-[40px] border border-[#111110] px-4 py-2 text-xs font-medium text-[#111110] transition-colors hover:bg-[#111110] hover:text-[#F7F5F0] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Simulate &ldquo;I&apos;ve Sent EFT Proof&rdquo;
                  </button>
                </div>
              )}
              {order.paymentStatus === PaymentStatus.PaymentVerification && (
                <p className="text-xs font-medium text-[#B45309]">
                  EFT reference submitted. Payment has NOT been verified yet — the business owner
                  must confirm payment in the Owner Portal before production unlocks.
                </p>
              )}
              {order.paymentStatus === PaymentStatus.Paid && (
                <p className="text-xs font-medium text-[#16A34A]">
                  Simulated payment confirmed by business owner. Manufacturing is unlocked.
                </p>
              )}
            </div>
          </div>

          {/* Change or Cancellation Request Workflow */}
          <div className="border border-[#111110]/10 bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-2xl font-medium text-[#111110]">
                  Order Changes &amp; Cancellations
                </h2>
                <p className="mt-1 text-xs text-[#575550]">
                  {productionStarted
                    ? 'Production has started on this order. Any change or cancellation requires business-owner approval.'
                    : 'Requests submitted before manufacturing begins are routed to the business owner for review.'}
                </p>
              </div>
              {!order.changeRequest && order.orderStatus !== OrderStatus.Cancelled && (
                <button
                  type="button"
                  onClick={() => setShowChangeForm((v) => !v)}
                  className="min-h-[38px] border border-[#111110]/25 px-4 py-2 text-xs font-medium text-[#111110] hover:bg-[#F7F5F0] cursor-pointer whitespace-nowrap shrink-0"
                >
                  {showChangeForm ? 'Close Form' : 'Request Change / Cancel'}
                </button>
              )}
            </div>

            {order.changeRequest && (
              <div className="mt-5 border border-[#111110]/15 bg-[#F7F5F0] p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[#111110]">
                    {order.changeRequest.type} — {order.changeRequest.status}
                  </span>
                  <span className="text-[#575550]">
                    {formatDateTime(order.changeRequest.requestedAt)}
                  </span>
                </div>
                <p className="mt-2 text-[#575550]">{order.changeRequest.reason}</p>
                {order.changeRequest.productionHadStarted && (
                  <p className="mt-2 font-medium text-[#B45309]">
                    Flagged: Production had already started — awaiting/resolved via business-owner approval.
                  </p>
                )}
                {order.changeRequest.ownerNote && (
                  <p className="mt-2 text-[#111110]">
                    Owner note: {order.changeRequest.ownerNote}
                  </p>
                )}
              </div>
            )}

            {showChangeForm && !order.changeRequest && (
              <form onSubmit={handleRequestSubmit} className="mt-5 space-y-4 border-t border-[#111110]/10 pt-5">
                <div className="flex gap-3">
                  {Object.values(ChangeRequestType).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setReqType(t)}
                      className={`px-3.5 py-2 text-xs font-medium border cursor-pointer ${
                        reqType === t
                          ? 'border-[#111110] bg-[#111110] text-[#F7F5F0]'
                          : 'border-[#111110]/20 text-[#575550]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <div>
                  <label htmlFor="change-reason" className="block text-xs font-medium text-[#111110]">
                    Reason / Requested Change
                  </label>
                  <textarea
                    id="change-reason"
                    rows={3}
                    value={reqReason}
                    onChange={(e) => setReqReason(e.target.value)}
                    placeholder="e.g. Requesting change from size M to L, or cancelling order."
                    className="mt-1.5 w-full border border-[#111110]/20 bg-[#F7F5F0]/40 p-3 text-sm text-[#111110] focus:border-[#111110] focus:bg-white focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#111110] px-5 py-2.5 text-xs font-medium text-[#F7F5F0] hover:bg-[#2B2B29] cursor-pointer"
                >
                  Submit Request to Owner
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
          <div className="border border-[#111110]/10 bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl font-medium text-[#111110]">Order Summary</h2>
            <ul className="mt-5 divide-y divide-[#111110]/10">
              {order.items.map((item, idx) => (
                <li key={`${item.productId}-${idx}`} className="flex items-start justify-between gap-4 py-3.5 first:pt-0">
                  <div>
                    <p className="text-sm font-medium text-[#111110]">{item.productName}</p>
                    <p className="text-xs text-[#575550]">
                      Size {item.size} <span aria-hidden="true">·</span> {item.colour}{' '}
                      <span aria-hidden="true">·</span> Qty {item.quantity}
                    </p>
                  </div>
                  <p className="font-mono-tabular text-sm font-medium text-[#111110] whitespace-nowrap">
                    {formatZar(item.unitPriceZar * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-[#111110]/10 pt-4 text-sm">
              <div className="flex justify-between text-[#575550]">
                <span>Subtotal</span>
                <span className="font-mono-tabular text-[#111110]">{formatZar(order.subtotalZar)}</span>
              </div>
              <div className="flex justify-between text-[#575550]">
                <span>{order.fulfilmentMethod}</span>
                <span className="font-mono-tabular text-[#111110]">
                  {formatZar(order.deliveryChargeZar)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#111110]/10 pt-3 font-semibold text-[#111110]">
                <span>Total</span>
                <span className="font-mono-tabular">{formatZar(order.totalZar)}</span>
              </div>
            </div>

            <div className="mt-6 border-t border-[#111110]/10 pt-5 text-xs text-[#575550] space-y-1.5">
              <p className="font-semibold text-[#111110]">Fulfilment Destination</p>
              <p>{order.deliveryAddress}</p>
              {order.paxiTrackingCode && (
                <p className="font-mono-tabular text-[#111110]">
                  Paxi Parcel Reference: {order.paxiTrackingCode}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigateStore(StorePage.Shop)}
              className="mt-6 w-full min-h-[40px] border border-[#111110]/20 px-4 py-2.5 text-xs font-medium text-[#111110] hover:bg-[#F7F5F0] cursor-pointer"
            >
              Continue Browsing Storefront
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const OrderConfirmationView: React.FC = () => {
  const { orders, lastCreatedOrderId, navigateStore } = usePrototype();
  const order = orders.find((o) => o.id === lastCreatedOrderId) ?? orders[0];

  if (!order) {
    return (
      <section className="mx-auto max-w-[960px] px-6 py-20 text-center">
        <p className="font-display text-3xl text-[#111110]">No active order found</p>
        <button
          type="button"
          onClick={() => navigateStore(StorePage.Shop)}
          className="mt-5 bg-[#111110] px-6 py-3 text-xs font-medium text-[#F7F5F0]"
        >
          Return to Shop
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-16">
      <OrderConfirmationPanel order={order} />
    </section>
  );
};

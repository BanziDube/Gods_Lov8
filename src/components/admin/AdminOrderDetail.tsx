import React, { useState } from 'react';
import { ArrowLeft, Lock } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import {
  AdminPage,
  ChangeRequestStatus,
  FulfilmentMethod,
  OrderStatus,
  PaymentStatus,
} from '../../types';
import { formatDateTime, formatZar } from '../../utils/format';

export const AdminOrderDetail: React.FC = () => {
  const {
    orders,
    selectedOrderId,
    navigateAdmin,
    confirmEftPayment,
    startProduction,
    completeProduction,
    recordPaxiDispatch,
    recordSelfCollection,
    completeOrder,
    resolveChangeRequest,
  } = usePrototype();

  const order = orders.find((o) => o.id === selectedOrderId) ?? orders[0];
  const [paxiCodeInput, setPaxiCodeInput] = useState(order?.paxiTrackingCode || '');
  const [ownerDecisionNote, setOwnerDecisionNote] = useState('');
  const [ruleAlert, setRuleAlert] = useState<string | null>(null);

  if (!order) {
    return (
      <div className="p-8 text-center">
        <p className="text-sm text-[#575550]">Order not found.</p>
      </div>
    );
  }

  const isPaid = order.paymentStatus === PaymentStatus.Paid;
  const isCancelled = order.orderStatus === OrderStatus.Cancelled;

  const handleAttemptStartProduction = () => {
    const res = startProduction(order.id);
    if (!res.ok && res.error) {
      setRuleAlert(res.error);
    } else {
      setRuleAlert(null);
    }
  };

  return (
    <div className="space-y-8 max-w-[1200px]">
      <div>
        <button
          type="button"
          onClick={() => navigateAdmin(AdminPage.Orders)}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#575550] hover:text-[#111110] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Order Management</span>
        </button>

        <div className="mt-4 flex flex-col gap-3 border-b border-[#111110]/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#8A6A3E]">
              ORDER RECORD &amp; WORKFLOW
            </p>
            <h1 className="mt-1 font-display text-3xl font-medium text-[#111110] sm:text-4xl">
              <span className="font-mono-tabular">{order.orderNumber}</span>
            </h1>
            <p className="mt-1 text-xs text-[#575550]">
              Created {formatDateTime(order.createdAt)} <span aria-hidden="true">·</span>{' '}
              Payment: <strong className="text-[#111110]">{order.paymentStatus}</strong>{' '}
              <span aria-hidden="true">·</span> Status:{' '}
              <strong className="text-[#111110]">{order.orderStatus}</strong>
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Items, Totals & Customer Details */}
        <div className="space-y-6 lg:col-span-7">
          <div className="border border-[#111110]/10 bg-white p-6">
            <h2 className="font-display text-2xl font-medium text-[#111110]">
              Ordered Garments (Historical Price Snapshot)
            </h2>
            <p className="mt-1 text-xs text-[#575550]">
              Business rule: Historical orders retain the purchase price at checkout even if
              catalogue prices are updated later.
            </p>

            <table className="mt-4 w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#111110]/10 text-[#575550]">
                  <th className="py-2 font-medium">Product</th>
                  <th className="py-2 font-medium">Variation</th>
                  <th className="py-2 text-right font-medium">Qty</th>
                  <th className="py-2 text-right font-medium">Unit Price</th>
                  <th className="py-2 text-right font-medium">Line Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#111110]/10">
                {order.items.map((item, idx) => (
                  <tr key={`${item.productId}-${idx}`}>
                    <td className="py-3 font-medium text-[#111110]">{item.productName}</td>
                    <td className="py-3 text-[#575550]">
                      Size {item.size} · {item.colour}
                    </td>
                    <td className="py-3 text-right font-mono-tabular">{item.quantity}</td>
                    <td className="py-3 text-right font-mono-tabular">
                      {formatZar(item.unitPriceZar)}
                    </td>
                    <td className="py-3 text-right font-mono-tabular font-medium text-[#111110]">
                      {formatZar(item.unitPriceZar * item.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-4 space-y-2 border-t border-[#111110]/10 pt-4 text-xs">
              <div className="flex justify-between text-[#575550]">
                <span>Merchandise Subtotal</span>
                <span className="font-mono-tabular text-[#111110]">
                  {formatZar(order.subtotalZar)}
                </span>
              </div>
              <div className="flex justify-between text-[#575550]">
                <span>Delivery Charge ({order.fulfilmentMethod})</span>
                <span className="font-mono-tabular text-[#111110]">
                  {formatZar(order.deliveryChargeZar)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#111110]/10 pt-2.5 text-sm font-semibold text-[#111110]">
                <span>Order Total</span>
                <span className="font-mono-tabular">{formatZar(order.totalZar)}</span>
              </div>
            </div>
          </div>

          <div className="border border-[#111110]/10 bg-white p-6">
            <h2 className="font-display text-2xl font-medium text-[#111110]">
              Customer &amp; Fulfilment Details
            </h2>
            <dl className="mt-4 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="text-[#575550]">Customer Name</dt>
                <dd className="mt-0.5 font-medium text-[#111110]">{order.customerName}</dd>
              </div>
              <div>
                <dt className="text-[#575550]">Contact Number</dt>
                <dd className="mt-0.5 font-mono-tabular text-[#111110]">{order.customerPhone}</dd>
              </div>
              <div>
                <dt className="text-[#575550]">Email Address</dt>
                <dd className="mt-0.5 text-[#111110]">{order.customerEmail}</dd>
              </div>
              <div>
                <dt className="text-[#575550]">Fulfilment Method</dt>
                <dd className="mt-0.5 font-medium text-[#111110]">{order.fulfilmentMethod}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[#575550]">Destination / Studio Notes</dt>
                <dd className="mt-0.5 text-[#111110]">{order.deliveryAddress}</dd>
              </div>
              {order.paxiTrackingCode && (
                <div className="sm:col-span-2">
                  <dt className="text-[#575550]">Recorded Paxi Reference</dt>
                  <dd className="mt-0.5 font-mono-tabular font-medium text-[#111110]">
                    {order.paxiTrackingCode}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          {/* Order Changes & Cancellations Approval */}
          <div className="border border-[#111110]/10 bg-white p-6">
            <h2 className="font-display text-2xl font-medium text-[#111110]">
              Change &amp; Cancellation Governance
            </h2>
            {!order.changeRequest ? (
              <p className="mt-2 text-xs text-[#575550]">
                No change or cancellation requests submitted for this order. (Rule: once production
                begins, any customer change or cancellation requires explicit business-owner approval.)
              </p>
            ) : (
              <div className="mt-4 space-y-4 border border-[#111110]/15 bg-[#F7F5F0] p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[#111110]">
                    {order.changeRequest.type} · {order.changeRequest.status}
                  </span>
                  <span className="text-[#575550]">
                    Requested {formatDateTime(order.changeRequest.requestedAt)}
                  </span>
                </div>
                <p className="text-[#111110]">{order.changeRequest.reason}</p>
                {order.changeRequest.productionHadStarted && (
                  <p className="font-medium text-[#B45309]">
                    Production had already started when this request was submitted — owner
                    approval is required before proceeding.
                  </p>
                )}

                {order.changeRequest.status === ChangeRequestStatus.PendingOwnerApproval ? (
                  <div className="space-y-3 border-t border-[#111110]/10 pt-3">
                    <input
                      type="text"
                      value={ownerDecisionNote}
                      onChange={(e) => setOwnerDecisionNote(e.target.value)}
                      placeholder="Optional owner decision note (e.g. Approved before print stage)"
                      className="w-full min-h-[38px] border border-[#111110]/20 bg-white px-3 py-1.5 text-xs text-[#111110] focus:border-[#111110] focus:outline-none"
                    />
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          resolveChangeRequest(order.id, true, ownerDecisionNote);
                          setOwnerDecisionNote('');
                        }}
                        className="bg-[#111110] px-4 py-2 text-xs font-medium text-[#F7F5F0] hover:bg-[#2B2B29] cursor-pointer"
                      >
                        Approve Request
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          resolveChangeRequest(order.id, false, ownerDecisionNote);
                          setOwnerDecisionNote('');
                        }}
                        className="border border-[#B91C1C] px-4 py-2 text-xs font-medium text-[#B91C1C] hover:bg-[#FEF2F2] cursor-pointer"
                      >
                        Decline Request
                      </button>
                    </div>
                  </div>
                ) : (
                  order.changeRequest.ownerNote && (
                    <p className="text-[#575550]">
                      Owner decision note: {order.changeRequest.ownerNote}
                    </p>
                  )
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: Administrative Workflow Actions */}
        <div className="lg:col-span-5">
          <div className="border border-[#111110]/10 bg-white p-6 space-y-5">
            <div>
              <h2 className="font-display text-2xl font-medium text-[#111110]">
                Simulated Owner Actions
              </h2>
              <p className="mt-1 text-xs text-[#575550]">
                Step through EFT confirmation, 3-day production, and fulfilment.
              </p>
            </div>

            {ruleAlert && (
              <div className="border border-[#B45309]/40 bg-[#FFFBEB] p-3.5 text-xs font-medium text-[#B45309]">
                {ruleAlert}
              </div>
            )}

            {isCancelled ? (
              <div className="border border-[#B91C1C]/30 bg-[#FEF2F2] p-4 text-xs text-[#B91C1C]">
                This order has been cancelled following business-owner approval.
              </div>
            ) : (
              <div className="space-y-4">
                {/* Step 1: Confirm EFT Payment */}
                <div className="border border-[#111110]/10 p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#111110]">1. EFT Payment Verification</span>
                    <span className={isPaid ? 'font-medium text-[#16A34A]' : 'font-medium text-[#B45309]'}>
                      {order.paymentStatus}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#575550]">
                    Owner verifies full EFT deposit ({formatZar(order.totalZar)}) using reference{' '}
                    <span className="font-mono-tabular">{order.orderNumber}</span>.
                  </p>
                  <button
                    type="button"
                    disabled={isPaid}
                    onClick={() => {
                      confirmEftPayment(order.id);
                      setRuleAlert(null);
                    }}
                    className={`mt-3 w-full min-h-[40px] px-4 py-2 text-xs font-medium transition-colors ${
                      isPaid
                        ? 'cursor-not-allowed bg-[#EAE6DE] text-[#575550]'
                        : 'cursor-pointer bg-[#111110] text-[#F7F5F0] hover:bg-[#2B2B29]'
                    }`}
                  >
                    {isPaid ? 'EFT Payment Confirmed' : 'Confirm Full EFT Payment'}
                  </button>
                </div>

                {/* Step 2: Start Production */}
                <div className="border border-[#111110]/10 p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#111110]">
                      2. Start Studio Production (~3 Business Days)
                    </span>
                    {!isPaid && <Lock className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />}
                  </div>
                  <p className="mt-1 text-xs text-[#575550]">
                    {isPaid
                      ? 'Payment confirmed. Ready to enter manufacturing queue.'
                      : 'Locked until full EFT payment is confirmed by the business owner.'}
                  </p>
                  <button
                    type="button"
                    disabled={order.orderStatus !== OrderStatus.Paid && isPaid}
                    onClick={handleAttemptStartProduction}
                    className={`mt-3 w-full min-h-[40px] px-4 py-2 text-xs font-medium transition-colors ${
                      !isPaid
                        ? 'cursor-pointer border border-[#B45309]/40 bg-[#FFFBEB] text-[#B45309]'
                        : order.orderStatus === OrderStatus.Paid
                        ? 'cursor-pointer bg-[#111110] text-[#F7F5F0] hover:bg-[#2B2B29]'
                        : 'cursor-not-allowed bg-[#EAE6DE] text-[#575550]'
                    }`}
                  >
                    {!isPaid
                      ? 'Start Production (Requires Paid EFT)'
                      : order.orderStatus === OrderStatus.Paid
                      ? 'Start Manufacturing'
                      : 'Production Started'}
                  </button>
                </div>

                {/* Step 3: Complete Production */}
                <div className="border border-[#111110]/10 p-4">
                  <span className="block text-xs font-semibold text-[#111110]">
                    3. Mark Production Complete &amp; Ready
                  </span>
                  <p className="mt-1 text-xs text-[#575550]">
                    Moves garment to Ready for Collection/Dispatch after quality check.
                  </p>
                  <button
                    type="button"
                    disabled={order.orderStatus !== OrderStatus.InProduction}
                    onClick={() => completeProduction(order.id)}
                    className={`mt-3 w-full min-h-[40px] px-4 py-2 text-xs font-medium transition-colors ${
                      order.orderStatus === OrderStatus.InProduction
                        ? 'cursor-pointer bg-[#111110] text-[#F7F5F0] hover:bg-[#2B2B29]'
                        : 'cursor-not-allowed bg-[#EAE6DE] text-[#575550]'
                    }`}
                  >
                    Mark Production Complete &amp; Ready
                  </button>
                </div>

                {/* Step 4: Fulfilment (Paxi or Self-Collection) */}
                <div className="border border-[#111110]/10 p-4 space-y-3">
                  <span className="block text-xs font-semibold text-[#111110]">
                    4. Fulfilment ({order.fulfilmentMethod})
                  </span>

                  {order.fulfilmentMethod === FulfilmentMethod.Paxi ? (
                    <>
                      <input
                        type="text"
                        value={paxiCodeInput}
                        onChange={(e) => setPaxiCodeInput(e.target.value)}
                        placeholder="Optional Paxi parcel code (e.g. PAXI-9084-ZA)"
                        className="w-full min-h-[38px] border border-[#111110]/20 bg-[#F7F5F0]/50 px-3 py-1.5 font-mono-tabular text-xs text-[#111110] focus:border-[#111110] focus:bg-white focus:outline-none"
                      />
                      <button
                        type="button"
                        disabled={order.orderStatus !== OrderStatus.ReadyForFulfilment}
                        onClick={() => recordPaxiDispatch(order.id, paxiCodeInput)}
                        className={`w-full min-h-[40px] px-4 py-2 text-xs font-medium transition-colors ${
                          order.orderStatus === OrderStatus.ReadyForFulfilment
                            ? 'cursor-pointer bg-[#111110] text-[#F7F5F0] hover:bg-[#2B2B29]'
                            : 'cursor-not-allowed bg-[#EAE6DE] text-[#575550]'
                        }`}
                      >
                        Record Paxi Dispatch
                      </button>
                      <button
                        type="button"
                        disabled={order.orderStatus !== OrderStatus.Dispatched}
                        onClick={() => completeOrder(order.id)}
                        className={`w-full min-h-[40px] px-4 py-2 text-xs font-medium transition-colors ${
                          order.orderStatus === OrderStatus.Dispatched
                            ? 'cursor-pointer border border-[#16A34A] text-[#16A34A] hover:bg-[#F0FDF4]'
                            : 'cursor-not-allowed bg-[#EAE6DE] text-[#575550]'
                        }`}
                      >
                        Mark Order Completed
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      disabled={order.orderStatus !== OrderStatus.ReadyForFulfilment}
                      onClick={() => recordSelfCollection(order.id)}
                      className={`w-full min-h-[40px] px-4 py-2 text-xs font-medium transition-colors ${
                        order.orderStatus === OrderStatus.ReadyForFulfilment
                          ? 'cursor-pointer bg-[#111110] text-[#F7F5F0] hover:bg-[#2B2B29]'
                          : 'cursor-not-allowed bg-[#EAE6DE] text-[#575550]'
                      }`}
                    >
                      Record Studio Self-Collection &amp; Complete
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

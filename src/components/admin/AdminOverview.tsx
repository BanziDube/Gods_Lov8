import React, { useMemo, useState } from 'react';
import { DEMO_SALES_SERIES } from '../../data/demoData';
import { usePrototype } from '../../context/PrototypeContext';
import {
  AdminPage,
  ChangeRequestStatus,
  OrderStatus,
  PaymentStatus,
} from '../../types';
import { formatShortDate, formatZar } from '../../utils/format';

export const AdminOverview: React.FC = () => {
  const { orders, navigateAdmin } = usePrototype();
  const [hoveredPeriod, setHoveredPeriod] = useState<string | null>(null);

  const metrics = useMemo(() => {
    const activeOrders = orders.filter((o) => o.orderStatus !== OrderStatus.Cancelled);
    const totalOrders = orders.length;
    const totalRevenueZar = activeOrders.reduce((sum, o) => sum + o.totalZar, 0);
    const awaitingPayment = orders.filter(
      (o) =>
        o.paymentStatus === PaymentStatus.AwaitingPayment ||
        o.paymentStatus === PaymentStatus.PaymentVerification
    ).length;
    const inProduction = orders.filter(
      (o) => o.orderStatus === OrderStatus.InProduction
    ).length;
    const readyForFulfilment = orders.filter(
      (o) =>
        o.orderStatus === OrderStatus.ReadyForFulfilment ||
        o.orderStatus === OrderStatus.Dispatched
    ).length;
    const completed = orders.filter(
      (o) => o.orderStatus === OrderStatus.Completed
    ).length;

    return {
      totalOrders,
      totalRevenueZar,
      awaitingPayment,
      inProduction,
      readyForFulfilment,
      completed,
    };
  }, [orders]);

  // Combine fictional baseline weeks with live prototype Week 4 total so new orders reflect visually
  const chartData = useMemo(() => {
    const currentOrdersSum = orders
      .filter((o) => o.orderStatus !== OrderStatus.Cancelled)
      .reduce((sum, o) => sum + o.totalZar, 0);
    return DEMO_SALES_SERIES.map((point, index) =>
      index === DEMO_SALES_SERIES.length - 1
        ? {
            period: 'Current Wk (Demo)',
            revenueZar: currentOrdersSum,
            ordersCount: orders.length,
          }
        : point
    );
  }, [orders]);

  const maxRevenue = Math.max(...chartData.map((d) => d.revenueZar), 2000);

  const attentionOrders = useMemo(
    () =>
      orders.filter(
        (o) =>
          o.paymentStatus !== PaymentStatus.Paid ||
          o.changeRequest?.status === ChangeRequestStatus.PendingOwnerApproval ||
          o.orderStatus === OrderStatus.Paid
      ),
    [orders]
  );

  return (
    <div className="space-y-8 max-w-[1200px]">
      <div className="border-b border-[#111110]/10 pb-5">
        <h1 className="font-display text-3xl font-medium text-[#111110] sm:text-4xl">
          Business Operations Overview
        </h1>
        <p className="mt-1 text-sm text-[#575550]">
          Demonstration dashboard showing simulated sales, EFT verification status, and
          made-to-order production progress.
        </p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <div className="border border-[#111110]/10 bg-white p-4">
          <p className="text-xs text-[#575550]">Total Orders</p>
          <p className="mt-2 font-mono-tabular text-2xl font-medium text-[#111110]">
            {metrics.totalOrders}
          </p>
        </div>
        <div className="border border-[#111110]/10 bg-white p-4">
          <p className="text-xs text-[#575550]">Total Revenue</p>
          <p className="mt-2 font-mono-tabular text-2xl font-medium text-[#111110]">
            {formatZar(metrics.totalRevenueZar)}
          </p>
        </div>
        <div className="border border-[#111110]/10 bg-white p-4">
          <p className="text-xs text-[#575550]">Awaiting Payment</p>
          <p className="mt-2 font-mono-tabular text-2xl font-medium text-[#B45309]">
            {metrics.awaitingPayment}
          </p>
        </div>
        <div className="border border-[#111110]/10 bg-white p-4">
          <p className="text-xs text-[#575550]">In Production</p>
          <p className="mt-2 font-mono-tabular text-2xl font-medium text-[#111110]">
            {metrics.inProduction}
          </p>
        </div>
        <div className="border border-[#111110]/10 bg-white p-4">
          <p className="text-xs text-[#575550]">Ready / Dispatched</p>
          <p className="mt-2 font-mono-tabular text-2xl font-medium text-[#8A6A3E]">
            {metrics.readyForFulfilment}
          </p>
        </div>
        <div className="border border-[#111110]/10 bg-white p-4">
          <p className="text-xs text-[#575550]">Completed</p>
          <p className="mt-2 font-mono-tabular text-2xl font-medium text-[#16A34A]">
            {metrics.completed}
          </p>
        </div>
      </div>

      {/* Chart + Action Queue */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Fictional Sales Overview Chart */}
        <div className="border border-[#111110]/10 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#111110]/10 pb-4">
            <div>
              <h2 className="font-display text-2xl font-medium text-[#111110]">
                Weekly Sales Overview (Demo Data)
              </h2>
              <p className="text-xs text-[#575550]">
                Fictional revenue trajectory in ZAR · Current week reflects live prototype orders
              </p>
            </div>
            <span className="font-mono-tabular text-xs text-[#575550]">ZAR</span>
          </div>

          <div className="mt-6">
            <div className="grid h-56 grid-cols-4 items-end gap-4 border-b border-[#111110]/15 pb-3 pt-6">
              {chartData.map((bar) => {
                const heightPct = Math.max(12, Math.round((bar.revenueZar / maxRevenue) * 100));
                const isHovered = hoveredPeriod === bar.period;
                return (
                  <div
                    key={bar.period}
                    onMouseEnter={() => setHoveredPeriod(bar.period)}
                    onMouseLeave={() => setHoveredPeriod(null)}
                    className="flex h-full flex-col items-center justify-end"
                  >
                    <span className="mb-2 font-mono-tabular text-xs font-medium text-[#111110]">
                      {formatZar(bar.revenueZar)}
                    </span>
                    <div
                      className={`w-full max-w-[68px] transition-colors ${
                        isHovered ? 'bg-[#8A6A3E]' : 'bg-[#111110]'
                      }`}
                      style={{ height: `${heightPct}%` }}
                      role="img"
                      aria-label={`${bar.period}: ${formatZar(bar.revenueZar)} across ${bar.ordersCount} orders`}
                    />
                  </div>
                );
              })}
            </div>
            <div className="mt-3 grid grid-cols-4 gap-4 text-center">
              {chartData.map((bar) => (
                <div key={bar.period}>
                  <p className="text-xs font-medium text-[#111110]">{bar.period}</p>
                  <p className="font-mono-tabular text-[11px] text-[#575550]">
                    {bar.ordersCount} orders
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Owner Attention Queue */}
        <div className="border border-[#111110]/10 bg-white p-6 lg:col-span-5">
          <div className="flex items-baseline justify-between border-b border-[#111110]/10 pb-4">
            <div>
              <h2 className="font-display text-2xl font-medium text-[#111110]">
                Owner Action Queue
              </h2>
              <p className="text-xs text-[#575550]">
                EFT verifications, paid orders ready to make, and approvals
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateAdmin(AdminPage.Orders)}
              className="text-xs font-medium text-[#111110] underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              All Orders
            </button>
          </div>

          {attentionOrders.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#575550]">
              All orders are currently up to date.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[#111110]/10">
              {attentionOrders.slice(0, 5).map((ord) => (
                <li
                  key={ord.id}
                  onClick={() => navigateAdmin(AdminPage.OrderDetail, ord.id)}
                  className="flex cursor-pointer items-center justify-between gap-3 py-3.5 hover:bg-[#F7F5F0]/70 px-2 -mx-2 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="font-mono-tabular text-xs font-semibold text-[#111110]">
                      {ord.orderNumber}{' '}
                      <span className="font-sans font-normal text-[#575550]">
                        · {ord.customerName}
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs text-[#575550]">
                      {ord.changeRequest?.status === ChangeRequestStatus.PendingOwnerApproval
                        ? 'Change/Cancel Request Pending Owner Approval'
                        : `${ord.orderStatus} · ${formatShortDate(ord.createdAt)}`}
                    </p>
                  </div>
                  <span className="font-mono-tabular text-xs font-medium text-[#111110] whitespace-nowrap">
                    {formatZar(ord.totalZar)} →
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

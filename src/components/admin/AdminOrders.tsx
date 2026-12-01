import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import {
  AdminPage,
  ChangeRequestStatus,
  OrderStatus,
  PaymentStatus,
} from '../../types';
import { formatShortDate, formatZar } from '../../utils/format';

type OrderFilter = 'All' | 'Pending Approval' | OrderStatus;

export const AdminOrders: React.FC = () => {
  const { orders, navigateAdmin } = usePrototype();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderFilter>('All');

  const filterOptions: OrderFilter[] = [
    'All',
    OrderStatus.AwaitingPayment,
    OrderStatus.PaymentVerification,
    OrderStatus.Paid,
    OrderStatus.InProduction,
    OrderStatus.ReadyForFulfilment,
    OrderStatus.Dispatched,
    OrderStatus.Completed,
    'Pending Approval',
    OrderStatus.Cancelled,
  ];

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((ord) => {
      const matchesSearch =
        !q ||
        ord.orderNumber.toLowerCase().includes(q) ||
        ord.customerName.toLowerCase().includes(q) ||
        ord.items.some((i) => i.productName.toLowerCase().includes(q));

      const matchesStatus =
        statusFilter === 'All'
          ? true
          : statusFilter === 'Pending Approval'
          ? ord.changeRequest?.status === ChangeRequestStatus.PendingOwnerApproval
          : ord.orderStatus === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  return (
    <div className="space-y-6 max-w-[1200px]">
      <div className="border-b border-[#111110]/10 pb-5">
        <h1 className="font-display text-3xl font-medium text-[#111110] sm:text-4xl">
          Order Management
        </h1>
        <p className="mt-1 text-sm text-[#575550]">
          Centralised prototype ledger replacing WhatsApp order tracking. Select any order to verify
          EFT payment, manage 3-day production, or handle change requests.
        </p>
      </div>

      {/* Search + Status Filters */}
      <div className="flex flex-col gap-4">
        <div className="relative max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#575550]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search order number, customer, or product..."
            className="w-full min-h-[40px] border border-[#111110]/20 bg-white pl-9 pr-3.5 py-2 text-xs text-[#111110] focus:border-[#111110] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setStatusFilter(opt)}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                statusFilter === opt
                  ? 'bg-[#111110] text-[#F7F5F0]'
                  : 'border border-[#111110]/15 bg-white text-[#575550] hover:text-[#111110]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto border border-[#111110]/10 bg-white">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#111110]/10 bg-[#F7F5F0] text-[#575550]">
              <th className="px-4 py-3 font-medium">Order No.</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Products</th>
              <th className="px-4 py-3 font-medium">Payment</th>
              <th className="px-4 py-3 font-medium">Production / Order Status</th>
              <th className="px-4 py-3 font-medium">Fulfilment</th>
              <th className="px-4 py-3 text-right font-medium">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#111110]/10">
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-12 text-center text-sm text-[#575550]">
                  No demonstration orders match the current filter.
                </td>
              </tr>
            ) : (
              filteredOrders.map((ord) => {
                const productSummary =
                  ord.items.length === 1
                    ? `${ord.items[0].productName} (${ord.items[0].size})`
                    : `${ord.items[0].productName} + ${ord.items.length - 1} more`;

                const paymentColor =
                  ord.paymentStatus === PaymentStatus.Paid
                    ? 'text-[#16A34A]'
                    : 'text-[#B45309]';

                return (
                  <tr
                    key={ord.id}
                    onClick={() => navigateAdmin(AdminPage.OrderDetail, ord.id)}
                    className="cursor-pointer transition-colors hover:bg-[#F7F5F0]/80"
                  >
                    <td className="px-4 py-3.5 font-mono-tabular font-semibold text-[#111110] whitespace-nowrap">
                      {ord.orderNumber}
                    </td>
                    <td className="px-4 py-3.5 text-[#111110] whitespace-nowrap">
                      {ord.customerName}
                    </td>
                    <td className="px-4 py-3.5 font-mono-tabular text-[#575550] whitespace-nowrap">
                      {formatShortDate(ord.createdAt)}
                    </td>
                    <td className="px-4 py-3.5 text-[#575550] max-w-[220px] truncate">
                      {productSummary}
                    </td>
                    <td className={`px-4 py-3.5 font-medium whitespace-nowrap ${paymentColor}`}>
                      {ord.paymentStatus}
                    </td>
                    <td className="px-4 py-3.5 text-[#111110] whitespace-nowrap">
                      <span>{ord.orderStatus}</span>
                      {ord.changeRequest?.status ===
                        ChangeRequestStatus.PendingOwnerApproval && (
                        <span className="ml-2 text-[#B45309] font-medium">
                          · Approval Needed
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-[#575550] whitespace-nowrap">
                      {ord.fulfilmentMethod}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono-tabular font-medium text-[#111110] whitespace-nowrap">
                      {formatZar(ord.totalZar)}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

import React from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { StorePage } from '../../types';
import { formatZar } from '../../utils/format';
import { ProductMedia } from '../ProductMedia';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartOpen,
    setCartOpen,
    cartSubtotalZar,
    updateCartQuantity,
    removeFromCart,
    navigateStore,
  } = usePrototype();

  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div
        className="fixed inset-0 bg-[#111110]/45 transition-opacity"
        onClick={() => setCartOpen(false)}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F7F5F0] border-l border-[#111110]/15 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#111110]/10 px-6 py-5">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#111110]">Your Bag</h2>
            <p className="text-xs text-[#575550]">
              Made to order · Approx. 3 business days after EFT confirmation
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close bag"
            className="flex h-10 w-10 items-center justify-center border border-[#111110]/15 text-[#111110] transition-colors hover:bg-[#EAE6DE] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-2xl text-[#111110]">Your bag is empty</p>
              <p className="mt-2 max-w-xs text-sm text-[#575550]">
                Explore our made-to-order Christian streetwear garments crafted in small runs.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  navigateStore(StorePage.Shop);
                }}
                className="mt-6 border border-[#111110] bg-[#111110] px-6 py-3 text-xs font-medium tracking-wide text-[#F7F5F0] transition-colors hover:bg-[#2B2B29] cursor-pointer"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#111110]/10">
              {cart.map((item) => (
                <li key={item.id} className="flex gap-4 py-5 first:pt-0">
                  <div className="w-20 shrink-0">
                    <ProductMedia
                      imageUrl={item.imageUrl}
                      title={item.productName}
                      aspectClass="aspect-[4/3]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#111110]">{item.productName}</p>
                        <p className="mt-0.5 text-xs text-[#575550]">
                          Size {item.size} <span aria-hidden="true">·</span> {item.colour}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.productName}`}
                        className="p-1 text-[#575550] transition-colors hover:text-[#B91C1C] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#111110]/20 bg-white">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="flex h-8 w-8 items-center justify-center text-[#111110] hover:bg-[#EAE6DE] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center font-mono-tabular text-xs font-medium text-[#111110]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="flex h-8 w-8 items-center justify-center text-[#111110] hover:bg-[#EAE6DE] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <p className="font-mono-tabular text-sm font-medium text-[#111110]">
                        {formatZar(item.unitPriceZar * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[#111110]/10 bg-white px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#575550]">Merchandise Subtotal</span>
              <span className="font-mono-tabular text-base font-semibold text-[#111110]">
                {formatZar(cartSubtotalZar)}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#575550]">
              Delivery charge (Paxi or Self-Collection) calculated at checkout.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  navigateStore(StorePage.Checkout);
                }}
                className="w-full min-h-[44px] bg-[#111110] px-5 py-3 text-xs font-medium tracking-wide text-[#F7F5F0] transition-colors hover:bg-[#2B2B29] cursor-pointer"
              >
                Proceed to Checkout
              </button>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  navigateStore(StorePage.Shop);
                }}
                className="w-full min-h-[40px] border border-[#111110]/20 bg-transparent px-5 py-2.5 text-xs font-medium text-[#111110] transition-colors hover:bg-[#EAE6DE] cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};

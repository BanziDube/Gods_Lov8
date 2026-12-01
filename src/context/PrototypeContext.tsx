import React, { createContext, useContext, useMemo, useState } from 'react';
import {
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
} from '../data/demoData';
import {
  AdminPage,
  CartItem,
  ChangeRequestStatus,
  ChangeRequestType,
  FulfilmentMethod,
  Order,
  OrderItem,
  OrderStatus,
  PaymentStatus,
  Product,
  ProductAvailability,
  StorePage,
  ViewMode,
} from '../types';

interface CheckoutPayload {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  fulfilmentMethod: FulfilmentMethod;
  deliveryAddress: string;
  deliveryChargeZar: number;
}

interface PrototypeContextValue {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  storePage: StorePage;
  navigateStore: (page: StorePage, productId?: string) => void;
  adminPage: AdminPage;
  navigateAdmin: (page: AdminPage, orderId?: string) => void;
  selectedProductId: string;
  selectedOrderId: string;
  lastCreatedOrderId: string | null;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;

  products: Product[];
  orders: Order[];
  cart: CartItem[];
  cartCount: number;
  cartSubtotalZar: number;

  addToCart: (product: Product, size: string, colour: string, quantity: number) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  removeFromCart: (cartItemId: string) => void;
  placeOrder: (payload: CheckoutPayload) => Order;

  // Customer actions
  markEftReferenceSubmitted: (orderId: string) => void;
  submitChangeRequest: (orderId: string, type: ChangeRequestType, reason: string) => void;

  // Admin order workflow actions
  confirmEftPayment: (orderId: string) => void;
  startProduction: (orderId: string) => { ok: boolean; error?: string };
  completeProduction: (orderId: string) => void;
  recordPaxiDispatch: (orderId: string, trackingCode: string) => void;
  recordSelfCollection: (orderId: string) => void;
  completeOrder: (orderId: string) => void;
  resolveChangeRequest: (orderId: string, approve: boolean, ownerNote?: string) => void;

  // Admin product actions
  updateProduct: (productId: string, patch: Partial<Product>) => void;
  addProduct: (newProduct: Omit<Product, 'id'>) => void;

  // Demo reset
  resetDemoState: () => void;
}

const PrototypeContext = createContext<PrototypeContextValue | null>(null);

export const PrototypeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.Storefront);
  const [storePage, setStorePage] = useState<StorePage>(StorePage.Home);
  const [adminPage, setAdminPage] = useState<AdminPage>(AdminPage.Overview);
  const [selectedProductId, setSelectedProductId] = useState<string>(INITIAL_PRODUCTS[0].id);
  const [selectedOrderId, setSelectedOrderId] = useState<string>(INITIAL_ORDERS[4].id);
  const [lastCreatedOrderId, setLastCreatedOrderId] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState<boolean>(false);

  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [cart, setCart] = useState<CartItem[]>([]);

  const navigateStore = (page: StorePage, productId?: string) => {
    setViewMode(ViewMode.Storefront);
    if (productId) {
      setSelectedProductId(productId);
    }
    setStorePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateAdmin = (page: AdminPage, orderId?: string) => {
    setViewMode(ViewMode.Admin);
    if (orderId) {
      setSelectedOrderId(orderId);
    }
    setAdminPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotalZar = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPriceZar * item.quantity, 0),
    [cart]
  );

  const addToCart = (product: Product, size: string, colour: string, quantity: number) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) =>
          item.productId === product.id &&
          item.size === size &&
          item.colour === colour
      );
      if (existing) {
        return prev.map((item) =>
          item.id === existing.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: `cart-${product.id}-${size}-${colour}-${Date.now()}`,
          productId: product.id,
          productName: product.name,
          category: product.category,
          size,
          colour,
          quantity,
          unitPriceZar: product.priceZar,
          imageUrl: product.imageUrl,
        },
      ];
    });
    setCartOpen(true);
  };

  const updateCartQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const placeOrder = (payload: CheckoutPayload): Order => {
    const nextNum = 1046 + (orders.length - INITIAL_ORDERS.length);
    const orderNumber = `GL8-2026-${nextNum}`;
    const itemsSnapshot: OrderItem[] = cart.map((c) => ({
      productId: c.productId,
      productName: c.productName,
      size: c.size,
      colour: c.colour,
      quantity: c.quantity,
      unitPriceZar: c.unitPriceZar,
      imageUrl: c.imageUrl,
    }));

    const subtotalZar = itemsSnapshot.reduce(
      (sum, item) => sum + item.unitPriceZar * item.quantity,
      0
    );
    const totalZar = subtotalZar + payload.deliveryChargeZar;

    const newOrder: Order = {
      id: `ord-${nextNum}`,
      orderNumber,
      createdAt: new Date().toISOString(),
      customerName: payload.customerName,
      customerEmail: payload.customerEmail,
      customerPhone: payload.customerPhone,
      fulfilmentMethod: payload.fulfilmentMethod,
      deliveryAddress:
        payload.fulfilmentMethod === FulfilmentMethod.SelfCollection
          ? 'Studio Self-Collection (Johannesburg)'
          : payload.deliveryAddress,
      deliveryChargeZar: payload.deliveryChargeZar,
      items: itemsSnapshot,
      subtotalZar,
      totalZar,
      paymentStatus: PaymentStatus.AwaitingPayment,
      orderStatus: OrderStatus.AwaitingPayment,
      estimatedProductionDays: 3,
      ownerNotes: 'Prototype order placed via digital storefront. Full EFT payment required prior to manufacturing.',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setLastCreatedOrderId(newOrder.id);
    setSelectedOrderId(newOrder.id);
    setStorePage(StorePage.OrderConfirmation);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return newOrder;
  };

  const markEftReferenceSubmitted = (orderId: string) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId && ord.paymentStatus === PaymentStatus.AwaitingPayment
          ? {
              ...ord,
              paymentStatus: PaymentStatus.PaymentVerification,
              orderStatus: OrderStatus.PaymentVerification,
            }
          : ord
      )
    );
  };

  const submitChangeRequest = (
    orderId: string,
    type: ChangeRequestType,
    reason: string
  ) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id !== orderId) return ord;
        const productionHadStarted = [
          OrderStatus.InProduction,
          OrderStatus.ReadyForFulfilment,
          OrderStatus.Dispatched,
          OrderStatus.Completed,
        ].includes(ord.orderStatus);

        return {
          ...ord,
          changeRequest: {
            id: `chg-${Date.now()}`,
            type,
            reason,
            requestedAt: new Date().toISOString(),
            productionHadStarted,
            status: ChangeRequestStatus.PendingOwnerApproval,
          },
        };
      })
    );
  };

  const confirmEftPayment = (orderId: string) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId
          ? {
              ...ord,
              paymentStatus: PaymentStatus.Paid,
              orderStatus:
                ord.orderStatus === OrderStatus.AwaitingPayment ||
                ord.orderStatus === OrderStatus.PaymentVerification
                  ? OrderStatus.Paid
                  : ord.orderStatus,
            }
          : ord
      )
    );
  };

  const startProduction = (orderId: string): { ok: boolean; error?: string } => {
    const target = orders.find((o) => o.id === orderId);
    if (!target) return { ok: false, error: 'Order not found.' };
    if (target.paymentStatus !== PaymentStatus.Paid) {
      return {
        ok: false,
        error:
          'Business rule enforced: Full EFT payment must be confirmed before manufacturing begins.',
      };
    }

    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId
          ? {
              ...ord,
              orderStatus: OrderStatus.InProduction,
              productionStartedAt: new Date().toISOString(),
            }
          : ord
      )
    );
    return { ok: true };
  };

  const completeProduction = (orderId: string) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId
          ? {
              ...ord,
              orderStatus: OrderStatus.ReadyForFulfilment,
              productionCompletedAt: new Date().toISOString(),
            }
          : ord
      )
    );
  };

  const recordPaxiDispatch = (orderId: string, trackingCode: string) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId
          ? {
              ...ord,
              orderStatus: OrderStatus.Dispatched,
              paxiTrackingCode: trackingCode.trim() || `PAXI-${ord.orderNumber.slice(-4)}-ZA`,
            }
          : ord
      )
    );
  };

  const recordSelfCollection = (orderId: string) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId
          ? {
              ...ord,
              orderStatus: OrderStatus.Completed,
            }
          : ord
      )
    );
  };

  const completeOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId
          ? {
              ...ord,
              orderStatus: OrderStatus.Completed,
            }
          : ord
      )
    );
  };

  const resolveChangeRequest = (
    orderId: string,
    approve: boolean,
    ownerNote?: string
  ) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id !== orderId || !ord.changeRequest) return ord;
        const nextStatus = approve
          ? ChangeRequestStatus.Approved
          : ChangeRequestStatus.Declined;

        const nextOrderStatus =
          approve && ord.changeRequest.type === ChangeRequestType.Cancellation
            ? OrderStatus.Cancelled
            : ord.orderStatus;

        return {
          ...ord,
          orderStatus: nextOrderStatus,
          changeRequest: {
            ...ord.changeRequest,
            status: nextStatus,
            ownerNote: ownerNote?.trim() || undefined,
            resolvedAt: new Date().toISOString(),
          },
        };
      })
    );
  };

  const updateProduct = (productId: string, patch: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, ...patch } : p))
    );
  };

  const addProduct = (newProduct: Omit<Product, 'id'>) => {
    const id = `prod-${Date.now()}`;
    setProducts((prev) => [{ ...newProduct, id }, ...prev]);
  };

  const resetDemoState = () => {
    setProducts(INITIAL_PRODUCTS);
    setOrders(INITIAL_ORDERS);
    setCart([]);
    setLastCreatedOrderId(null);
    setSelectedProductId(INITIAL_PRODUCTS[0].id);
    setSelectedOrderId(INITIAL_ORDERS[4].id);
  };

  return (
    <PrototypeContext.Provider
      value={{
        viewMode,
        setViewMode,
        storePage,
        navigateStore,
        adminPage,
        navigateAdmin,
        selectedProductId,
        selectedOrderId,
        lastCreatedOrderId,
        cartOpen,
        setCartOpen,
        products,
        orders,
        cart,
        cartCount,
        cartSubtotalZar,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        placeOrder,
        markEftReferenceSubmitted,
        submitChangeRequest,
        confirmEftPayment,
        startProduction,
        completeProduction,
        recordPaxiDispatch,
        recordSelfCollection,
        completeOrder,
        resolveChangeRequest,
        updateProduct,
        addProduct,
        resetDemoState,
      }}
    >
      {children}
    </PrototypeContext.Provider>
  );
};

export const usePrototype = () => {
  const ctx = useContext(PrototypeContext);
  if (!ctx) throw new Error('usePrototype must be used inside PrototypeProvider');
  return ctx;
};

export enum ViewMode {
  Storefront = 'STOREFRONT',
  Admin = 'ADMIN',
}

export enum StorePage {
  Home = 'HOME',
  Shop = 'SHOP',
  ProductDetail = 'PRODUCT_DETAIL',
  Checkout = 'CHECKOUT',
  OrderConfirmation = 'ORDER_CONFIRMATION',
  TrackOrder = 'TRACK_ORDER',
}

export enum AdminPage {
  Overview = 'OVERVIEW',
  Orders = 'ORDERS',
  OrderDetail = 'ORDER_DETAIL',
  Products = 'PRODUCTS',
}

export enum ProductCategory {
  Tees = 'Tees',
  Hoodies = 'Hoodies & Crewnecks',
  Accessories = 'Accessories',
}

export enum ProductCollection {
  Beginnings = 'Beginnings',
  Agape = 'Agape',
}

export enum ProductAvailability {
  MadeToOrder = 'Made to Order',
  Unavailable = 'Unavailable',
}

export enum FulfilmentMethod {
  Paxi = 'Paxi Delivery',
  SelfCollection = 'Self-Collection',
}

export enum PaymentStatus {
  AwaitingPayment = 'Awaiting Payment',
  PaymentVerification = 'Payment Verification',
  Paid = 'Paid',
}

export enum OrderStatus {
  AwaitingPayment = 'Awaiting Payment',
  PaymentVerification = 'Payment Verification',
  Paid = 'Paid',
  InProduction = 'In Production',
  ReadyForFulfilment = 'Ready for Collection/Dispatch',
  Dispatched = 'Dispatched',
  Completed = 'Completed',
  Cancelled = 'Cancelled',
}

export enum ChangeRequestType {
  Modification = 'Order Modification',
  Cancellation = 'Cancellation',
}

export enum ChangeRequestStatus {
  PendingOwnerApproval = 'Pending Owner Approval',
  Approved = 'Approved',
  Declined = 'Declined',
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  collection: ProductCollection;
  priceZar: number;
  description: string;
  backGraphicStory: string;
  fabricSpec: string;
  fitNote: string;
  sizes: string[];
  colours: { name: string; hex: string }[];
  imageUrl?: string;
  secondaryGraphicTitle: string;
  secondaryGraphicSubtitle: string;
  availability: ProductAvailability;
  featured: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  category: ProductCategory;
  size: string;
  colour: string;
  quantity: number;
  unitPriceZar: number;
  imageUrl?: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  size: string;
  colour: string;
  quantity: number;
  /** Snapshot of the product price at purchase time so historical orders retain original pricing. */
  unitPriceZar: number;
  imageUrl?: string;
}

export interface OrderChangeRequest {
  id: string;
  type: ChangeRequestType;
  reason: string;
  requestedAt: string;
  productionHadStarted: boolean;
  status: ChangeRequestStatus;
  ownerNote?: string;
  resolvedAt?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  fulfilmentMethod: FulfilmentMethod;
  deliveryAddress: string;
  deliveryChargeZar: number;
  items: OrderItem[];
  subtotalZar: number;
  totalZar: number;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  paxiTrackingCode?: string;
  productionStartedAt?: string;
  productionCompletedAt?: string;
  estimatedProductionDays: number;
  changeRequest?: OrderChangeRequest;
  ownerNotes?: string;
}

export interface SalesDataPoint {
  period: string;
  revenueZar: number;
  ordersCount: number;
}

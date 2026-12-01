/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PrototypeProvider, usePrototype } from './context/PrototypeContext';
import { AdminPage, StorePage, ViewMode } from './types';
import { StoreHeader } from './components/store/StoreHeader';
import { CartDrawer } from './components/store/CartDrawer';
import { HomeView } from './components/store/HomeView';
import { ShopView } from './components/store/ShopView';
import { ProductDetailView } from './components/store/ProductDetailView';
import { CheckoutView } from './components/store/CheckoutView';
import { OrderConfirmationView } from './components/store/OrderConfirmationView';
import { TrackOrderView } from './components/store/TrackOrderView';
import { StoreFooter } from './components/store/StoreFooter';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminOverview } from './components/admin/AdminOverview';
import { AdminOrders } from './components/admin/AdminOrders';
import { AdminOrderDetail } from './components/admin/AdminOrderDetail';
import { AdminProducts } from './components/admin/AdminProducts';

const AppRouter: React.FC = () => {
  const { viewMode, storePage, adminPage } = usePrototype();

  if (viewMode === ViewMode.Admin) {
    return (
      <AdminLayout>
        {adminPage === AdminPage.Overview && <AdminOverview />}
        {adminPage === AdminPage.Orders && <AdminOrders />}
        {adminPage === AdminPage.OrderDetail && <AdminOrderDetail />}
        {adminPage === AdminPage.Products && <AdminProducts />}
      </AdminLayout>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#111110]">
      <StoreHeader />
      <CartDrawer />
      <main className="flex-1">
        {storePage === StorePage.Home && <HomeView />}
        {storePage === StorePage.Shop && <ShopView />}
        {storePage === StorePage.ProductDetail && <ProductDetailView />}
        {storePage === StorePage.Checkout && <CheckoutView />}
        {storePage === StorePage.OrderConfirmation && <OrderConfirmationView />}
        {storePage === StorePage.TrackOrder && <TrackOrderView />}
      </main>
      <StoreFooter />
    </div>
  );
};

export default function App() {
  return (
    <PrototypeProvider>
      <AppRouter />
    </PrototypeProvider>
  );
}

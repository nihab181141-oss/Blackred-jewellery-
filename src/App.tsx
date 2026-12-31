/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CollectionsSection } from './components/CollectionsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  AccountDrawer,
  CartDrawer,
  ConsultationModal,
  ProductDetailModal,
  SearchOverlay,
  type CartEntry,
  type OrderRecord,
} from './components/InteractiveModals';
import { ShopSection, type SortOption } from './components/ShopSection';
import {
  JEWELRY_CATALOG,
  type CollectionId,
  type JewelryCategory,
  type JewelryItem,
} from './data/jewelry';

const STORAGE_KEYS = {
  cart: 'luna_atelier_cart_v1',
  wishlist: 'luna_atelier_wishlist_v1',
  orders: 'luna_atelier_orders_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartEntry[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.wishlist, []),
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage(STORAGE_KEYS.orders, []),
  );

  const [selectedCategory, setSelectedCategory] = useState<'All' | JewelryCategory>('All');
  const [selectedCollection, setSelectedCollection] = useState<'All' | CollectionId>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [activeProduct, setActiveProduct] = useState<JewelryItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      /* ignore quota errors */
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      /* ignore quota errors */
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      /* ignore quota errors */
    }
  }, [orders]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const anyModalOpen =
      Boolean(activeProduct) || cartOpen || searchOpen || accountOpen || consultationOpen;
    if (!anyModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProduct(null);
        setCartOpen(false);
        setSearchOpen(false);
        setAccountOpen(false);
        setConsultationOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProduct, cartOpen, searchOpen, accountOpen, consultationOpen]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  const handleAddToCart = useCallback(
    (item: JewelryItem, metal?: string, size?: string) => {
      const chosenMetal = metal ?? item.metalOptions[0];
      const chosenSize = size ?? item.sizeOptions[0];
      const key = `${item.id}::${chosenMetal}::${chosenSize}`;

      setCart((prev) => {
        const existing = prev.find((entry) => entry.key === key);
        if (existing) {
          return prev.map((entry) =>
            entry.key === key ? { ...entry, quantity: entry.quantity + 1 } : entry,
          );
        }
        return [
          ...prev,
          { key, productId: item.id, metal: chosenMetal, size: chosenSize, quantity: 1 },
        ];
      });
      showToast(`Added ${item.name} to your bag`);
    },
    [showToast],
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + delta } : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  }, []);

  const handleRemoveCartItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((entry) => entry.key !== key));
  }, []);

  const handleToggleWishlist = useCallback(
    (id: string) => {
      const item = JEWELRY_CATALOG.find((p) => p.id === id);
      setWishlistIds((prev) => {
        const exists = prev.includes(id);
        if (item) {
          showToast(exists ? `Removed ${item.name} from saved` : `Saved ${item.name}`);
        }
        return exists ? prev.filter((wid) => wid !== id) : [...prev, id];
      });
    },
    [showToast],
  );

  const handlePlaceOrder = useCallback(
    (customerName: string, email: string): OrderRecord => {
      const itemCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);
      const total = cart.reduce((sum, entry) => {
        const prod = JEWELRY_CATALOG.find((p) => p.id === entry.productId);
        return sum + (prod ? prod.price * entry.quantity : 0);
      }, 0);
      const record: OrderRecord = {
        id: `LA-${Math.floor(1000 + Math.random() * 9000)}`,
        date: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
        customerName,
        email,
        total,
        itemCount,
      };
      setOrders((prev) => [record, ...prev]);
      setCart([]);
      return record;
    },
    [cart],
  );

  const handleBrowseCollection = useCallback((id: CollectionId) => {
    setSelectedCategory('All');
    setSelectedCollection(id);
    const shopEl = document.getElementById('shop');
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const cartCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0d090a] text-[#f5f1ec]">
      <Header
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <main>
        <HeroSection onSelectProduct={setActiveProduct} />

        <ShopSection
          selectedCategory={selectedCategory}
          selectedCollection={selectedCollection}
          sortBy={sortBy}
          wishlistIds={wishlistIds}
          onCategoryChange={setSelectedCategory}
          onClearCollection={() => setSelectedCollection('All')}
          onSortChange={setSortBy}
          onSelectProduct={setActiveProduct}
          onAddToCart={(item) => handleAddToCart(item)}
          onToggleWishlist={handleToggleWishlist}
        />

        <CollectionsSection onBrowseCollection={handleBrowseCollection} />

        <AboutSection onOpenConsultation={() => setConsultationOpen(true)} />
      </main>

      <Footer onOpenConsultation={() => setConsultationOpen(true)} />

      {/* Interactive Overlays */}
      <ProductDetailModal
        product={activeProduct}
        isSaved={activeProduct ? wishlistIds.includes(activeProduct.id) : false}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
      />

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setActiveProduct}
      />

      <AccountDrawer
        open={accountOpen}
        wishlistIds={wishlistIds}
        orders={orders}
        onClose={() => setAccountOpen(false)}
        onSelectProduct={setActiveProduct}
        onRemoveWishlist={handleToggleWishlist}
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      <ConsultationModal
        open={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />

      {/* Quiet Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-[2px] border border-[#f5e4be]/30 bg-[#1c1514]/95 px-5 py-3 text-[13px] font-medium text-[#f5f1ec] backdrop-blur-md"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

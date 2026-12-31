import { type FormEvent, useEffect, useState } from 'react';
import {
  Check,
  Heart,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  JEWELRY_CATALOG,
  type JewelryItem,
  formatCurrency,
} from '../data/jewelry';
import { ImageWithFallback } from './ImageWithFallback';

export interface CartEntry {
  key: string;
  productId: string;
  metal: string;
  size: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  customerName: string;
  email: string;
  total: number;
  itemCount: number;
}

/* ---------------- PRODUCT DETAIL MODAL ---------------- */

interface ProductModalProps {
  product: JewelryItem | null;
  isSaved: boolean;
  onClose: () => void;
  onAddToCart: (item: JewelryItem, metal: string, size: string) => void;
  onToggleWishlist: (id: string) => void;
}

export function ProductDetailModal({
  product,
  isSaved,
  onClose,
  onAddToCart,
  onToggleWishlist,
}: ProductModalProps) {
  const [selectedMetal, setSelectedMetal] = useState('');
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedMetal(product.metalOptions[0]);
      setSelectedSize(product.sizeOptions[0]);
    }
  }, [product]);

  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070506]/82 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[92vh] w-full max-w-[920px] grid-cols-1 overflow-y-auto border border-white/12 bg-[#140f10] md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-[2px] border border-white/15 bg-[#0d090a]/75 text-[#f5f1ec] backdrop-blur-md transition-colors hover:border-white/35"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Visual Pane */}
        <div className="relative aspect-square w-full bg-[#2c2320] md:aspect-auto md:min-h-[460px]">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            objectPosition={product.imagePosition ?? '50% 50%'}
            className="h-full w-full object-cover"
          />
          <span className="absolute right-4 bottom-4 rounded-[1px] bg-[#0d090a]/75 px-3 py-1.5 text-[11.5px] text-[#f2ede8] tabular-nums backdrop-blur-sm">
            Product Code : {product.code}
          </span>
        </div>

        {/* Purchase Details Pane */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center gap-2 text-[12px] text-[#f5e4be]">
              <span>{product.collectionLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{product.category}</span>
            </div>

            <h2
              id="product-modal-title"
              className="font-display mt-2 text-[28px] leading-[1.12] font-semibold tracking-[-0.025em] text-[#f5f1ec]"
            >
              {product.name}
            </h2>

            <p className="mt-2 text-[22px] font-medium text-[#f5e4be] tabular-nums">
              {formatCurrency(product.price)}
            </p>

            <p className="mt-4 text-[14px] leading-[1.62] text-[#b7aea8]">{product.description}</p>

            {/* Metal selector */}
            <div className="mt-6">
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#c7beb7] uppercase">
                Metal Finish
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.metalOptions.map((metal) => (
                  <button
                    key={metal}
                    type="button"
                    onClick={() => setSelectedMetal(metal)}
                    className={`rounded-[2px] border px-3 py-1.5 text-[12.5px] transition-colors ${
                      selectedMetal === metal
                        ? 'border-[#f5e4be] bg-[#f5e4be]/12 text-[#f5e4be]'
                        : 'border-white/14 text-[#b7aea8] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {metal}
                  </button>
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mt-5">
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#c7beb7] uppercase">
                Size
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizeOptions.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[44px] rounded-[2px] border px-3 py-1.5 text-[12.5px] transition-colors ${
                      selectedSize === size
                        ? 'border-[#f5e4be] bg-[#f5e4be]/12 text-[#f5e4be]'
                        : 'border-white/14 text-[#b7aea8] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Specifications */}
            <ul className="mt-6 space-y-1.5 border-t border-white/10 pt-5 text-[13px] text-[#a79e98]">
              {product.details.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[#f5e4be]" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7">
            <p className="mb-3 text-[12.5px] text-[#9b918b]">{product.availability}</p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, selectedMetal, selectedSize);
                  onClose();
                }}
                className="flex h-[48px] flex-1 items-center justify-center rounded-[2px] bg-[#f5e4be] px-6 text-[13.5px] font-semibold text-[#110d0c] transition-colors hover:bg-[#fbf1d9]"
              >
                Add to Bag · {formatCurrency(product.price)}
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isSaved ? 'Remove from saved pieces' : 'Save piece'}
                className={`flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[2px] border transition-colors ${
                  isSaved
                    ? 'border-[#f5e4be] bg-[#f5e4be]/15 text-[#f5e4be]'
                    : 'border-white/18 text-[#e5dfd9] hover:border-white/40'
                }`}
              >
                <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : 'stroke-[1.6]'}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- SHOPPING BAG DRAWER ---------------- */

interface CartDrawerProps {
  open: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onPlaceOrder: (name: string, email: string) => OrderRecord;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onPlaceOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        setStep('bag');
        setFormError('');
      }, 200);
    }
  }, [open]);

  if (!open) return null;

  const detailed = items
    .map((entry) => {
      const product = JEWELRY_CATALOG.find((p) => p.id === entry.productId);
      return product ? { ...entry, product } : null;
    })
    .filter((entry): entry is CartEntry & { product: JewelryItem } => Boolean(entry));

  const subtotal = detailed.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !email.trim() || !email.includes('@')) {
      setFormError('Please enter your full name and a valid email address.');
      return;
    }
    setFormError('');
    const record = onPlaceOrder(customerName.trim(), email.trim());
    setConfirmedOrder(record);
    setCustomerName('');
    setEmail('');
    setPhone('');
    setStep('confirmed');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      className="fixed inset-0 z-50 flex justify-end bg-[#070506]/78 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-[440px] flex-col border-l border-white/10 bg-[#120d0e]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-[18px] w-[18px] text-[#f5e4be]" />
            <h2 className="text-[16px] font-medium text-[#f5f1ec]">
              {step === 'checkout'
                ? 'Reserve Your Order'
                : step === 'confirmed'
                  ? 'Order Confirmed'
                  : 'Shopping Bag'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-white/12 text-[#c7beb7] transition-colors hover:border-white/30 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-[2px] bg-[#f5e4be] text-[#110d0c]">
                <Check className="h-6 w-6 stroke-[2.2]" />
              </div>
              <h3 className="font-display mt-5 text-[24px] font-semibold text-[#f5f1ec]">
                Reservation Received
              </h3>
              <p className="mt-2.5 max-w-[300px] text-[14px] leading-[1.6] text-[#b7aea8]">
                Order <span className="text-[#f5e4be] tabular-nums">{confirmedOrder.id}</span> for{' '}
                {confirmedOrder.customerName} has been recorded. Our concierge will reach out to{' '}
                <span className="text-[#f5f1ec]">{confirmedOrder.email}</span> shortly to finalize
                insured courier delivery.
              </p>
              <div className="mt-6 w-full border-t border-b border-white/10 py-4 text-[13.5px]">
                <div className="flex justify-between text-[#a79e98]">
                  <span>Pieces reserved</span>
                  <span className="text-[#f5f1ec] tabular-nums">{confirmedOrder.itemCount}</span>
                </div>
                <div className="mt-2 flex justify-between text-[#a79e98]">
                  <span>Estimated total</span>
                  <span className="font-medium text-[#f5e4be] tabular-nums">
                    {formatCurrency(confirmedOrder.total)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="mt-7 h-[46px] w-full rounded-[2px] bg-[#f5e4be] text-[13.5px] font-semibold text-[#110d0c] hover:bg-[#fbf1d9]"
              >
                Continue Browsing
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <p className="text-[13.5px] leading-[1.55] text-[#a79e98]">
                Reserve your selected pieces with complimentary insured shipping. No online card
                charge is processed on this preview.
              </p>

              <div>
                <label className="mb-1.5 block text-[12.5px] text-[#c7beb7]" htmlFor="co-name">
                  Full Name
                </label>
                <input
                  id="co-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Amina Rahman"
                  className="h-11 w-full rounded-[2px] border border-white/14 bg-[#1b1415] px-3.5 text-[14px] text-[#f5f1ec] placeholder:text-[#6f6762] focus:border-[#f5e4be]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[12.5px] text-[#c7beb7]" htmlFor="co-email">
                  Email Address
                </label>
                <input
                  id="co-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="h-11 w-full rounded-[2px] border border-white/14 bg-[#1b1415] px-3.5 text-[14px] text-[#f5f1ec] placeholder:text-[#6f6762] focus:border-[#f5e4be]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[12.5px] text-[#c7beb7]" htmlFor="co-phone">
                  Phone (Optional)
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="h-11 w-full rounded-[2px] border border-white/14 bg-[#1b1415] px-3.5 text-[14px] text-[#f5f1ec] placeholder:text-[#6f6762] focus:border-[#f5e4be]"
                />
              </div>

              {formError && <p className="text-[13px] text-[#f2a699]">{formError}</p>}

              <div className="mt-4 border-t border-white/10 pt-4 text-[13.5px]">
                {detailed.map((entry) => (
                  <div key={entry.key} className="flex justify-between py-1 text-[#b7aea8]">
                    <span className="truncate pr-3">
                      {entry.quantity}× {entry.product.name}
                    </span>
                    <span className="shrink-0 text-[#f5f1ec] tabular-nums">
                      {formatCurrency(entry.product.price * entry.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </form>
          ) : detailed.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-[16px] text-[#c7beb7]">Your shopping bag is currently empty.</p>
              <p className="mt-2 max-w-[260px] text-[13.5px] text-[#8f8680]">
                Explore the Solaris, Nocturne, and Lumière pieces to begin curating your set.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-[2px] border border-white/18 px-6 py-2.5 text-[13px] font-medium text-[#f5f1ec] transition-colors hover:border-[#f5e4be] hover:text-[#f5e4be]"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-white/10">
              {detailed.map((entry) => (
                <li key={entry.key} className="flex gap-4 py-4 first:pt-0">
                  <div className="h-20 w-20 shrink-0 overflow-hidden bg-[#2b221f]">
                    <ImageWithFallback
                      src={entry.product.image}
                      alt={entry.product.name}
                      objectPosition={entry.product.imagePosition ?? '50% 50%'}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="truncate text-[15px] font-medium text-[#f5f1ec]">
                        {entry.product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemove(entry.key)}
                        aria-label={`Remove ${entry.product.name}`}
                        className="text-[#8f8680] transition-colors hover:text-[#f2a699]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#9b918b]">
                      {entry.metal} · Size {entry.size}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border border-white/14">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.key, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center text-[#c7beb7] hover:bg-white/8 hover:text-white"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center text-[12.5px] text-[#f5f1ec] tabular-nums">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.key, 1)}
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center text-[#c7beb7] hover:bg-white/8 hover:text-white"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-[14px] font-medium text-[#f5e4be] tabular-nums">
                        {formatCurrency(entry.product.price * entry.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {detailed.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-white/10 px-6 py-5">
            <div className="flex items-center justify-between text-[14px]">
              <span className="text-[#a79e98]">Subtotal (Insured shipping free)</span>
              <span className="text-[18px] font-medium text-[#f5f1ec] tabular-nums">
                {formatCurrency(subtotal)}
              </span>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 h-[48px] w-full rounded-[2px] bg-[#f5e4be] text-[13.5px] font-semibold text-[#110d0c] transition-colors hover:bg-[#fbf1d9]"
              >
                Proceed to Reservation
              </button>
            ) : (
              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="h-[48px] rounded-[2px] border border-white/16 px-5 text-[13px] font-medium text-[#e5dfd9] hover:border-white/35"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="h-[48px] flex-1 rounded-[2px] bg-[#f5e4be] text-[13.5px] font-semibold text-[#110d0c] transition-colors hover:bg-[#fbf1d9]"
                >
                  Confirm Reservation
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- SEARCH OVERLAY ---------------- */

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (item: JewelryItem) => void;
}

export function SearchOverlay({ open, onClose, onSelectProduct }: SearchOverlayProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  if (!open) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? JEWELRY_CATALOG.filter(
        (item) =>
          item.name.toLowerCase().includes(trimmed) ||
          item.code.toLowerCase().includes(trimmed) ||
          item.category.toLowerCase().includes(trimmed) ||
          item.collectionLabel.toLowerCase().includes(trimmed),
      )
    : JEWELRY_CATALOG;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search fine jewelry"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#070506]/85 p-4 pt-20 backdrop-blur-md sm:pt-28"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[680px] border border-white/12 bg-[#140f10]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
          <Search className="h-[18px] w-[18px] shrink-0 text-[#f5e4be]" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by piece, collection, or code (e.g. #LUNA-77)..."
            className="w-full bg-transparent text-[15px] text-[#f5f1ec] placeholder:text-[#7e7570] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-8 w-8 shrink-0 items-center justify-center text-[#a79e98] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-3">
          {matches.length === 0 ? (
            <p className="py-10 text-center text-[14px] text-[#8f8680]">
              No pieces matched “{query}”.
            </p>
          ) : (
            <ul className="divide-y divide-white/6">
              {matches.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(item);
                      onClose();
                    }}
                    className="flex w-full items-center gap-4 p-3 text-left transition-colors hover:bg-white/6"
                  >
                    <div className="h-14 w-14 shrink-0 overflow-hidden bg-[#2b221f]">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        objectPosition={item.imagePosition ?? '50% 50%'}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[15px] font-medium text-[#f5f1ec]">{item.name}</p>
                      <p className="mt-0.5 text-[12px] text-[#9b918b] tabular-nums">
                        {item.collectionLabel} · {item.category} · {item.code}
                      </p>
                    </div>
                    <span className="shrink-0 text-[14.5px] font-medium text-[#f5e4be] tabular-nums">
                      {formatCurrency(item.price)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- ACCOUNT / WISHLIST / ORDERS DRAWER ---------------- */

interface AccountDrawerProps {
  open: boolean;
  wishlistIds: string[];
  orders: OrderRecord[];
  onClose: () => void;
  onSelectProduct: (item: JewelryItem) => void;
  onRemoveWishlist: (id: string) => void;
  onOpenConsultation: () => void;
}

export function AccountDrawer({
  open,
  wishlistIds,
  orders,
  onClose,
  onSelectProduct,
  onRemoveWishlist,
  onOpenConsultation,
}: AccountDrawerProps) {
  if (!open) return null;

  const savedItems = wishlistIds
    .map((id) => JEWELRY_CATALOG.find((item) => item.id === id))
    .filter((item): item is JewelryItem => Boolean(item));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Client account and saved pieces"
      className="fixed inset-0 z-50 flex justify-end bg-[#070506]/78 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-[420px] flex-col border-l border-white/10 bg-[#120d0e]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <h2 className="text-[16px] font-medium text-[#f5f1ec]">Client Salon</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close client salon"
            className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-white/12 text-[#c7beb7] hover:border-white/30 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
          {/* Saved Pieces */}
          <section>
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <h3 className="text-[13px] font-medium tracking-[0.06em] text-[#f5e4be] uppercase">
                Saved Pieces ({savedItems.length})
              </h3>
            </div>

            {savedItems.length === 0 ? (
              <p className="mt-4 text-[13.5px] leading-[1.6] text-[#8f8680]">
                Tap the heart icon on any piece to curate your personal wishlist here.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-white/8">
                {savedItems.map((item) => (
                  <li key={item.id} className="flex items-center gap-3.5 py-3">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectProduct(item);
                        onClose();
                      }}
                      className="h-14 w-14 shrink-0 overflow-hidden bg-[#2b221f]"
                    >
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        objectPosition={item.imagePosition ?? '50% 50%'}
                        className="h-full w-full object-cover"
                      />
                    </button>
                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectProduct(item);
                          onClose();
                        }}
                        className="block truncate text-left text-[14.5px] font-medium text-[#f5f1ec] hover:text-[#f5e4be]"
                      >
                        {item.name}
                      </button>
                      <p className="text-[12.5px] text-[#9b918b] tabular-nums">
                        {formatCurrency(item.price)} · {item.code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveWishlist(item.id)}
                      aria-label={`Remove ${item.name} from saved pieces`}
                      className="text-[12px] text-[#8f8680] hover:text-white"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Reservations */}
          <section>
            <div className="border-b border-white/10 pb-2.5">
              <h3 className="text-[13px] font-medium tracking-[0.06em] text-[#f5e4be] uppercase">
                Reservations ({orders.length})
              </h3>
            </div>

            {orders.length === 0 ? (
              <p className="mt-4 text-[13.5px] leading-[1.6] text-[#8f8680]">
                No reservations placed on this device yet.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-white/8">
                {orders.map((ord) => (
                  <li key={ord.id} className="py-3 text-[13.5px]">
                    <div className="flex justify-between font-medium text-[#f5f1ec]">
                      <span className="tabular-nums">{ord.id}</span>
                      <span className="text-[#f5e4be] tabular-nums">
                        {formatCurrency(ord.total)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#9b918b]">
                      {ord.date} · {ord.itemCount} {ord.itemCount === 1 ? 'piece' : 'pieces'}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <div className="border-t border-white/10 p-6">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenConsultation();
            }}
            className="h-[46px] w-full rounded-[2px] border border-[#f5e4be]/50 text-[13px] font-medium text-[#f5e4be] transition-colors hover:bg-[#f5e4be] hover:text-[#110d0c]"
          >
            Request Private Viewing
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- PRIVATE CONSULTATION MODAL ---------------- */

interface ConsultationModalProps {
  open: boolean;
  onClose: () => void;
}

export function ConsultationModal({ open, onClose }: ConsultationModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        setSubmitted(false);
        setName('');
        setEmail('');
        setNote('');
      }, 200);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070506]/82 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[460px] border border-white/12 bg-[#140f10] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close appointment request"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center text-[#a79e98] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-[2px] bg-[#f5e4be] text-[#110d0c]">
              <Check className="h-5 w-5" />
            </div>
            <h2 id="consult-title" className="font-display mt-4 text-[24px] font-semibold text-[#f5f1ec]">
              Inquiry Received
            </h2>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#b7aea8]">
              Thank you, {name}. Our private concierge will contact {email} within one business day
              to arrange your viewing.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 h-11 w-full rounded-[2px] bg-[#f5e4be] text-[13.5px] font-semibold text-[#110d0c]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <p className="text-[12px] tracking-[0.12em] text-[#f5e4be] uppercase">
                Private Concierge
              </p>
              <h2 id="consult-title" className="font-display mt-1.5 text-[24px] font-semibold text-[#f5f1ec]">
                Book a Private Viewing
              </h2>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-[#a79e98]">
                Schedule an in-person or video consultation to inspect gemstones and bespoke sizing.
              </p>
            </div>

            <div>
              <label className="mb-1.5 block text-[12.5px] text-[#c7beb7]" htmlFor="pv-name">
                Your Name
              </label>
              <input
                id="pv-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="h-11 w-full rounded-[2px] border border-white/14 bg-[#1b1415] px-3.5 text-[14px] text-[#f5f1ec] placeholder:text-[#6f6762] focus:border-[#f5e4be]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[12.5px] text-[#c7beb7]" htmlFor="pv-email">
                Email
              </label>
              <input
                id="pv-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="h-11 w-full rounded-[2px] border border-white/14 bg-[#1b1415] px-3.5 text-[14px] text-[#f5f1ec] placeholder:text-[#6f6762] focus:border-[#f5e4be]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[12.5px] text-[#c7beb7]" htmlFor="pv-note">
                Pieces of Interest (Optional)
              </label>
              <textarea
                id="pv-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Solaris Gold Cuff (#LUNA-77), bespoke sizing..."
                className="w-full rounded-[2px] border border-white/14 bg-[#1b1415] px-3.5 py-2.5 text-[14px] text-[#f5f1ec] placeholder:text-[#6f6762] focus:border-[#f5e4be]"
              />
            </div>

            <button
              type="submit"
              className="h-11 w-full rounded-[2px] bg-[#f5e4be] text-[13.5px] font-semibold text-[#110d0c] transition-colors hover:bg-[#fbf1d9]"
            >
              Request Appointment
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

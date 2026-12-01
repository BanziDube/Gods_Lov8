import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Minus, Plus } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { ProductAvailability, StorePage } from '../../types';
import { formatZar } from '../../utils/format';
import { ProductMedia } from '../ProductMedia';

export const ProductDetailView: React.FC = () => {
  const { products, selectedProductId, navigateStore, addToCart } = usePrototype();
  const product = products.find((p) => p.id === selectedProductId) ?? products[0];

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[1] || product.sizes[0]);
  const [selectedColour, setSelectedColour] = useState<string>(product.colours[0]?.name || 'Default');
  const [quantity, setQuantity] = useState<number>(1);
  const [galleryTab, setGalleryTab] = useState<'photo' | 'artwork'>('photo');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedSize(product.sizes[1] || product.sizes[0]);
    setSelectedColour(product.colours[0]?.name || 'Default');
    setQuantity(1);
    setGalleryTab('photo');
  }, [product]);

  const isUnavailable = product.availability === ProductAvailability.Unavailable;

  const handleAdd = () => {
    if (isUnavailable) return;
    addToCart(product, selectedSize, selectedColour, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <section className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-16">
      <button
        type="button"
        onClick={() => navigateStore(StorePage.Shop)}
        className="inline-flex items-center gap-2 text-xs font-medium text-[#575550] transition-colors hover:text-[#111110] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to Collection</span>
      </button>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Sticky Visual Showcase */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <div className="border border-[#111110]/10 bg-white">
            {galleryTab === 'photo' ? (
              <ProductMedia
                imageUrl={product.imageUrl}
                title={product.name}
                subtitle={`${product.collection} Collection`}
                aspectClass="aspect-[4/3]"
              />
            ) : (
              <div className="flex aspect-[4/3] flex-col items-center justify-center bg-[#141413] px-8 py-12 text-center text-[#F7F5F0]">
                <p className="text-xs tracking-[0.2em] text-[#F7F5F0]/60">
                  REVERSE GRAPHIC &amp; GARMENT ARCHITECTURE
                </p>
                <p className="mt-4 font-display text-3xl font-medium sm:text-4xl">
                  {product.secondaryGraphicTitle}
                </p>
                <p className="mt-3 max-w-md text-sm text-[#F7F5F0]/75">
                  {product.backGraphicStory}
                </p>
                <div className="mt-8 border-t border-[#F7F5F0]/15 pt-4 text-xs text-[#F7F5F0]/65">
                  {product.secondaryGraphicSubtitle}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-[#111110]/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGalleryTab('photo')}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    galleryTab === 'photo'
                      ? 'bg-[#111110] text-[#F7F5F0]'
                      : 'text-[#575550] hover:text-[#111110]'
                  }`}
                >
                  Garment Studio View
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryTab('artwork')}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    galleryTab === 'artwork'
                      ? 'bg-[#111110] text-[#F7F5F0]'
                      : 'text-[#575550] hover:text-[#111110]'
                  }`}
                >
                  Back Artwork Story
                </button>
              </div>
              <span className="text-xs text-[#575550] hidden sm:inline">
                Sample Prototype Visual
              </span>
            </div>
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-5">
          <div className="border border-[#111110]/10 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs text-[#575550]">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.collection} Collection</span>
              <span aria-hidden="true">·</span>
              <span className={isUnavailable ? 'text-[#B91C1C] font-medium' : 'text-[#8A6A3E] font-medium'}>
                {product.availability}
              </span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-medium text-[#111110] sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-3 flex items-baseline gap-3">
              <p className="font-mono-tabular text-2xl font-medium text-[#111110]">
                {formatZar(product.priceZar)}
              </p>
              <span className="text-xs text-[#575550]">Fictional prototype price (ZAR)</span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#575550]">
              {product.description}
            </p>

            {/* Colour Selection */}
            <div className="mt-6 border-t border-[#111110]/10 pt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#111110]">Colour</span>
                <span className="text-[#575550]">{selectedColour}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {product.colours.map((col) => {
                  const active = selectedColour === col.name;
                  return (
                    <button
                      key={col.name}
                      type="button"
                      onClick={() => setSelectedColour(col.name)}
                      className={`inline-flex min-h-[40px] items-center gap-2 border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-[#111110] bg-[#F7F5F0] text-[#111110]'
                          : 'border-[#111110]/15 bg-white text-[#575550] hover:border-[#111110]/40'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-[#111110]/20"
                        style={{ backgroundColor: col.hex }}
                        aria-hidden="true"
                      />
                      <span>{col.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#111110]">Size</span>
                <span className="text-[#575550]">{product.fitNote}</span>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-h-[42px] border text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-[#111110] bg-[#111110] text-[#F7F5F0]'
                          : 'border-[#111110]/20 bg-white text-[#111110] hover:bg-[#F7F5F0]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-6 flex items-stretch gap-3">
              <div className="inline-flex items-center border border-[#111110]/20 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-11 w-11 items-center justify-center text-[#111110] hover:bg-[#F7F5F0] cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-10 text-center font-mono-tabular text-sm font-medium text-[#111110]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-11 w-11 items-center justify-center text-[#111110] hover:bg-[#F7F5F0] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                disabled={isUnavailable}
                onClick={handleAdd}
                className={`flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-medium tracking-wide transition-colors ${
                  isUnavailable
                    ? 'cursor-not-allowed bg-[#EAE6DE] text-[#575550]'
                    : 'cursor-pointer bg-[#111110] text-[#F7F5F0] hover:bg-[#2B2B29]'
                }`}
              >
                {isUnavailable ? (
                  <span>Currently Unavailable</span>
                ) : justAdded ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <span>Add to Bag · {formatZar(product.priceZar * quantity)}</span>
                )}
              </button>
            </div>

            {/* Made-to-Order & Payment Rules */}
            <div className="mt-8 space-y-4 border-t border-[#111110]/10 pt-6 text-xs leading-relaxed text-[#575550]">
              <div>
                <p className="font-semibold text-[#111110]">Made-to-Order Production (Approx. 3 Business Days)</p>
                <p className="mt-1">
                  This garment is manufactured specifically on customer demand by the GOD&apos;S LOV8
                  studio to eliminate waste and maintain small-batch quality.
                </p>
              </div>

              <div>
                <p className="font-semibold text-[#111110]">EFT Payment Before Manufacturing</p>
                <p className="mt-1">
                  Full payment via EFT is required upfront. Production begins only once the business
                  owner confirms receipt of your EFT payment.
                </p>
              </div>

              <div>
                <p className="font-semibold text-[#111110]">Delivery &amp; Collection Options</p>
                <p className="mt-1">
                  Choose Paxi parcel delivery (owner-arranged shipment; configurable delivery fee)
                  or studio self-collection at checkout.
                </p>
              </div>

              <div>
                <p className="font-semibold text-[#111110]">Fabric &amp; Craft Specification</p>
                <p className="mt-1">{product.fabricSpec}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

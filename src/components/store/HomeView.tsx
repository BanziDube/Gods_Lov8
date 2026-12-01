import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_INFO } from '../../data/demoData';
import { usePrototype } from '../../context/PrototypeContext';
import { ProductAvailability, StorePage } from '../../types';
import { formatZar } from '../../utils/format';
import { ProductMedia } from '../ProductMedia';

export const HomeView: React.FC = () => {
  const { products, navigateStore } = usePrototype();
  const featuredProducts = products.filter((p) => p.featured).slice(0, 3);

  return (
    <div>
      {/* 1. Storefront Editorial Hero */}
      <section className="mx-auto max-w-[1280px] px-6 pt-10 pb-16 lg:px-10 lg:pt-14 lg:pb-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.2em] text-[#8A6A3E]">
              {BRAND_INFO.tagline}
            </p>
            <h1 className="mt-4 font-display text-5xl font-medium leading-[1.02] tracking-tight text-[#111110] sm:text-6xl lg:text-[4.25rem] text-balance">
              Contemporary garments shaped by faith, identity and purpose.
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-base leading-relaxed text-[#575550]">
              {BRAND_INFO.name} is a Christian fashion and lifestyle house originating from Africa.
              Every oversized piece is crafted on demand to invite reflection on agape love and
              carry meaningful dialogue beyond appearance.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigateStore(StorePage.Shop)}
                className="inline-flex min-h-[44px] items-center gap-2.5 bg-[#111110] px-6 py-3 text-xs font-medium tracking-wide text-[#F7F5F0] transition-colors hover:bg-[#2B2B29] cursor-pointer"
              >
                <span>Shop Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#brand-philosophy"
                className="inline-flex min-h-[44px] items-center border border-[#111110]/20 px-5 py-3 text-xs font-medium text-[#111110] transition-colors hover:bg-[#EAE6DE]"
              >
                Read Brand Story
              </a>
            </div>
          </div>
        </div>

        {/* Full-bleed 16:9 Campaign Image */}
        <div className="mt-10 overflow-hidden border border-[#111110]/10 bg-[#EAE6DE]">
          <div className="relative aspect-[16/9] w-full">
            <img
              src={BRAND_INFO.heroImageUrl}
              alt="GOD'S LOV8 editorial streetwear campaign featuring models in oversized black and cream garments"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111110]/80 via-[#111110]/30 to-transparent px-6 py-6 sm:px-8 sm:py-8">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs tracking-[0.18em] text-[#F7F5F0]/80">
                    CAMPAIGN ARCHIVE · {BRAND_INFO.tagline}
                  </p>
                  <p className="mt-1 font-display text-2xl font-medium text-[#F7F5F0] sm:text-3xl">
                    Minimal front marks. Expressive scripture studies on the reverse.
                  </p>
                </div>
                <p className="text-xs text-[#F7F5F0]/80 whitespace-nowrap">
                  Crafted on demand · 3 business days
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Merchandise */}
      <section className="border-t border-[#111110]/10 bg-white/60 py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="flex flex-col gap-4 border-b border-[#111110]/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#8A6A3E]">
                FEATURED MERCHANDISE
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#111110] sm:text-4xl">
                Small-batch garments, made to order
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateStore(StorePage.Shop)}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#111110] underline underline-offset-4 transition-colors hover:text-[#8A6A3E] cursor-pointer whitespace-nowrap"
            >
              <span>View Full Catalogue</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <article
                key={product.id}
                onClick={() => navigateStore(StorePage.ProductDetail, product.id)}
                className="group cursor-pointer border border-[#111110]/10 bg-[#F7F5F0] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <ProductMedia
                  imageUrl={product.imageUrl}
                  title={product.name}
                  subtitle={`${product.collection} Collection`}
                  aspectClass="aspect-[4/3]"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-[#575550]">
                    <span>{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.collection} Collection</span>
                    {product.availability === ProductAvailability.Unavailable && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#B91C1C]">Unavailable</span>
                      </>
                    )}
                  </div>
                  <div className="mt-2 flex items-baseline justify-between gap-4">
                    <h3 className="text-base font-semibold text-[#111110] group-hover:underline underline-offset-4">
                      {product.name}
                    </h3>
                    <span className="font-mono-tabular text-sm font-medium text-[#111110] whitespace-nowrap">
                      {formatZar(product.priceZar)}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm text-[#575550]">
                    {product.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#575550]">
            Prototype note: Displayed garments and ZAR prices are fictional demonstration figures for stakeholder validation.
          </p>
        </div>
      </section>

      {/* 3. Brand Philosophy & Storytelling */}
      <section id="brand-philosophy" className="border-t border-[#111110]/10 py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden border border-[#111110]/10 bg-[#EAE6DE]">
                <img
                  src={BRAND_INFO.editorialPortraitUrl}
                  alt="Editorial portrait of model wearing GOD'S LOV8 oversized cream hoodie"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center lg:min-h-[540px]"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between lg:col-span-7 lg:py-2">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#8A6A3E]">
                  BRAND PHILOSOPHY &amp; ORIGIN
                </p>
                <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-[#111110] sm:text-5xl text-balance">
                  More than appearance. Clothing that starts conversations about faith.
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#575550]">
                  Born in South Africa with the vision of becoming an internationally recognised
                  Christian fashion house from the continent, GOD&apos;S LOV8 pairs architectural
                  oversized silhouettes with quiet front marks and expressive reverse artwork.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[#111110]/10 pt-8 sm:grid-cols-2">
                {BRAND_INFO.coreValues.map((value, index) => (
                  <div key={value.title}>
                    <p className="text-xs font-medium text-[#8A6A3E]">
                      0{index + 1}. {value.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#575550]">
                      {value.summary}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-col gap-4 border-t border-[#111110]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-xs text-[#575550]">
                  <span className="font-semibold text-[#111110]">Studio Production Model:</span>{' '}
                  Made to order (~3 business days) · Verified EFT before production · Paxi or Self-Collection
                </div>
                <button
                  type="button"
                  onClick={() => navigateStore(StorePage.Shop)}
                  className="inline-flex min-h-[40px] items-center gap-2 border border-[#111110] px-5 py-2 text-xs font-medium text-[#111110] transition-colors hover:bg-[#111110] hover:text-[#F7F5F0] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Browse Garments</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

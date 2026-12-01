import React, { useMemo, useState } from 'react';
import { usePrototype } from '../../context/PrototypeContext';
import {
  ProductAvailability,
  ProductCategory,
  ProductCollection,
  StorePage,
} from '../../types';
import { formatZar } from '../../utils/format';
import { ProductMedia } from '../ProductMedia';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export const ShopView: React.FC = () => {
  const { products, navigateStore } = usePrototype();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCollection, setSelectedCollection] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const categories = ['All', ...Object.values(ProductCategory)];
  const collections = ['All', ...Object.values(ProductCollection)];

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((p) => {
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const colMatch = selectedCollection === 'All' || p.collection === selectedCollection;
      return catMatch && colMatch;
    });

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.priceZar - b.priceZar);
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.priceZar - a.priceZar);
    }
    return filtered;
  }, [products, selectedCategory, selectedCollection, sortBy]);

  return (
    <section className="mx-auto max-w-[1280px] px-6 py-12 lg:px-10 lg:py-16">
      <div className="border-b border-[#111110]/10 pb-8">
        <p className="text-xs font-medium tracking-[0.16em] text-[#8A6A3E]">
          MERCHANDISE CATALOGUE
        </p>
        <div className="mt-2 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="font-display text-4xl font-medium text-[#111110] sm:text-5xl">
              Made-to-Order Collection
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#575550]">
              Prototype catalogue displaying sample merchandise and fictional South African Rand (ZAR)
              prices for stakeholder review. Production begins after full EFT confirmation.
            </p>
          </div>
          <p className="font-mono-tabular text-xs text-[#575550] whitespace-nowrap">
            Showing {filteredProducts.length} of {products.length} sample garments
          </p>
        </div>
      </div>

      {/* Filter & Sort Controls */}
      <div className="mt-6 flex flex-col gap-4 border-b border-[#111110]/10 pb-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[36px] px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#111110] text-[#F7F5F0]'
                  : 'border border-[#111110]/15 bg-white text-[#575550] hover:text-[#111110]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="collection-filter" className="text-xs text-[#575550] whitespace-nowrap">
              Collection
            </label>
            <select
              id="collection-filter"
              value={selectedCollection}
              onChange={(e) => setSelectedCollection(e.target.value)}
              className="min-h-[36px] border border-[#111110]/20 bg-white px-3 py-1.5 text-xs font-medium text-[#111110] focus:border-[#111110] focus:outline-none"
            >
              {collections.map((col) => (
                <option key={col} value={col}>
                  {col === 'All' ? 'All Collections' : col}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-xs text-[#575550] whitespace-nowrap">
              Sort
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="min-h-[36px] border border-[#111110]/20 bg-white px-3 py-1.5 text-xs font-medium text-[#111110] focus:border-[#111110] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="my-16 border border-[#111110]/10 bg-white p-12 text-center">
          <p className="font-display text-2xl text-[#111110]">No matching garments found</p>
          <p className="mt-2 text-sm text-[#575550]">
            Adjust your category or collection filter to view all prototype items.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSelectedCollection('All');
            }}
            className="mt-5 border border-[#111110] px-5 py-2.5 text-xs font-medium text-[#111110] hover:bg-[#111110] hover:text-[#F7F5F0] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              onClick={() => navigateStore(StorePage.ProductDetail, product.id)}
              className="group flex cursor-pointer flex-col border border-[#111110]/10 bg-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <ProductMedia
                imageUrl={product.imageUrl}
                title={product.name}
                subtitle={`${product.collection} Collection`}
                aspectClass="aspect-[4/3]"
              />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#575550]">
                    <span>{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.collection}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        product.availability === ProductAvailability.MadeToOrder
                          ? 'text-[#111110]'
                          : 'text-[#B91C1C]'
                      }
                    >
                      {product.availability}
                    </span>
                  </div>

                  <div className="mt-2 flex items-baseline justify-between gap-4">
                    <h2 className="text-base font-semibold text-[#111110] group-hover:underline underline-offset-4">
                      {product.name}
                    </h2>
                    <span className="font-mono-tabular text-sm font-medium text-[#111110] whitespace-nowrap">
                      {formatZar(product.priceZar)}
                    </span>
                  </div>

                  <p className="mt-2 line-clamp-2 text-sm text-[#575550]">
                    {product.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#111110]/10 pt-4 text-xs text-[#575550]">
                  <span>{product.sizes.join(' / ')}</span>
                  <span className="font-medium text-[#111110]">View Details →</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import {
  Product,
  ProductAvailability,
  ProductCategory,
  ProductCollection,
} from '../../types';
import { formatZar } from '../../utils/format';

export const AdminProducts: React.FC = () => {
  const { products, updateProduct, addProduct } = usePrototype();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editAvailability, setEditAvailability] = useState<ProductAvailability>(
    ProductAvailability.MadeToOrder
  );

  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('720');
  const [newCategory, setNewCategory] = useState<ProductCategory>(ProductCategory.Tees);
  const [newCollection, setNewCollection] = useState<ProductCollection>(
    ProductCollection.Beginnings
  );
  const [newDesc, setNewDesc] = useState('');

  const beginEdit = (product: Product) => {
    setEditingId(product.id);
    setEditName(product.name);
    setEditPrice(String(product.priceZar));
    setEditDesc(product.description);
    setEditAvailability(product.availability);
  };

  const saveEdit = (productId: string) => {
    const parsedPrice = Math.max(0, Number(editPrice) || 0);
    updateProduct(productId, {
      name: editName.trim() || 'Untitled Garment',
      priceZar: parsedPrice,
      description: editDesc.trim(),
      availability: editAvailability,
    });
    setEditingId(null);
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addProduct({
      name: newName.trim(),
      category: newCategory,
      collection: newCollection,
      priceZar: Math.max(0, Number(newPrice) || 0),
      description:
        newDesc.trim() ||
        'Sample prototype garment crafted on demand in small batches.',
      backGraphicStory: 'Prototype back-print editorial concept.',
      fabricSpec: 'Heavyweight South African cotton jersey · Made to order',
      fitNote: 'Contemporary oversized fit.',
      sizes: newCategory === ProductCategory.Accessories ? ['One Size'] : ['S', 'M', 'L', 'XL'],
      colours: [
        { name: 'Obsidian Black', hex: '#141413' },
        { name: 'Warm Cream', hex: '#EDE7D9' },
      ],
      secondaryGraphicTitle: newName.trim().toUpperCase(),
      secondaryGraphicSubtitle: 'Prototype sample garment · Made to order',
      availability: ProductAvailability.MadeToOrder,
      featured: false,
    });
    setNewName('');
    setNewPrice('720');
    setNewDesc('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6 max-w-[1200px]">
      <div className="flex flex-col gap-4 border-b border-[#111110]/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-medium text-[#111110] sm:text-4xl">
            Product Management
          </h1>
          <p className="mt-1 text-sm text-[#575550]">
            Edits made here update the customer storefront immediately. Existing historical orders
            retain their original purchase price.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm((v) => !v)}
          className="inline-flex min-h-[40px] items-center gap-2 bg-[#111110] px-4 py-2 text-xs font-medium text-[#F7F5F0] hover:bg-[#2B2B29] cursor-pointer whitespace-nowrap shrink-0"
        >
          {showAddForm ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          <span>{showAddForm ? 'Close Form' : 'Add Sample Product'}</span>
        </button>
      </div>

      {/* Add Sample Product Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddProduct}
          className="border border-[#111110]/15 bg-white p-6 space-y-4"
        >
          <h2 className="font-display text-2xl font-medium text-[#111110]">
            Add Sample Prototype Product
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2">
              <label htmlFor="new-prod-name" className="block text-xs font-medium text-[#111110]">
                Product Name
              </label>
              <input
                id="new-prod-name"
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Agape Oversized Cap"
                className="mt-1 w-full min-h-[38px] border border-[#111110]/20 px-3 py-1.5 text-xs text-[#111110] focus:border-[#111110] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="new-prod-price" className="block text-xs font-medium text-[#111110]">
                Prototype Price (ZAR)
              </label>
              <input
                id="new-prod-price"
                type="number"
                min={0}
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                className="mt-1 w-full min-h-[38px] border border-[#111110]/20 px-3 py-1.5 font-mono-tabular text-xs text-[#111110] focus:border-[#111110] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="new-prod-cat" className="block text-xs font-medium text-[#111110]">
                Category
              </label>
              <select
                id="new-prod-cat"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as ProductCategory)}
                className="mt-1 w-full min-h-[38px] border border-[#111110]/20 bg-white px-3 py-1.5 text-xs text-[#111110]"
              >
                {Object.values(ProductCategory).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="new-prod-col" className="block text-xs font-medium text-[#111110]">
                Collection
              </label>
              <select
                id="new-prod-col"
                value={newCollection}
                onChange={(e) => setNewCollection(e.target.value as ProductCollection)}
                className="mt-1 w-full min-h-[38px] border border-[#111110]/20 bg-white px-3 py-1.5 text-xs text-[#111110]"
              >
                {Object.values(ProductCollection).map((col) => (
                  <option key={col} value={col}>
                    {col}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="new-prod-desc" className="block text-xs font-medium text-[#111110]">
                Description
              </label>
              <input
                id="new-prod-desc"
                type="text"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Brief garment description & made-to-order details"
                className="mt-1 w-full min-h-[38px] border border-[#111110]/20 px-3 py-1.5 text-xs text-[#111110] focus:border-[#111110] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="border border-[#111110]/20 px-4 py-2 text-xs font-medium text-[#111110] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#111110] px-5 py-2 text-xs font-medium text-[#F7F5F0] hover:bg-[#2B2B29] cursor-pointer"
            >
              Save Sample Product
            </button>
          </div>
        </form>
      )}

      {/* Product List */}
      <div className="space-y-4">
        {products.map((product) => {
          const isEditing = editingId === product.id;

          return (
            <div
              key={product.id}
              className="border border-[#111110]/10 bg-white p-5 sm:p-6"
            >
              {isEditing ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="block text-xs font-medium text-[#111110]">
                        Product Name
                      </label>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="mt-1 w-full min-h-[38px] border border-[#111110]/25 px-3 py-1.5 text-xs text-[#111110]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#111110]">
                        Prototype Price (ZAR)
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={editPrice}
                        onChange={(e) => setEditPrice(e.target.value)}
                        className="mt-1 w-full min-h-[38px] border border-[#111110]/25 px-3 py-1.5 font-mono-tabular text-xs text-[#111110]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#111110]">
                        Availability
                      </label>
                      <select
                        value={editAvailability}
                        onChange={(e) =>
                          setEditAvailability(e.target.value as ProductAvailability)
                        }
                        className="mt-1 w-full min-h-[38px] border border-[#111110]/25 bg-white px-3 py-1.5 text-xs text-[#111110]"
                      >
                        {Object.values(ProductAvailability).map((av) => (
                          <option key={av} value={av}>
                            {av}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#111110]">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={editDesc}
                      onChange={(e) => setEditDesc(e.target.value)}
                      className="mt-1 w-full border border-[#111110]/25 p-2.5 text-xs text-[#111110]"
                    />
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="border border-[#111110]/20 px-4 py-2 text-xs font-medium text-[#111110] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => saveEdit(product.id)}
                      className="bg-[#111110] px-5 py-2 text-xs font-medium text-[#F7F5F0] hover:bg-[#2B2B29] cursor-pointer"
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#575550]">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.collection}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          product.availability === ProductAvailability.MadeToOrder
                            ? 'font-medium text-[#16A34A]'
                            : 'font-medium text-[#B91C1C]'
                        }
                      >
                        {product.availability}
                      </span>
                    </div>
                    <h2 className="text-base font-semibold text-[#111110]">{product.name}</h2>
                    <p className="text-xs leading-relaxed text-[#575550]">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-5 shrink-0">
                    <span className="font-mono-tabular text-base font-semibold text-[#111110]">
                      {formatZar(product.priceZar)}
                    </span>
                    <button
                      type="button"
                      onClick={() => beginEdit(product)}
                      className="min-h-[38px] border border-[#111110]/20 px-4 py-2 text-xs font-medium text-[#111110] transition-colors hover:bg-[#F7F5F0] cursor-pointer whitespace-nowrap"
                    >
                      Edit Product
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

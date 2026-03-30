// components/NewItemsSection.tsx
'use client';

import { useState, useEffect } from 'react';
import { ProductCard } from './ProductCard';

export function NewItemsSection() {
  const [newProducts, setNewProducts] = useState([]);

  useEffect(() => {
    fetch('/api/products?page=1&limit=4')
      .then(res => res.json())
      .then(data => {
        const newItems = data.products.filter((p: any) => p.isNew);
        setNewProducts(newItems.slice(0, 4));
      });
  }, []);

  if (newProducts.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-6">Новинки</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {newProducts.map((product: any) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
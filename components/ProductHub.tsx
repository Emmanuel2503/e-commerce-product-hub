"use client";

import { useEffect, useMemo, useState } from "react";
import { getProducts } from "@/lib/api";
import { localizeProduct } from "@/lib/translations";
import type { Product, SortOrder } from "@/lib/types";
import Hero from "./Hero";
import UtilityBar from "./UtilityBar";
import ProductGrid from "./ProductGrid";
import ProductSkeleton from "./ProductSkeleton";
import ProductModal from "./ProductModal";

export default function ProductHub() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("none");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      try {
        setLoading(true);
        setError(null);
        const data = await getProducts();
        if (!cancelled) setProducts(data.map(localizeProduct));
      } catch {
        if (!cancelled) {
          setError("No pudimos cargar los productos. Intenta de nuevo más tarde.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadProducts();
    return () => {
      cancelled = true;
    };
  }, []);

  const categories = useMemo(
    () => Array.from(new Set(products.map((product) => product.category))),
    [products]
  );

  const visibleProducts = useMemo(() => {
    const filtered =
      selectedCategory === "all"
        ? products
        : products.filter((product) => product.category === selectedCategory);

    if (sortOrder === "asc") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortOrder === "desc") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return filtered;
  }, [products, selectedCategory, sortOrder]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-64 animate-pulse rounded-2xl bg-slate-100 sm:h-80" />
        <ProductSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {products[0] && <Hero product={products[0]} />}

      <UtilityBar
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
        productCount={visibleProducts.length}
      />

      <ProductGrid products={visibleProducts} onSelect={setSelectedProduct} />

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}

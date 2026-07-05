"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { translateCategory } from "@/lib/translations";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  const { addToCart } = useCart();
  const isLastAvailable = product.rating.count < 50;

  return (
    <div
      onClick={() => onSelect(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter") onSelect(product);
      }}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-square w-full bg-white p-6">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-contain transition-transform duration-300 group-hover:scale-105"
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
            isLastAvailable
              ? "bg-amber-100 text-amber-700"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {isLastAvailable ? "¡Últimos Disponibles!" : translateCategory(product.category)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 text-sm font-medium text-slate-800">
          {product.title}
        </h3>

        <span className="w-fit rounded-full bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-500">
          ★ {product.rating.rate.toFixed(1)} ({product.rating.count})
        </span>

        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-lg font-bold text-slate-900">
            ${product.price.toFixed(2)}
          </span>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              addToCart(product);
            }}
            aria-label={`Añadir ${product.title} al carrito`}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-lg font-semibold text-white shadow-sm transition-colors hover:bg-emerald-600"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}

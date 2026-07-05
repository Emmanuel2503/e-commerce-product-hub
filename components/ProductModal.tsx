"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { translateCategory } from "@/lib/translations";
import type { Product } from "@/lib/types";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const { addToCart } = useCart();

  useEffect(() => {
    if (!product) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative flex w-full max-w-2xl flex-col gap-6 overflow-hidden rounded-2xl bg-white p-6 shadow-xl sm:flex-row sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
        >
          ✕
        </button>

        <div className="relative mx-auto h-48 w-48 shrink-0 sm:h-56 sm:w-56">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="224px"
            className="object-contain"
          />
        </div>

        <div className="flex flex-1 flex-col gap-3">
          <span className="w-fit rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold capitalize text-slate-600">
            {translateCategory(product.category)}
          </span>

          <h2 className="text-xl font-bold leading-snug text-slate-900">
            {product.title}
          </h2>

          <span className="w-fit rounded-full bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-500">
            ★ {product.rating.rate.toFixed(1)} ({product.rating.count} reseñas)
          </span>

          <p className="text-sm leading-relaxed text-slate-600">
            {product.description}
          </p>

          <div className="mt-auto flex items-center justify-between pt-4">
            <span className="text-2xl font-bold text-slate-900">
              ${product.price.toFixed(2)}
            </span>
            <button
              type="button"
              onClick={() => {
                addToCart(product);
                onClose();
              }}
              className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-600"
            >
              Añadir al Carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

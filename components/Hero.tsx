"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/lib/types";

export default function Hero({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <section className="rounded-2xl border border-slate-200 bg-slate-100">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 py-10 sm:px-10 md:grid-cols-2 md:py-14">
        <div className="order-2 flex flex-col gap-4 md:order-1">
          <span className="w-fit rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-600">
            Producto Destacado
          </span>
          <h1 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            {product.title}
          </h1>
          <p className="line-clamp-3 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
            {product.description}
          </p>
          <div className="flex items-center gap-4 pt-2">
            <span className="text-2xl font-bold text-slate-900">
              ${product.price.toFixed(2)}
            </span>
            <button
              type="button"
              onClick={() => addToCart(product)}
              className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-600"
            >
              Añadir al Carrito
            </button>
          </div>
        </div>

        <div className="relative order-1 mx-auto h-56 w-56 sm:h-72 sm:w-72 md:order-2">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(min-width: 768px) 320px, 256px"
            className="object-contain"
            preload
          />
        </div>
      </div>
    </section>
  );
}

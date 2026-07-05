"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function CartSidebar() {
  const {
    items,
    isCartOpen,
    closeCart,
    increment,
    decrement,
    removeFromCart,
    totalPrice,
  } = useCart();

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") closeCart();
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [closeCart]);

  return (
    <>
      <div
        onClick={closeCart}
        aria-hidden={!isCartOpen}
        className={`fixed inset-0 z-40 bg-slate-900/40 transition-opacity ${
          isCartOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-label="Carrito de compras"
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col bg-white shadow-xl transition-transform duration-300 ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-slate-900">Tu Carrito</h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Cerrar carrito"
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
          >
            ✕
          </button>
        </div>

        <div className="scrollbar-thin flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <p className="mt-10 text-center text-sm text-slate-500">
              Tu carrito está vacío. ¡Añade algún producto!
            </p>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-3">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="64px"
                      className="object-contain p-1"
                    />
                  </div>

                  <div className="flex flex-1 flex-col">
                    <p className="line-clamp-2 text-sm font-medium text-slate-800">
                      {product.title}
                    </p>
                    <span className="mt-1 text-sm font-semibold text-slate-900">
                      ${product.price.toFixed(2)}
                    </span>

                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => decrement(product.id)}
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-300 text-slate-600 hover:bg-slate-100"
                      >
                        −
                      </button>
                      <span className="w-5 text-center text-sm">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => increment(product.id)}
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-300 text-slate-600 hover:bg-slate-100"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="ml-auto text-xs font-medium text-slate-400 hover:text-red-500"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-slate-200 px-6 py-4">
          <div className="mb-4 flex items-center justify-between text-base font-semibold text-slate-900">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <button
            type="button"
            disabled={items.length === 0}
            className="w-full rounded-full bg-emerald-500 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-600 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
          >
            Finalizar Compra
          </button>
        </div>
      </aside>
    </>
  );
}

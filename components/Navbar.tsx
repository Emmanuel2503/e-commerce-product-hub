"use client";

import { useCart } from "@/context/CartContext";

const NAV_LINKS = ["Inicio", "Productos", "Ofertas", "Contacto"];

export default function Navbar() {
  const { totalItems, toggleCart } = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <span className="text-xl font-bold tracking-tight text-slate-900">
          Product<span className="text-emerald-500">Hub</span>
        </span>

        <ul className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a href="#" className="transition-colors hover:text-slate-900">
                {link}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={toggleCart}
          aria-label="Abrir carrito de compras"
          className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:border-emerald-300 hover:text-emerald-600"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            className="h-5 w-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 3h1.386c.51 0 .955.343 1.087.836l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 1.994-4.694 2.602-7.152.084-.34-.17-.67-.52-.67H5.106M7.5 14.25 5.106 5.272M9.75 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm9 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
            />
          </svg>
          {totalItems > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1 text-xs font-semibold text-white">
              {totalItems}
            </span>
          )}
        </button>
      </nav>
    </header>
  );
}

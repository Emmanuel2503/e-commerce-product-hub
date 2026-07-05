"use client";

import { useState } from "react";
import type { SortOrder } from "@/lib/types";
import { translateCategory } from "@/lib/translations";

const SORT_LABELS: Record<SortOrder, string> = {
  none: "Relevancia",
  asc: "Precio: menor a mayor",
  desc: "Precio: mayor a menor",
};

interface UtilityBarProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  sortOrder: SortOrder;
  onSortChange: (order: SortOrder) => void;
  productCount: number;
}

export default function UtilityBar({
  categories,
  selectedCategory,
  onCategoryChange,
  sortOrder,
  onSortChange,
  productCount,
}: UtilityBarProps) {
  const [openMenu, setOpenMenu] = useState<"filter" | "sort" | null>(null);

  function toggleMenu(menu: "filter" | "sort") {
    setOpenMenu((current) => (current === menu ? null : menu));
  }

  return (
    <div className="flex flex-col gap-4 border-b border-slate-200 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2 text-sm text-slate-600">
        <span className="font-semibold capitalize text-slate-900">
          {selectedCategory === "all"
            ? "Todas las categorías"
            : translateCategory(selectedCategory)}
        </span>
        <span className="text-slate-300">•</span>
        <span>{productCount} productos</span>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <button
            type="button"
            onClick={() => toggleMenu("filter")}
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:border-emerald-300"
          >
            Filtrar
          </button>
          {openMenu === "filter" && (
            <ul className="absolute right-0 z-20 mt-2 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onCategoryChange("all");
                    setOpenMenu(null);
                  }}
                  className={`block w-full px-4 py-2 text-left text-sm capitalize hover:bg-slate-50 ${
                    selectedCategory === "all"
                      ? "font-semibold text-emerald-600"
                      : "text-slate-700"
                  }`}
                >
                  Todas
                </button>
              </li>
              {categories.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => {
                      onCategoryChange(category);
                      setOpenMenu(null);
                    }}
                    className={`block w-full px-4 py-2 text-left text-sm capitalize hover:bg-slate-50 ${
                      selectedCategory === category
                        ? "font-semibold text-emerald-600"
                        : "text-slate-700"
                    }`}
                  >
                    {translateCategory(category)}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => toggleMenu("sort")}
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:border-emerald-300"
          >
            Ordenar
          </button>
          {openMenu === "sort" && (
            <ul className="absolute right-0 z-20 mt-2 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg">
              {(Object.keys(SORT_LABELS) as SortOrder[]).map((order) => (
                <li key={order}>
                  <button
                    type="button"
                    onClick={() => {
                      onSortChange(order);
                      setOpenMenu(null);
                    }}
                    className={`block w-full px-4 py-2 text-left text-sm hover:bg-slate-50 ${
                      sortOrder === order
                        ? "font-semibold text-emerald-600"
                        : "text-slate-700"
                    }`}
                  >
                    {SORT_LABELS[order]}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

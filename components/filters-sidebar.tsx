"use client";

import { SlidersHorizontal, ArrowUpDown } from "lucide-react";

interface FiltersSidebarProps {
  selectedColorFilter: string;
  setSelectedColorFilter: (val: string) => void;
  selectedSizeFilter: string;
  setSelectedSizeFilter: (val: string) => void;
  sortOption: string;
  setSortOption: (val: string) => void;
}

export function FiltersSidebar({
  selectedColorFilter,
  setSelectedColorFilter,
  selectedSizeFilter,
  setSelectedSizeFilter,
  sortOption,
  setSortOption,
}: FiltersSidebarProps) {
  return (
    <aside className="w-full lg:w-64 flex-shrink-0 space-y-6">
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800/80 rounded-2xl p-6 space-y-6 sticky top-24">
        <div className="flex items-center gap-2 pb-3 border-b border-neutral-100 dark:border-neutral-800">
          <SlidersHorizontal className="h-4 w-4 text-neutral-700 dark:text-neutral-300" />
          <h3 className="font-semibold text-neutral-950 dark:text-white">Filters</h3>
        </div>

        {/* Filter Color */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            Colors
          </h4>
          <div className="flex flex-wrap gap-2">
            {["all", "black", "white", "olive", "charcoal"].map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColorFilter(color)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border capitalize transition-all ${
                  selectedColorFilter === color
                    ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white"
                    : "bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400 dark:bg-neutral-900 dark:text-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700"
                }`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Size */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            Sizes
          </h4>
          <div className="flex flex-wrap gap-2">
            {["all", "S", "M", "L", "XL"].map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSizeFilter(size)}
                className={`h-8 w-10 flex items-center justify-center rounded-lg text-xs font-medium border transition-all ${
                  selectedSizeFilter === size
                    ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white"
                    : "bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400 dark:bg-neutral-900 dark:text-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Sorting */}
        <div className="space-y-3 pt-3 border-t border-neutral-100 dark:border-neutral-800">
          <div className="flex items-center gap-1.5">
            <ArrowUpDown className="h-3.5 w-3.5 text-neutral-400" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
              Sort By
            </h4>
          </div>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg p-2.5 text-xs text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white"
          >
            <option value="default">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Alphabetical</option>
          </select>
        </div>
      </div>
    </aside>
  );
}

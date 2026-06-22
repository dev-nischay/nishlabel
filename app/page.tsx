"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/navbar";
import { useCartStore } from "@/lib/cart-store";
import { PRODUCTS, Product } from "@/lib/products";
import { HeroBanner } from "@/components/hero-banner";
import { FiltersSidebar } from "@/components/filters-sidebar";
import { ProductCard } from "@/components/product-card";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  // Filters State
  const [selectedColorFilter, setSelectedColorFilter] = useState<string>("all");
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<string>("all");
  const [sortOption, setSortOption] = useState<string>("default");

  // Selection states for cards (so each card can have its size/color selected)
  const [cardSelections, setCardSelections] = useState<
    Record<string, { color: string; size: string }>
  >({});

  const [addedItemMessage, setAddedItemMessage] = useState<string | null>(null);

  // Hydration fix
  useEffect(() => {
    setMounted(true);
    // Initialize default selections for each product card
    const defaults: Record<string, { color: string; size: string }> = {};
    PRODUCTS.forEach((p) => {
      defaults[p.id] = { color: p.colors[0], size: p.sizes[0] };
    });
    setCardSelections(defaults);
  }, []);

  const handleCardColorChange = (productId: string, color: string) => {
    setCardSelections((prev) => ({
      ...prev,
      [productId]: { ...prev[productId], color },
    }));
  };

  const handleCardSizeChange = (productId: string, size: string) => {
    setCardSelections((prev) => ({
      ...prev,
      [productId]: { ...prev[productId], size },
    }));
  };

  const triggerToast = (message: string) => {
    setAddedItemMessage(message);
    setTimeout(() => {
      setAddedItemMessage(null);
    }, 3000);
  };

  const handleAddToCart = (product: Product, color: string, size: string) => {
    addItem(product, color, size);
    triggerToast(`Added ${product.name} (${size}/${color}) to cart`);
  };

  // Filter & Sort Logic
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesColor =
      selectedColorFilter === "all" || product.colors.includes(selectedColorFilter);
    const matchesSize =
      selectedSizeFilter === "all" || product.sizes.includes(selectedSizeFilter);
    return matchesColor && matchesSize;
  }).sort((a, b) => {
    if (sortOption === "price-asc") return a.price - b.price;
    if (sortOption === "price-desc") return b.price - a.price;
    if (sortOption === "name-asc") return a.name.localeCompare(b.name);
    return 0; // Default
  });

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 dark:bg-neutral-950 transition-colors duration-300">
      <Navbar />
      <HeroBanner />

      {/* Main E-commerce Catalog Section */}
      <main className="container mx-auto px-4 py-12 max-w-7xl flex-1 flex flex-col lg:flex-row gap-8">
        
        <FiltersSidebar 
          selectedColorFilter={selectedColorFilter}
          setSelectedColorFilter={setSelectedColorFilter}
          selectedSizeFilter={selectedSizeFilter}
          setSelectedSizeFilter={setSelectedSizeFilter}
          sortOption={sortOption}
          setSortOption={setSortOption}
        />

        {/* Product Grid Area */}
        <section className="flex-1 space-y-6">
          <div className="flex justify-between items-center text-sm text-neutral-500 dark:text-neutral-400">
            <p>{filteredProducts.length} premium pieces found</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {filteredProducts.map((product) => {
              const selection = cardSelections[product.id] || {
                color: product.colors[0],
                size: product.sizes[0],
              };

              return (
                <ProductCard 
                  key={product.id}
                  product={product}
                  selection={selection}
                  onColorChange={handleCardColorChange}
                  onSizeChange={handleCardSizeChange}
                  onAddToCart={handleAddToCart}
                />
              );
            })}
          </div>
        </section>
      </main>

      {/* Floating success banner */}
      {addedItemMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-black/95 dark:bg-white/95 text-white dark:text-black text-xs font-semibold px-5 py-3.5 shadow-2xl rounded-2xl flex items-center gap-3 backdrop-blur-md animate-in slide-in-from-bottom duration-300">
          <div className="h-5 w-5 rounded-full bg-green-500 text-white flex items-center justify-center font-bold">
            ✓
          </div>
          <span>{addedItemMessage}</span>
        </div>
      )}
    </div>
  );
}

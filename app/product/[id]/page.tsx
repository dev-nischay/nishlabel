"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, ShoppingCart, ShieldCheck, RefreshCw } from "lucide-react";
import Navbar from "@/components/navbar";
import { useCartStore } from "@/lib/cart-store";
import { PRODUCTS } from "@/lib/products";
import { Button } from "@/components/ui/button";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [mounted, setMounted] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const product = PRODUCTS.find((p) => p.id === resolvedParams.id);

  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [activeImage, setActiveImage] = useState<string>("");
  const [addedItemMessage, setAddedItemMessage] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    if (product) {
      setSelectedColor(product.colors[0]);
      setSelectedSize(product.sizes[0]);
      setActiveImage(product.gallery[0]);
    }
  }, [product]);

  if (!product) {
    return notFound();
  }

  const triggerToast = (message: string) => {
    setAddedItemMessage(message);
    setTimeout(() => {
      setAddedItemMessage(null);
    }, 3000);
  };

  const handleAddToCart = () => {
    if (selectedColor && selectedSize) {
      addItem(product, selectedColor, selectedSize);
      triggerToast(`Added ${product.name} (${selectedSize}/${selectedColor}) to cart`);
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 dark:bg-neutral-950 transition-colors duration-300">
      <Navbar />

      <main className="container mx-auto px-4 py-8 md:py-16 max-w-7xl flex-1 flex flex-col lg:flex-row gap-12 lg:gap-16">
        {/* Left Column: Image Gallery */}
        <div className="w-full lg:w-1/2 flex flex-col gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Catalog
          </Link>
          
          {/* Main Image */}
          <div className="w-full aspect-[4/5] bg-neutral-100 dark:bg-neutral-900 rounded-3xl overflow-hidden relative border border-neutral-200 dark:border-neutral-850">
            <img
              src={activeImage}
              alt={product.name}
              className="object-cover h-full w-full transition-opacity duration-300"
            />
          </div>

          {/* Thumbnail Gallery */}
          <div className="flex gap-4 overflow-x-auto pb-2 hide-scrollbar">
            {product.gallery.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`h-24 w-20 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all ${
                  activeImage === img
                    ? "border-black dark:border-white"
                    : "border-transparent hover:border-neutral-300 dark:hover:border-neutral-700"
                }`}
              >
                <img src={img} alt={`Thumbnail ${idx}`} className="object-cover h-full w-full" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Product Details */}
        <div className="w-full lg:w-1/2 flex flex-col py-0 lg:py-10">
          <div className="space-y-4 mb-8">
            <h1 className="text-3xl md:text-5xl font-bold text-neutral-950 dark:text-white tracking-tight">
              {product.name}
            </h1>
            <p className="text-2xl font-bold text-neutral-800 dark:text-neutral-200">
              ${product.price.toFixed(2)}
            </p>
          </div>

          <p className="text-sm md:text-base text-neutral-500 dark:text-neutral-400 leading-relaxed font-light mb-10 max-w-lg">
            {product.description}
          </p>

          {/* Color Selector */}
          <div className="space-y-3 mb-8">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">Color / <span className="text-neutral-950 dark:text-white capitalize">{selectedColor}</span></h4>
            <div className="flex gap-3">
              {product.colors.map((col) => (
                <button
                  key={col}
                  onClick={() => setSelectedColor(col)}
                  className={`h-10 w-10 rounded-full border-2 flex items-center justify-center capitalize transition-all ${
                    selectedColor === col
                      ? "border-black dark:border-white ring-2 ring-offset-2 ring-black dark:ring-white dark:ring-offset-neutral-950"
                      : "border-neutral-300 dark:border-neutral-700 hover:scale-105"
                  }`}
                  style={{
                    backgroundColor:
                      col === "black"
                        ? "#171717"
                        : col === "white"
                        ? "#f8fafc"
                        : col === "olive"
                        ? "#556b2f"
                        : "#4a5568", // charcoal
                  }}
                >
                  {selectedColor === col && (
                    <Check
                      className={`h-4 w-4 ${
                        col === "white" ? "text-black" : "text-white"
                      }`}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-3 mb-10">
            <div className="flex justify-between items-center max-w-md">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">Size</h4>
              <button className="text-xs text-neutral-500 underline underline-offset-4 hover:text-neutral-900 dark:hover:text-white transition-colors">Size Guide</button>
            </div>
            <div className="flex gap-3 flex-wrap max-w-md">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`h-12 flex-1 min-w-[3.5rem] flex items-center justify-center rounded-xl text-sm font-bold border-2 transition-all ${
                    selectedSize === sz
                      ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white"
                      : "bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400 dark:bg-neutral-900 dark:text-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <Button
            onClick={handleAddToCart}
            className="w-full max-w-md py-7 rounded-2xl bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 font-semibold text-lg flex items-center justify-center gap-3 transition-all hover:gap-4 shadow-lg"
          >
            <ShoppingCart className="h-5 w-5" />
            Add to Cart
          </Button>

          {/* Trust Badges */}
          <div className="flex items-center gap-6 mt-12 text-xs font-medium text-neutral-500 dark:text-neutral-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" />
              Secure Checkout
            </div>
            <div className="flex items-center gap-2">
              <RefreshCw className="h-4 w-4" />
              30-Day Returns
            </div>
          </div>
        </div>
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
      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

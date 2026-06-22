"use client";

import Link from "next/link";
import { Check, ShoppingCart } from "lucide-react";
import { Product } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ProductCardProps {
  product: Product;
  selection: { color: string; size: string };
  onColorChange: (productId: string, color: string) => void;
  onSizeChange: (productId: string, size: string) => void;
  onAddToCart: (product: Product, color: string, size: string) => void;
}

export function ProductCard({
  product,
  selection,
  onColorChange,
  onSizeChange,
  onAddToCart,
}: ProductCardProps) {
  return (
    <Card className="group overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 hover:shadow-xl dark:hover:shadow-[0_0_30px_rgba(255,255,255,0.02)] transition-all duration-300 rounded-2xl flex flex-col justify-between">
      <CardContent className="p-0 flex flex-col h-full justify-between">
        {/* Link to dedicated product page */}
        <Link href={`/product/${product.id}`} className="block relative aspect-[4/5] bg-neutral-100 dark:bg-neutral-950 w-full overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="object-cover h-full w-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          {/* Dark gradient filter on card hover */}
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </Link>

        {/* Product Specs */}
        <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex justify-between items-start gap-1">
              <Link href={`/product/${product.id}`}>
                <h3 className="font-semibold text-base text-neutral-950 dark:text-white hover:underline decoration-neutral-400 underline-offset-4">
                  {product.name}
                </h3>
              </Link>
              <span className="font-bold text-base text-neutral-950 dark:text-white">
                ${product.price.toFixed(2)}
              </span>
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2">
              {product.description}
            </p>
          </div>

          {/* Options and add to cart */}
          <div className="space-y-4 pt-2">
            {/* Size Picker */}
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10px] uppercase font-bold text-neutral-400 dark:text-neutral-500">
                Select Size
              </span>
              <div className="flex gap-1">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => onSizeChange(product.id, sz)}
                    className={`text-[10px] font-bold h-6 w-7 flex items-center justify-center rounded transition-all ${
                      selection.size === sz
                        ? "bg-black text-white dark:bg-white dark:text-black"
                        : "bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:border-neutral-400 dark:hover:border-neutral-600"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Picker */}
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10px] uppercase font-bold text-neutral-400 dark:text-neutral-500">
                Select Color
              </span>
              <div className="flex gap-1.5">
                {product.colors.map((col) => {
                  const isSelected = selection.color === col;
                  return (
                    <button
                      key={col}
                      onClick={() => onColorChange(product.id, col)}
                      className={`h-5 w-5 rounded-full border flex items-center justify-center transition-all ${
                        isSelected
                          ? "border-black dark:border-white ring-1 ring-offset-2 ring-black dark:ring-white dark:ring-offset-neutral-950"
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
                      title={col}
                    >
                      {isSelected && (
                        <Check
                          className={`h-2.5 w-2.5 ${
                            col === "white" ? "text-black" : "text-white"
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <Button
              onClick={() => onAddToCart(product, selection.color, selection.size)}
              className="w-full mt-2 rounded-xl py-5 bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100 font-medium flex items-center justify-center gap-2 transition-all hover:gap-3"
            >
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

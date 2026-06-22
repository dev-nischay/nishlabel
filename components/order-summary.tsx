"use client";

import { ShoppingBag } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { CartItem } from "@/lib/cart-store";

interface OrderSummaryProps {
  items: CartItem[];
  totalPrice: number;
}

export function OrderSummary({ items, totalPrice }: OrderSummaryProps) {
  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 p-6 md:p-8 rounded-3xl sticky top-24 space-y-6 shadow-sm">
      <div className="flex items-center gap-2 pb-3 border-b border-neutral-100 dark:border-neutral-800">
        <ShoppingBag className="h-5 w-5 text-neutral-700 dark:text-neutral-300" />
        <h3 className="font-semibold text-neutral-950 dark:text-white">Order Summary</h3>
      </div>

      <div className="divide-y divide-neutral-100 dark:divide-neutral-800 max-h-[400px] overflow-y-auto pr-2">
        {items.length === 0 ? (
          <div className="py-12 flex flex-col items-center justify-center text-center gap-2">
            <ShoppingBag className="h-8 w-8 text-neutral-300 dark:text-neutral-700" />
            <span className="text-sm font-medium text-neutral-500">No items in your cart</span>
          </div>
        ) : (
          items.map((item) => (
            <div
              key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
              className="py-5 flex gap-4 first:pt-0 last:pb-0"
            >
              <div className="h-20 w-16 bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-900 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center text-[8px] text-neutral-400">
                {item.product.image ? (
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  "No Image"
                )}
              </div>
              <div className="flex-1 flex flex-col justify-between min-w-0">
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="text-sm font-semibold text-neutral-950 dark:text-white truncate">
                      {item.product.name}
                    </h4>
                    <p className="text-sm font-bold text-neutral-950 dark:text-white">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-1 uppercase font-medium tracking-wide">
                    {item.selectedSize} / {item.selectedColor}
                  </p>
                </div>
                <span className="text-xs text-neutral-500 font-medium">
                  Qty: {item.quantity}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="space-y-4 pt-5 border-t border-neutral-100 dark:border-neutral-800">
        <div className="flex justify-between text-sm text-neutral-600 dark:text-neutral-400">
          <span>Subtotal</span>
          <span className="font-medium text-neutral-900 dark:text-white">${totalPrice.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm text-neutral-600 dark:text-neutral-400">
          <span>Shipping</span>
          <span className="text-green-600 dark:text-green-400 font-medium tracking-wide uppercase text-xs mt-0.5">Free</span>
        </div>
        <Separator className="bg-neutral-100 dark:bg-neutral-800" />
        <div className="flex justify-between text-base font-bold text-neutral-950 dark:text-white pt-1">
          <span>Total Amount</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

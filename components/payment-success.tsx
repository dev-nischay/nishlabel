"use client";

import Link from "next/link";
import { ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CartItem } from "@/lib/cart-store";

interface PaymentSuccessProps {
  orderNumber: string;
  items: CartItem[];
  totalPrice: number;
  onReset: () => void;
}

export function PaymentSuccess({ orderNumber, items, totalPrice, onReset }: PaymentSuccessProps) {
  return (
    <div className="w-full max-w-xl text-center space-y-8 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 p-8 md:p-12 rounded-3xl shadow-xl animate-in fade-in zoom-in-95 duration-500">
      <div className="mx-auto h-20 w-20 rounded-full bg-green-50 dark:bg-green-950/30 flex items-center justify-center border border-green-200 dark:border-green-800 text-green-600 dark:text-green-400 animate-bounce">
        <ShieldCheck className="h-10 w-10" />
      </div>
      
      <div className="space-y-3">
        <h2 className="text-2xl md:text-3xl font-bold text-neutral-950 dark:text-white">
          Payment Successful
        </h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-md mx-auto">
          Thank you for your order. We are preparing your premium nishlabel items for shipment.
        </p>
      </div>

      <div className="bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-900 rounded-2xl p-6 text-left space-y-4">
        <div className="flex justify-between items-center text-xs font-bold text-neutral-400 uppercase tracking-wider">
          <span>Receipt Summary</span>
          <span>{orderNumber}</span>
        </div>
        <Separator className="bg-neutral-200 dark:bg-neutral-800" />
        <div className="space-y-3 max-h-40 overflow-y-auto pr-1">
          {items.map((item) => (
            <div
              key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
              className="flex justify-between text-xs"
            >
              <span className="text-neutral-800 dark:text-neutral-200 truncate max-w-[250px]">
                {item.product.name} ({item.selectedSize}/{item.selectedColor}) <span className="text-neutral-400">x{item.quantity}</span>
              </span>
              <span className="font-semibold text-neutral-950 dark:text-white">
                ${(item.product.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
        <Separator className="bg-neutral-250 dark:bg-neutral-800" />
        <div className="flex justify-between text-sm font-bold text-neutral-950 dark:text-white pt-1">
          <span>Amount Paid</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
      </div>

      <Link href="/" onClick={onReset}>
        <Button className="w-full rounded-2xl py-6 bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 font-semibold flex items-center justify-center gap-2">
          Continue Shopping
          <Sparkles className="h-4 w-4" />
        </Button>
      </Link>
    </div>
  );
}

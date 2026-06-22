"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  
  const { items, removeItem, updateQuantity, getTotalItems, getTotalPrice } = useCartStore();

  // Avoid hydration mismatch by waiting until client-side mount
  useEffect(() => {
    setMounted(true);
  }, []);

  const totalItems = mounted ? getTotalItems() : 0;
  const totalPrice = mounted ? getTotalPrice() : 0;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md transition-all duration-300">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-xl font-bold tracking-widest text-neutral-900 dark:text-white uppercase transition-colors duration-300 group-hover:text-neutral-600 dark:group-hover:text-neutral-300">
            nishlabel
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className="text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white transition-colors"
          >
            Catalog
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white transition-colors"
          >
            Premium Heavyweight
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white transition-colors"
          >
            Studio Fit
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="relative rounded-full border-neutral-200 dark:border-neutral-800 bg-transparent hover:bg-neutral-50 dark:hover:bg-neutral-900"
                >
                  <ShoppingBag className="h-5 w-5 text-neutral-700 dark:text-neutral-300" />
                  {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-black dark:bg-white text-[10px] font-bold text-white dark:text-black flex items-center justify-center animate-pulse">
                      {totalItems}
                    </span>
                  )}
                </Button>
              }
            />
            
            <SheetContent className="w-full sm:max-w-md flex flex-col justify-between bg-white dark:bg-neutral-950 border-l border-neutral-200 dark:border-neutral-800 p-6">
              <div className="flex-1 flex flex-col min-h-0">
                <SheetHeader className="pb-4 border-b border-neutral-100 dark:border-neutral-900">
                  <SheetTitle className="text-xl font-semibold flex items-center justify-between text-neutral-900 dark:text-white">
                    Shopping Cart
                  </SheetTitle>
                  <SheetDescription className="text-neutral-500 dark:text-neutral-400">
                    Manage your nishlabel items.
                  </SheetDescription>
                </SheetHeader>

                {/* Cart Items List */}
                <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
                  {!mounted || items.length === 0 ? (
                    <div className="h-48 flex flex-col items-center justify-center text-center">
                      <ShoppingBag className="h-10 w-10 text-neutral-300 dark:text-neutral-700 mb-2" />
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">Your cart is empty.</p>
                      <Button
                        variant="link"
                        onClick={() => setIsOpen(false)}
                        className="text-xs text-neutral-900 dark:text-white font-medium mt-1"
                      >
                        Start shopping
                      </Button>
                    </div>
                  ) : (
                    items.map((item) => (
                      <div
                        key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                        className="flex gap-4 p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-100 dark:border-neutral-900 transition-all hover:border-neutral-200 dark:hover:border-neutral-800"
                      >
                        {/* Product Image */}
                        <div className="h-20 w-16 bg-neutral-100 dark:bg-neutral-900 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center text-[10px] text-neutral-400 font-medium">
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

                        {/* Product Details */}
                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div>
                            <div className="flex justify-between items-start gap-1">
                              <h4 className="text-sm font-semibold text-neutral-950 dark:text-white truncate">
                                {item.product.name}
                              </h4>
                              <p className="text-sm font-bold text-neutral-950 dark:text-white">
                                ${item.product.price}
                              </p>
                            </div>
                            <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                              <span>Color: <span className="capitalize">{item.selectedColor}</span></span>
                              <span>•</span>
                              <span>Size: {item.selectedSize}</span>
                            </div>
                          </div>

                          <div className="flex justify-between items-center mt-2">
                            {/* Quantity Controls */}
                            <div className="flex items-center border border-neutral-200 dark:border-neutral-800 rounded-full bg-white dark:bg-neutral-950 overflow-hidden">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.selectedColor,
                                    item.selectedSize,
                                    item.quantity - 1
                                  )
                                }
                                className="p-1 px-2.5 hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-500 hover:text-neutral-900 transition-colors"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="text-xs font-semibold px-1 text-neutral-800 dark:text-neutral-200">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.selectedColor,
                                    item.selectedSize,
                                    item.quantity + 1
                                  )
                                }
                                className="p-1 px-2.5 hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-500 hover:text-neutral-900 transition-colors"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            {/* Remove button */}
                            <button
                              onClick={() =>
                                removeItem(
                                  item.product.id,
                                  item.selectedColor,
                                  item.selectedSize
                                )
                              }
                              className="text-neutral-400 hover:text-red-500 transition-colors p-1"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Cart Footer */}
              {mounted && items.length > 0 && (
                <div className="border-t border-neutral-100 dark:border-neutral-900 pt-4 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-sm text-neutral-600 dark:text-neutral-400">
                      <span>Subtotal</span>
                      <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-neutral-600 dark:text-neutral-400">
                      <span>Shipping</span>
                      <span className="text-green-600 dark:text-green-400 font-medium">Free</span>
                    </div>
                    <Separator className="bg-neutral-100 dark:bg-neutral-900" />
                    <div className="flex justify-between text-base font-bold text-neutral-950 dark:text-white">
                      <span>Total</span>
                      <span>${totalPrice.toFixed(2)}</span>
                    </div>
                  </div>

                  <Link href="/payment" onClick={() => setIsOpen(false)}>
                    <Button className="w-full rounded-full py-6 bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 font-semibold group flex items-center justify-center gap-2 transition-all">
                      Proceed to Checkout
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

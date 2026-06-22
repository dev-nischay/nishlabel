"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/navbar";
import { useCartStore } from "@/lib/cart-store";
import { PaymentSuccess } from "@/components/payment-success";
import { CheckoutForm } from "@/components/checkout-form";
import { OrderSummary } from "@/components/order-summary";

export default function CheckoutPage() {
  const [mounted, setMounted] = useState(false);
  const { items, getTotalPrice, clearCart } = useCartStore();

  // Checkout states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  
  // Payment states
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "processing" | "success">("idle");
  const [orderNumber, setOrderNumber] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    // Trigger processing (Placeholder for Razorpay integration)
    setPaymentStatus("processing");

    // Simulate Razorpay Gateway Opening & Success
    setTimeout(() => {
      setPaymentStatus("success");
      setOrderNumber(`NL-${Math.floor(100000 + Math.random() * 900000)}`);
      // Keep cart for summary, will clear on reset or unmount
    }, 2500);
  };

  const handleReset = () => {
    clearCart();
    setPaymentStatus("idle");
    setName("");
    setEmail("");
    setAddress("");
    setCity("");
    setZip("");
  };

  const totalPrice = mounted ? getTotalPrice() : 0;

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 dark:bg-neutral-950 transition-colors duration-300">
      <Navbar />

      <main className="container mx-auto px-4 py-8 md:py-16 max-w-6xl flex-1 flex flex-col items-center justify-center">
        
        {/* Breadcrumb link */}
        <div className="w-full mb-6 text-left">
          <Link
            href="/"
            onClick={paymentStatus === "success" ? handleReset : undefined}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Catalog
          </Link>
        </div>

        {paymentStatus === "success" ? (
          <PaymentSuccess 
            orderNumber={orderNumber} 
            items={items} 
            totalPrice={totalPrice} 
            onReset={handleReset} 
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full">
            <div className="lg:col-span-7 space-y-8">
              <CheckoutForm 
                name={name} setName={setName}
                email={email} setEmail={setEmail}
                address={address} setAddress={setAddress}
                city={city} setCity={setCity}
                zip={zip} setZip={setZip}
                handlePay={handlePay}
                paymentStatus={paymentStatus}
                totalPrice={totalPrice}
                isCartEmpty={items.length === 0}
              />
            </div>

            <div className="lg:col-span-5">
              <OrderSummary items={items} totalPrice={totalPrice} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

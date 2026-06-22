"use client";

import { CreditCard, Loader2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface CheckoutFormProps {
  name: string;
  setName: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  address: string;
  setAddress: (v: string) => void;
  city: string;
  setCity: (v: string) => void;
  zip: string;
  setZip: (v: string) => void;
  handlePay: (e: React.FormEvent) => void;
  paymentStatus: "idle" | "processing" | "success";
  totalPrice: number;
  isCartEmpty: boolean;
}

export function CheckoutForm({
  name, setName,
  email, setEmail,
  address, setAddress,
  city, setCity,
  zip, setZip,
  handlePay,
  paymentStatus,
  totalPrice,
  isCartEmpty
}: CheckoutFormProps) {
  return (
    <form onSubmit={handlePay} className="space-y-6">
      {/* Shipping Details */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 p-6 md:p-8 rounded-3xl space-y-4 shadow-sm">
        <h3 className="text-lg font-bold text-neutral-950 dark:text-white mb-2">
          Shipping Details
        </h3>
        
        <div className="space-y-2">
          <Label htmlFor="name" className="text-xs font-bold uppercase text-neutral-500">Full Name</Label>
          <Input
            id="name"
            required
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xl border-neutral-200 dark:border-neutral-800 bg-transparent py-5 focus-visible:ring-1 focus-visible:ring-black dark:focus-visible:ring-white"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-xs font-bold uppercase text-neutral-500">Email Address</Label>
          <Input
            id="email"
            required
            type="email"
            placeholder="john@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl border-neutral-200 dark:border-neutral-800 bg-transparent py-5 focus-visible:ring-1 focus-visible:ring-black dark:focus-visible:ring-white"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="address" className="text-xs font-bold uppercase text-neutral-500">Street Address</Label>
          <Input
            id="address"
            required
            placeholder="123 Luxury Way"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="rounded-xl border-neutral-200 dark:border-neutral-800 bg-transparent py-5 focus-visible:ring-1 focus-visible:ring-black dark:focus-visible:ring-white"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="city" className="text-xs font-bold uppercase text-neutral-500">City</Label>
            <Input
              id="city"
              required
              placeholder="Los Angeles"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="rounded-xl border-neutral-200 dark:border-neutral-800 bg-transparent py-5 focus-visible:ring-1 focus-visible:ring-black dark:focus-visible:ring-white"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="zip" className="text-xs font-bold uppercase text-neutral-500">Postal Code</Label>
            <Input
              id="zip"
              required
              placeholder="90001"
              value={zip}
              onChange={(e) => setZip(e.target.value)}
              className="rounded-xl border-neutral-200 dark:border-neutral-800 bg-transparent py-5 focus-visible:ring-1 focus-visible:ring-black dark:focus-visible:ring-white"
            />
          </div>
        </div>
      </div>

      {/* Razorpay Integration Placeholder */}
      <div className="bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 p-6 md:p-8 rounded-3xl flex flex-col items-center justify-center gap-4 text-center">
        <CreditCard className="h-8 w-8 text-neutral-400" />
        <div className="space-y-1">
          <h4 className="text-sm font-bold text-neutral-900 dark:text-white">Secure Checkout via Razorpay</h4>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">You will be redirected to Razorpay to complete your purchase securely.</p>
        </div>
      </div>

      {/* Submit button */}
      <Button
        type="submit"
        disabled={paymentStatus === "processing" || isCartEmpty}
        className="w-full rounded-2xl py-7 bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 font-semibold text-base group flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20"
      >
        {paymentStatus === "processing" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Opening Razorpay...
          </>
        ) : (
          <>
            Proceed to Pay ${totalPrice.toFixed(2)}
            <ShieldCheck className="h-5 w-5" />
          </>
        )}
      </Button>
    </form>
  );
}

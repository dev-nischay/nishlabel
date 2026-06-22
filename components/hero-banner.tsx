import { Badge } from "@/components/ui/badge";

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden py-20 px-4 md:py-28 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-900">
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60"></div>
      <div className="container mx-auto max-w-5xl text-center relative z-10 space-y-6">
        <Badge className="px-3.5 py-1 bg-neutral-100 hover:bg-neutral-100 dark:bg-neutral-900 dark:hover:bg-neutral-900 text-neutral-800 dark:text-neutral-200 border-neutral-200 dark:border-neutral-800 rounded-full text-xs font-semibold uppercase tracking-wider">
          Premium Studio Drop
        </Badge>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-neutral-950 dark:text-white max-w-3xl mx-auto leading-[1.1]">
          Minimalist Heavyweight Cotton T-Shirts
        </h1>
        <p className="text-base md:text-lg text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto font-light leading-relaxed">
          Constructed for form, utility, and comfort. A curated capsule collection designed to resist warp, sag, and wear.
        </p>
      </div>
    </section>
  );
}

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-background px-6 py-16 md:px-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 md:flex-row md:justify-between">
        
        {/* Col 1 */}
        <div className="flex flex-col md:w-1/4">
          <div className="mb-6 flex flex-col font-bebas text-3xl tracking-wider">
            <span className="font-bebas text-brand-text-primary">MANIFEST</span>
            <div className="my-1 h-px w-16 bg-brand-red"></div>
            <span className="text-brand-red">PETS</span>
          </div>
          <p className="font-inter text-sm text-brand-text-secondary">
            &quot;It starts in their bed.&quot;
          </p>
          <p className="mt-4 font-inter text-xs text-brand-text-muted">
            Global delivery via express couriers.
          </p>
        </div>

        {/* Col 2 - Spacer */}
        <div className="hidden md:block md:w-1/4" />

        {/* Col 3 */}
        <div className="flex flex-col gap-4 md:w-1/4">
          <h4 className="font-bebas text-xl tracking-widest text-white">SHOP</h4>
          <Link href="#gear" className="font-inter text-sm text-brand-text-secondary transition-colors hover:text-white">The Gear</Link>
          <Link href="#proof" className="font-inter text-sm text-brand-text-secondary transition-colors hover:text-white">The Proof</Link>
          <Link href="#faqs" className="font-inter text-sm text-brand-text-secondary transition-colors hover:text-white">FAQs</Link>
          <Link href="#catalog" className="font-inter text-sm text-brand-red transition-colors hover:text-white">Full Catalog</Link>
        </div>

        {/* Col 4 */}
        <div className="flex flex-col gap-4 md:w-1/4">
          <h4 className="font-bebas text-xl tracking-widest text-white">LEGAL</h4>
          <Link href="/policies#returns" className="font-inter text-sm text-brand-text-secondary transition-colors hover:text-white">Returns & Refunds</Link>
          <Link href="/policies#shipping" className="font-inter text-sm text-brand-text-secondary transition-colors hover:text-white">Shipping Policy</Link>
          <Link href="/policies#privacy" className="font-inter text-sm text-brand-text-secondary transition-colors hover:text-white">Privacy Policy</Link>
          <Link href="/policies#terms" className="font-inter text-sm text-brand-text-secondary transition-colors hover:text-white">Terms of Service</Link>
          <Link href="/policies#contact" className="font-inter text-sm text-brand-text-secondary transition-colors hover:text-white">Contact</Link>
        </div>

      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between border-t border-white/5 pt-8 md:flex-row">
        <p className="font-inter text-xs text-brand-text-muted">
          &copy; {new Date().getFullYear()} Manifest Pets. All rights reserved.
        </p>
        <p className="mt-4 font-inter text-xs uppercase tracking-widest text-brand-text-muted md:mt-0">
          Ships Worldwide
        </p>
      </div>
    </footer>
  );
}

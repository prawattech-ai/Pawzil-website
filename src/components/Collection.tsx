// @ts-nocheck
"use client";

import { motion } from "framer-motion";

const products = [
  {
    id: "bed",
    handle: "golden-retriever-luxury-bed",
    name: "LUXURY SLEEP SYSTEM",
    spec: "Orthopedic Memory Foam · Washable Cover",
    quote: '"My Golden hasn\'t slept anywhere else since." - Sarah T.',
    price: "$49.99"
  },
  {
    id: "toy",
    handle: "catnip-infused-mouse-toy",
    name: "THE HUNTER'S PREY",
    spec: "Organic Catnip · Indestructible Stitching",
    quote: '"Finally a toy that lasts more than a day." - Mike R.',
    price: "$49.99"
  },
  {
    id: "collar",
    handle: "premium-leather-collar",
    name: "HERITAGE COLLAR",
    spec: "Full-Grain Leather · Brass Hardware",
    quote: '"Looks better every single year." - Elena W.',
    price: "$49.99"
  }
];

export default function Collection() {
  return (
    <section id="catalog" className="bg-brand-background px-6 py-24 md:px-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex items-end justify-between">
          <h2 className="font-bebas text-5xl text-brand-text-primary md:text-7xl">THE GEAR <span className="text-brand-red">.</span></h2>
          <span className="hidden pb-2 font-inter text-sm tracking-widest text-brand-text-muted md:block">NO COMPROMISE</span>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {products.map((product) => (
            <motion.div 
              key={product.handle}
              whileHover={{ y: -8 }}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-brand-surface transition-all hover:border-brand-red/50 hover:shadow-[0_0_30px_rgba(232,0,13,0.15)]"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-brand-red to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              
              <div className="relative h-[260px] w-full overflow-hidden bg-brand-background">
                <div className="absolute inset-0 flex items-center justify-center font-bebas text-xl text-brand-text-muted/30">
                  PRODUCT VISUAL
                </div>
              </div>

              <div className="flex flex-1 flex-col p-8">
                <h3 className="font-bebas text-3xl text-white">{product.name}</h3>
                <p className="mt-1 font-inter text-sm text-brand-text-secondary">{product.spec}</p>
                
                <div className="my-6 border-l-2 border-brand-red/30 pl-4 font-inter text-sm italic text-brand-text-muted">
                  {product.quote}
                </div>
                
                <div className="mt-auto flex items-center justify-between">
                  <span className="font-bebas text-2xl text-brand-gold">{product.price}</span>
                  
                  <div className="relative z-20">
                    {/* @ts-expect-error Shopify custom element */}
                    <shopify-context type="product" handle={product.handle} store="pawzil-5.myshopify.com" access-token="4a615e356c795a29e4d5ede43e5fd702">
                      <template dangerouslySetInnerHTML={{
                        __html: `<button class="rounded bg-brand-red px-6 py-2 font-bebas text-xl tracking-wider text-white transition-opacity hover:opacity-90" onclick="document.getElementById('cart').addLine(event).showModal();">ADD TO CART</button>`
                      }} />
                    </shopify-context>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

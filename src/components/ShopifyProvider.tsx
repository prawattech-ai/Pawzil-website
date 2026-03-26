// @ts-nocheck
"use client";

import { useEffect, useState } from "react";

export default function ShopifyProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <>
      {/* Global cart instance required for Shopify Storefront Web Components */}
      {/* @ts-expect-error Shopify custom element */}
      <shopify-cart id="cart" store="pawzil-5.myshopify.com" access-token="4a615e356c795a29e4d5ede43e5fd702"></shopify-cart>
      {children}
    </>
  );
}

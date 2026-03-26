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
    <shopify-store store-domain="https://pawzil-5.myshopify.com" public-access-token="4a615e356c795a29e4d5ede43e5fd702" country="US" language="en">
      {/* Global cart instance required for Shopify Storefront Web Components */}
      <shopify-cart id="cart" access-token="4a615e356c795a29e4d5ede43e5fd702"></shopify-cart>
      {children}
    </shopify-store>
  );
}

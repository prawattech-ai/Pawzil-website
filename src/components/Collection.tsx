// @ts-nocheck
"use client";

import { motion } from "framer-motion";

export default function Collection() {
  return (
    <section id="catalog" className="bg-brand-background px-6 py-24 md:px-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex items-end justify-between">
          <h2 className="font-bebas text-5xl text-brand-text-primary md:text-7xl">THE GEAR <span className="text-brand-red">.</span></h2>
          <span className="hidden pb-2 font-inter text-sm tracking-widest text-brand-text-muted md:block">NO COMPROMISE</span>
        </div>

        <div className="w-full">
          <style dangerouslySetInnerHTML={{ __html: `
            shopify-list-context {
              display: grid;
              grid-template-columns: repeat(1, minmax(0, 1fr));
              gap: 2rem;
            }
            @media (min-width: 768px) {
              shopify-list-context {
                grid-template-columns: repeat(2, minmax(0, 1fr));
              }
            }
            @media (min-width: 1024px) {
              shopify-list-context {
                grid-template-columns: repeat(3, minmax(0, 1fr));
              }
            }
            .product-card-template {
              display: flex;
              flex-direction: column;
              border-radius: 0.75rem;
              border: 1px solid rgba(255, 255, 255, 0.1);
              background-color: var(--color-brand-surface);
              overflow: hidden;
              transition: all 0.3s ease;
              height: 100%;
            }
            .product-card-template:hover {
              border-color: rgba(232, 0, 13, 0.5);
              box-shadow: 0 0 30px rgba(232, 0, 13, 0.15);
              transform: translateY(-8px);
            }
            .product-media-wrapper {
              position: relative;
              height: 260px;
              width: 100%;
              background-color: rgba(255,255,255,0.02);
              display: flex;
              align-items: center;
              justify-content: center;
              overflow: hidden;
              padding: 1rem;
            }
            .product-media-wrapper shopify-media {
              width: 100%;
              height: 100%;
            }
            /* Target internal unpic-img to ensure contain fit as requested */
            .product-media-wrapper shopify-media::part(image),
            .product-media-wrapper shopify-media img {
              object-fit: contain !important;
            }
            .product-info {
              display: flex;
              flex: 1;
              flex-direction: column;
              padding: 2rem;
            }
            .product-info-title {
              font-family: var(--font-bebas);
              font-size: 1.875rem;
              line-height: 2.25rem;
              color: white;
              margin: 0;
            }
            .product-info-footer {
              margin-top: auto;
              padding-top: 1.5rem;
              display: flex;
              align-items: center;
              justify-content: space-between;
            }
            .product-price {
              font-family: var(--font-bebas);
              font-size: 1.5rem;
              line-height: 2rem;
              color: var(--color-brand-gold);
            }
            .add-cart-btn {
              border-radius: 0.5rem;
              background-color: var(--color-brand-red);
              padding: 0.75rem 1.5rem;
              font-family: var(--font-bebas);
              font-size: 1.25rem;
              line-height: 1.75rem;
              letter-spacing: 0.05em;
              color: white;
              cursor: pointer;
              transition: background-color 0.2s ease, transform 0.1s ease;
              border: none;
            }
            .add-cart-btn:hover {
              background-color: #ff1a26;
            }
            .add-cart-btn:active {
              transform: scale(0.95);
            }
            .add-cart-btn:disabled {
              opacity: 0.3;
              cursor: not-allowed;
            }
          `}} />
          
          <shopify-list-context type="product" query="products" first="12">
            <template dangerouslySetInnerHTML={{
              __html: `
              <div class="product-card-template">
                <div class="product-media-wrapper">
                  <shopify-media 
                    width="400" 
                    height="260" 
                    query="product.selectedOrFirstAvailableVariant.image">
                  </shopify-media>
                </div>

                <div class="product-info">
                  <h3 class="product-info-title">
                    <shopify-data query="product.title"></shopify-data>
                  </h3>
                  
                  <div class="product-info-footer">
                    <span class="product-price">
                      <shopify-money query="product.selectedOrFirstAvailableVariant.price"></shopify-money>
                    </span>
                    
                    <button 
                      class="add-cart-btn" 
                      onclick="document.getElementById('cart').addLine(event).showModal();"
                      shopify-attr--disabled="!product.selectedOrFirstAvailableVariant.availableForSale"
                    >
                      ADD TO CART
                    </button>
                  </div>
                </div>
              </div>`
            }} />
          </shopify-list-context>
        </div>
      </div>
    </section>
  );
}

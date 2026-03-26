import React from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'shopify-cart': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & { 'access-token'?: string; store?: string }, HTMLElement>;
      'shopify-context': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & { store?: string; 'access-token'?: string; handle?: string; type?: string }, HTMLElement>;
    }
  }
  
  interface Window {
    fbq: any;
    _fbq: any;
  }
}

export {};

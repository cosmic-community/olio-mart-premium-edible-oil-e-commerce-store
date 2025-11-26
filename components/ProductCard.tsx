'use client';

import Link from 'next/link';
import { Product } from '@/types';
import { ShoppingCart } from 'lucide-react';
import { addToCart } from '@/lib/cart';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsAdding(true);
    addToCart(product, 1);
    
    // Dispatch storage event to update cart count
    window.dispatchEvent(new Event('storage'));
    
    setTimeout(() => {
      setIsAdding(false);
    }, 1000);
  };

  return (
    <Link href={`/products/${product.slug}`} className="group">
      <div className="card hover:shadow-xl transition-shadow duration-300">
        {product.metadata?.featured_image && (
          <div className="relative h-64 overflow-hidden">
            <img
              src={`${product.metadata.featured_image.imgix_url}?w=600&h=400&fit=crop&auto=format,compress`}
              alt={product.metadata?.product_name || product.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {product.metadata?.compare_at_price && product.metadata.compare_at_price > product.metadata.price && (
              <div className="absolute top-4 right-4 bg-secondary-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                Sale
              </div>
            )}
          </div>
        )}
        
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-600 transition-colors">
            {product.metadata?.product_name || product.title}
          </h3>
          
          {product.metadata?.short_description && (
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
              {product.metadata.short_description}
            </p>
          )}

          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-primary-600">
                  ${product.metadata?.price?.toFixed(2)}
                </span>
                {product.metadata?.compare_at_price && product.metadata.compare_at_price > product.metadata.price && (
                  <span className="text-gray-400 line-through text-sm">
                    ${product.metadata.compare_at_price.toFixed(2)}
                  </span>
                )}
              </div>
              {product.metadata?.volume && (
                <p className="text-gray-500 text-sm">{product.metadata.volume}</p>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className="bg-primary-600 hover:bg-primary-700 text-white p-3 rounded-full transition-colors disabled:opacity-50"
              aria-label="Add to cart"
            >
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div>

          {product.metadata?.certifications && product.metadata.certifications.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.metadata.certifications.slice(0, 3).map((cert, index) => (
                <span
                  key={index}
                  className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded"
                >
                  {cert}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
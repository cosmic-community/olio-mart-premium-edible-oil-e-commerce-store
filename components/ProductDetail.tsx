'use client';

import { useState } from 'react';
import { Product } from '@/types';
import { ShoppingCart, Check } from 'lucide-react';
import { addToCart } from '@/lib/cart';

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const images = product.metadata?.product_images || [];
  if (product.metadata?.featured_image) {
    images.unshift(product.metadata.featured_image);
  }

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(product, quantity);
    
    // Dispatch storage event to update cart count
    window.dispatchEvent(new Event('storage'));
    
    setShowSuccess(true);
    setTimeout(() => {
      setIsAdding(false);
      setShowSuccess(false);
    }, 2000);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-12">
      <div>
        {images && images.length > 0 && (
          <>
            <div className="mb-4 rounded-lg overflow-hidden bg-gray-100">
              <img
                src={`${images[selectedImage]?.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
                alt={product.metadata?.product_name || product.title}
                className="w-full h-auto"
              />
            </div>
            
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? 'border-primary-600' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={`${image.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
                      alt={`${product.metadata?.product_name || product.title} ${index + 1}`}
                      className="w-full h-auto"
                    />
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {product.metadata?.product_name || product.title}
        </h1>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-3xl font-bold text-primary-600">
              ${product.metadata?.price?.toFixed(2)}
            </span>
            {product.metadata?.compare_at_price && product.metadata.compare_at_price > product.metadata.price && (
              <span className="text-xl text-gray-400 line-through">
                ${product.metadata.compare_at_price.toFixed(2)}
              </span>
            )}
          </div>
          {product.metadata?.volume && (
            <span className="text-gray-600">({product.metadata.volume})</span>
          )}
        </div>

        {product.metadata?.short_description && (
          <p className="text-lg text-gray-700 mb-6">
            {product.metadata.short_description}
          </p>
        )}

        {product.metadata?.certifications && product.metadata.certifications.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {product.metadata.certifications.map((cert, index) => (
              <span
                key={index}
                className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                {cert}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-4 mb-8">
          <div className="flex items-center border border-gray-300 rounded-lg">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-4 py-3 hover:bg-gray-100 transition-colors"
            >
              -
            </button>
            <span className="px-6 py-3 border-x border-gray-300">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="px-4 py-3 hover:bg-gray-100 transition-colors"
            >
              +
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={isAdding || !product.metadata?.in_stock}
            className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {showSuccess ? (
              <>
                <Check className="w-5 h-5" />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </>
            )}
          </button>
        </div>

        {product.metadata?.full_description && (
          <div className="prose prose-lg max-w-none mb-8">
            <div dangerouslySetInnerHTML={{ __html: product.metadata.full_description }} />
          </div>
        )}

        {product.metadata?.nutritional_info && Object.keys(product.metadata.nutritional_info).length > 0 && (
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="text-xl font-semibold mb-4">Nutritional Information</h3>
            <dl className="space-y-2">
              {Object.entries(product.metadata.nutritional_info).map(([key, value]) => (
                <div key={key} className="flex justify-between">
                  <dt className="text-gray-600 capitalize">{key.replace(/_/g, ' ')}</dt>
                  <dd className="font-medium">{String(value)}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {product.metadata?.health_benefits && (
          <div className="bg-primary-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-3 text-primary-900">Health Benefits</h3>
            <p className="text-gray-700">{product.metadata.health_benefits}</p>
          </div>
        )}
      </div>
    </div>
  );
}
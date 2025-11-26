// app/products/[slug]/page.tsx
import { getProduct, getProductReviews } from '@/lib/cosmic';
import { notFound } from 'next/navigation';
import ProductDetail from '@/components/ProductDetail';
import ReviewList from '@/components/ReviewList';
import { Product, Review } from '@/types';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: `${product.metadata?.product_name || product.title} - Olio Mart`,
    description: product.metadata?.short_description || '',
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    notFound();
  }

  const reviews = await getProductReviews(product.id);

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ProductDetail product={product as Product} />
        
        <div className="mt-16">
          <ReviewList 
            reviews={reviews as Review[]} 
            productId={product.id}
          />
        </div>
      </div>
    </div>
  );
}
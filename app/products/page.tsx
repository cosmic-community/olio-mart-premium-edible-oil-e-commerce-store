import { getProducts } from '@/lib/cosmic';
import ProductGrid from '@/components/ProductGrid';
import { Product } from '@/types';

export const revalidate = 60;

export const metadata = {
  title: 'All Products - Olio Mart',
  description: 'Browse our complete collection of premium edible oils',
};

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            All Products
          </h1>
          <p className="text-lg text-gray-600">
            Browse our complete collection of premium edible oils
          </p>
        </div>

        {products && products.length > 0 ? (
          <ProductGrid products={products as Product[]} />
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">No products available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}
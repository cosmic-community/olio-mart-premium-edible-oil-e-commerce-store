// app/collections/[slug]/page.tsx
import { getCollection, getProductsByCollection } from '@/lib/cosmic';
import { notFound } from 'next/navigation';
import ProductGrid from '@/components/ProductGrid';
import { Collection, Product } from '@/types';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = await getCollection(slug);

  if (!collection) {
    return {
      title: 'Collection Not Found',
    };
  }

  return {
    title: `${collection.metadata?.collection_name || collection.title} - Olio Mart`,
    description: collection.metadata?.description || '',
  };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = await getCollection(slug);

  if (!collection) {
    notFound();
  }

  const products = await getProductsByCollection(collection.id);

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          {collection.metadata?.collection_image && (
            <div className="mb-8 rounded-lg overflow-hidden h-64">
              <img
                src={`${collection.metadata.collection_image.imgix_url}?w=1200&h=400&fit=crop&auto=format,compress`}
                alt={collection.metadata?.collection_name || collection.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {collection.metadata?.collection_name || collection.title}
          </h1>
          <p className="text-lg text-gray-600">
            {collection.metadata?.description || ''}
          </p>
        </div>

        {products && products.length > 0 ? (
          <ProductGrid products={products as Product[]} />
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">No products in this collection yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
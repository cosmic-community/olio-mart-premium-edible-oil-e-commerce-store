import { getCollections } from '@/lib/cosmic';
import CollectionGrid from '@/components/CollectionGrid';
import { Collection } from '@/types';

export const revalidate = 60;

export const metadata = {
  title: 'Collections - Olio Mart',
  description: 'Browse our curated collections of premium edible oils',
};

export default async function CollectionsPage() {
  const collections = await getCollections();

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Our Collections
          </h1>
          <p className="text-lg text-gray-600">
            Explore our curated collections of premium oils
          </p>
        </div>

        {collections && collections.length > 0 ? (
          <CollectionGrid collections={collections as Collection[]} />
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">No collections available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}
import Link from 'next/link';
import { Collection } from '@/types';

interface CollectionGridProps {
  collections: Collection[];
}

export default function CollectionGrid({ collections }: CollectionGridProps) {
  if (!collections || collections.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-600 text-lg">No collections available.</p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-8">
      {collections.map((collection) => (
        <Link
          key={collection.id}
          href={`/collections/${collection.slug}`}
          className="group card hover:shadow-xl transition-shadow duration-300"
        >
          {collection.metadata?.collection_image && (
            <div className="relative h-64 overflow-hidden">
              <img
                src={`${collection.metadata.collection_image.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
                alt={collection.metadata?.collection_name || collection.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">
                  {collection.metadata?.collection_name || collection.title}
                </h3>
                {collection.metadata?.description && (
                  <p className="text-sm text-white/90 line-clamp-2">
                    {collection.metadata.description}
                  </p>
                )}
              </div>
            </div>
          )}
        </Link>
      ))}
    </div>
  );
}
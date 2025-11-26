import { Review } from '@/types';
import { Star } from 'lucide-react';

interface ReviewListProps {
  reviews: Review[];
  productId: string;
}

export default function ReviewList({ reviews, productId }: ReviewListProps) {
  const averageRating = reviews.length > 0
    ? reviews.reduce((acc, review) => acc + parseInt(review.metadata?.rating?.key || '0'), 0) / reviews.length
    : 0;

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Customer Reviews</h2>
        
        {reviews.length > 0 && (
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="text-4xl font-bold">{averageRating.toFixed(1)}</span>
              <div>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.round(averageRating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-600">Based on {reviews.length} reviews</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {reviews.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600 mb-4">No reviews yet. Be the first to review this product!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-semibold text-lg">{review.metadata?.review_title}</h4>
                    {review.metadata?.verified_purchase && (
                      <span className="bg-primary-50 text-primary-700 text-xs px-2 py-1 rounded">
                        Verified Purchase
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < parseInt(review.metadata?.rating?.key || '0')
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      by {review.metadata?.customer_name}
                    </span>
                  </div>
                </div>
                <span className="text-sm text-gray-500">
                  {new Date(review.metadata?.review_date || '').toLocaleDateString()}
                </span>
              </div>
              <p className="text-gray-700">{review.metadata?.review_comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
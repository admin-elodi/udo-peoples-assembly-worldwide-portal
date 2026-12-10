import type { Review } from '@/types';
import { ReviewCard } from '@/components/reviews/ReviewCard';

interface ReviewGridProps {
  reviews: Review[];
}

export function ReviewGrid({ reviews }: ReviewGridProps) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {reviews.map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </div>
  );
}
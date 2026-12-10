import { Link } from 'react-router-dom';
import type { Review } from '@/types';

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <Link
      to={`/reviews/${review.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-shadow duration-300 hover:shadow-lg"
    >
      <div className="aspect-[4/3] overflow-hidden bg-stone-100">
        <img
          src={review.image}
          alt={review.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex flex-wrap gap-2">
          {review.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-stone-100 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-stone-600"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="font-serif text-xl leading-snug text-stone-900 group-hover:text-stone-700">
          {review.title}
        </h3>
        <p className="mt-1 text-sm text-stone-500">
          {review.artist} · {review.year}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600">
          {review.excerpt}
        </p>
        <span className="mt-4 text-sm font-medium text-stone-900 underline-offset-4 group-hover:underline">
          Read the review →
        </span>
      </div>
    </Link>
  );
}
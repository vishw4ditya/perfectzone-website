import { Quote, Star } from 'lucide-react';
import { SafeImage } from './WaterAnimation';

const AVATAR_FALLBACK =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
      <rect width="100" height="100" rx="50" fill="#E8F8FD"/>
      <circle cx="50" cy="38" r="16" fill="#08A9E0"/>
      <path d="M22 84C22 68 35 58 50 58C65 58 78 68 78 84" fill="#08A9E0"/>
    </svg>`
  );

export default function TestimonialCard({ testimonial }) {
  const rating = Math.min(5, Math.max(1, Number(testimonial.rating) || 5));

  return (
    <div className="bg-primary rounded-3xl p-6 sm:p-8 text-white shadow-glow relative overflow-hidden">
      <Quote className="w-12 h-12 text-white/15 absolute right-6 bottom-5" />

      <div className="flex items-center gap-4 mb-5">
        <SafeImage
          src={testimonial.imageUrl}
          alt={testimonial.name}
          fallback={AVATAR_FALLBACK}
          className="w-14 h-14 rounded-full object-cover border-2 border-white/60 shrink-0"
        />
        <div>
          <h4 className="font-bold text-base">{testimonial.name}</h4>
          <p className="text-xs text-sky-100">
            {testimonial.location || 'Verified Customer'}
          </p>
          <div className="flex items-center gap-0.5 mt-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < rating
                    ? 'text-amber-300 fill-amber-300'
                    : 'text-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <p className="text-sm sm:text-base leading-relaxed text-white/95 relative z-10">
        &ldquo;{testimonial.review}&rdquo;
      </p>
    </div>
  );
}

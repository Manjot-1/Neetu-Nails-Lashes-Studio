import { Star, Quote, MapPin } from "lucide-react";
import { Review } from "../types";

export default function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="bg-white rounded-[32px] p-8 border border-[#F1EFE9] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.03)] hover:border-[#D4AF37]/50 hover:shadow-md transition-all duration-300 relative flex flex-col justify-between">
      {/* Absolute decorative quotation mark */}
      <div className="absolute right-6 top-6 text-[#D4AF37]/20 select-none pointer-events-none">
        <Quote className="w-10 h-10 fill-current opacity-60" />
      </div>

      <div className="space-y-4">
        {/* Rating star sequence */}
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="w-4 h-4 text-[#D4AF37] fill-current" />
          ))}
          <span className="text-xs font-bold text-[#1A1A1A] ml-1.5">{review.rating.toFixed(1)}</span>
        </div>

        {/* Feedback description text */}
        <p className="text-[#78716C] text-sm leading-relaxed italic pr-2 font-serif font-light">
          "{review.comment}"
        </p>
      </div>

      {/* User profile citation header */}
      <div className="flex items-center gap-3.5 mt-6 pt-4 border-t border-[#F1EFE9]">
        <img
          src={review.imageUrl}
          alt={review.name}
          className="w-11 h-11 rounded-full object-cover border-2 border-[#D4AF37]/30"
          referrerPolicy="no-referrer"
        />
        <div>
          <h5 className="font-sans font-bold text-[#1A1A1A] text-sm leading-tight">
            {review.name}
          </h5>
          <div className="flex items-center gap-1 text-[#A8A29E] text-[10px] uppercase font-bold tracking-wider mt-0.5">
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
            {review.location}
          </div>
        </div>
      </div>
    </div>
  );
}

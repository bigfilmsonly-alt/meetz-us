import { Avatar } from "@/components/ui/Avatar";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { formatPrice, getMinPrice, type Creator } from "@/lib/data";

type CreatorCardProps = {
  creator: Creator;
  className?: string;
};

export function CreatorCard({ creator, className = "" }: CreatorCardProps) {
  return (
    <a
      href={`/c/${creator.handle}`}
      className={`group block min-w-[220px] max-w-[260px] card-luxe p-5 ${className}`}
    >
      {/* Avatar with glow on hover */}
      <div className="flex justify-center mb-4">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-gold/0 blur-xl transition-all duration-500 group-hover:bg-gold/10 group-hover:scale-110" />
          <Avatar
            initials={creator.initials}
            gradient={creator.gradient}
            size="lg"
            className="relative z-10 transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>

      {/* Name + verified */}
      <div className="flex items-center justify-center gap-1.5 mb-1">
        <h3 className="font-display text-lg font-semibold text-cream truncate transition-colors duration-300 group-hover:text-gold-bright">
          {creator.name}
        </h3>
        {creator.verified && <VerifiedBadge size="sm" />}
      </div>

      {/* Headline */}
      <p className="text-xs text-dim text-center leading-relaxed line-clamp-2 mb-3">
        {creator.headline}
      </p>

      {/* Category + city */}
      <div className="flex items-center justify-center gap-2 mb-4">
        <span className="inline-flex items-center rounded-full bg-gold/8 border border-gold/15 px-2.5 py-0.5 text-[10px] font-medium text-gold/90 tracking-wide">
          {creator.category}
        </span>
        <span className="text-[10px] text-dim-2">{creator.city}</span>
      </div>

      {/* Rating + price — luxe divider */}
      <div className="flex items-center justify-between pt-3 border-t border-gold/8">
        <div className="flex items-center gap-1">
          <svg className="w-3.5 h-3.5 text-gold" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-xs font-medium text-cream">{creator.rating}</span>
          <span className="text-[10px] text-dim-2">({creator.reviewCount})</span>
        </div>
        <span className="text-xs font-semibold text-gradient-gold">
          from {formatPrice(getMinPrice(creator))}
        </span>
      </div>
    </a>
  );
}

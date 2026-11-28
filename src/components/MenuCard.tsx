import { Heart } from 'lucide-react';
import { MenuItem } from '../data/menu';
import { ResilientImage } from './ResilientImage';

interface MenuCardProps {
  item: MenuItem;
  isFavorite: boolean;
  onToggleFavorite: (item: MenuItem) => void;
}

export function MenuCard({
  item,
  isFavorite,
  onToggleFavorite,
}: MenuCardProps) {
  return (
    <article className="group flex h-full min-w-0 flex-col rounded-xl bg-[#2E241E] border border-[#45362E] overflow-hidden transition-[transform,box-shadow,border-color] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:-translate-y-1.5 card-violet-hover">
      <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-[#261D18]">
        <ResilientImage
          src={item.image}
          alt={item.name}
          fallbackTitle={item.name}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-105"
        />

        {item.isBestseller ? (
          <span className="pointer-events-none absolute top-2 left-2 sm:top-3 sm:left-3 inline-flex items-center rounded-md px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold tracking-wide text-white shadow-lg violet-terracotta-gradient">
            Хіт продажів
          </span>
        ) : item.isNew ? (
          <span
            className="pointer-events-none absolute top-2 left-2 sm:top-3 sm:left-3 inline-flex items-center rounded-md px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold tracking-wide text-[#C4B5FD] backdrop-blur-md shadow-md"
            style={{
              background:
                'linear-gradient(135deg, rgba(34, 26, 22, 0.72), rgba(34, 26, 22, 0.72)), rgba(139, 92, 246, 0.14)',
              border: '1px solid rgba(167, 139, 250, 0.35)',
            }}
          >
            Новинка
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 min-w-0 flex-col p-2.5 sm:p-5">
        <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-[#C2B6AA] truncate min-w-0">
          <span className="truncate">{item.weight}</span>
          {item.note && (
            <>
              <span aria-hidden="true" className="shrink-0">
                ·
              </span>
              <span className="font-semibold text-[#8FA982] truncate">
                {item.note}
              </span>
            </>
          )}
        </div>

        <h3 className="mt-1 sm:mt-1.5 font-serif text-[14px] sm:text-lg font-semibold text-[#F5EFE6] leading-snug tracking-[0.01em] line-clamp-2 sm:line-clamp-none">
          {item.name}
        </h3>

        <p className="mt-1 sm:mt-2 text-[11px] sm:text-sm text-[#C2B6AA] leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-3">
          {item.description}
        </p>

        <div className="mt-auto pt-2.5 sm:pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3">
          <div className="flex items-baseline gap-1.5 sm:gap-2">
            <span className="text-base sm:text-lg font-semibold tabular-nums text-[#F5EFE6]">
              {item.price} ₴
            </span>
            {item.originalPrice && (
              <span className="text-[11px] sm:text-xs line-through tabular-nums text-[#C2B6AA]/65">
                {item.originalPrice} ₴
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleFavorite(item)}
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `Видалити ${item.name} з обраного`
                : `Додати ${item.name} в обране`
            }
            className={`w-full sm:w-auto inline-flex min-h-[44px] items-center justify-center gap-1.5 sm:gap-2 rounded-lg px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold active:scale-95 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0633E] ${
              isFavorite
                ? 'border border-[#E0633E]/55 bg-[#E0633E]/16 text-[#F5EFE6] hover:bg-[#E0633E]/24'
                : 'border border-[#45362E] bg-[#382B24] text-[#F5EFE6] hover:border-[#E0633E]/60 hover:bg-[#43342B]'
            }`}
          >
            <Heart
              key={isFavorite ? 'fav-on' : 'fav-off'}
              className={`w-4 h-4 shrink-0 transition-colors duration-200 ${
                isFavorite
                  ? 'fill-[#E0633E] text-[#E0633E] animate-heart-pop'
                  : 'text-[#E0633E]'
              }`}
              aria-hidden="true"
            />
            <span>{isFavorite ? 'В обраному' : 'В обране'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

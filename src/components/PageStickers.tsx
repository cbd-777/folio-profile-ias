export interface StickerPlacement {
  id: string;
  src: string;
  alt: string;
  className: string;
}

interface CardStickersProps {
  items: StickerPlacement[];
  className?: string;
}

/**
 * Decorative scrapbook stickers anchored to card edges and corners.
 * Pointer-events are disabled so links, buttons, and text selection remain unobstructed.
 */
export function CardStickers({items, className = ''}: CardStickersProps) {
  return (
    <div className={`cyra-sticker-layer ${className}`} aria-hidden="true">
      {items.map((sticker) => (
        <img
          key={sticker.id}
          src={sticker.src}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
          referrerPolicy="no-referrer"
          className={`cyra-sticker ${sticker.className}`}
        />
      ))}
    </div>
  );
}

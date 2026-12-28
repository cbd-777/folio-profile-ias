interface FolderCardSurfaceProps {
  maskUrl: string;
  outlineUrl?: string;
  color: string;
  variant: 'card1' | 'card2';
}

/**
 * Renders a card's solid background strictly inside the organic top-tab
 * folder silhouette of the supplied PNG alpha mask, with an optional
 * pixel-registered hand-drawn outline cap layered right on top.
 */
export function FolderCardSurface({
  maskUrl,
  outlineUrl,
  color,
  variant,
}: FolderCardSurfaceProps) {
  const maskStyle = {
    backgroundColor: color,
    WebkitMaskImage: `url("${maskUrl}")`,
    maskImage: `url("${maskUrl}")`,
  };

  return (
    <>
      <div
        className={`cyra-folder-surface cyra-folder-surface--${variant}`}
        aria-hidden="true"
      >
        <div className="cyra-folder-mask-full">
          <div className="cyra-folder-cap" style={maskStyle} />
          <div className="cyra-folder-body" style={{backgroundColor: color}} />
        </div>
      </div>
      {outlineUrl ? (
        <div
          className="cyra-folder-outline-stage cyra-card2-outline-stage"
          aria-hidden="true"
        >
          <img
            src={outlineUrl}
            alt=""
            className="cyra-folder-outline-img"
            draggable={false}
            referrerPolicy="no-referrer"
          />
        </div>
      ) : null}
    </>
  );
}

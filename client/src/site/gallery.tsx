/**
 * Screenshots in one fixed frame. One image is a plain picture; several become a
 * carousel you can swipe, scroll, or step through with the buttons or arrow keys.
 */
import { useRef, useState, type KeyboardEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Shot } from "./copy";
import { boxSecondary, label } from "./ui";

export function Gallery({
  images,
  name,
  eager = false,
  className = "",
}: {
  images: readonly Shot[];
  /** What the pictures show, for screen readers. */
  name: string;
  /** Load the first image right away (top of a page). */
  eager?: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion() ?? false;
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const many = images.length > 1;
  const current = images[index];

  function go(to: number) {
    const node = track.current;
    if (!node) return;
    const next = Math.max(0, Math.min(images.length - 1, to));
    node.scrollTo({ left: next * node.clientWidth, behavior: reduced ? "auto" : "smooth" });
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    go(index + (event.key === "ArrowRight" ? 1 : -1));
  }

  function onScroll() {
    const node = track.current;
    if (node && node.clientWidth) setIndex(Math.round(node.scrollLeft / node.clientWidth));
  }

  return (
    <figure className={`min-w-0 ${className}`} {...(many ? { role: "group", "aria-roledescription": "carousel", "aria-label": `${name} screenshots` } : {})}>
      <div
        ref={track}
        {...(many ? { tabIndex: 0, role: "region", "aria-label": `${name} screenshots, scrollable`, onScroll, onKeyDown } : {})}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain border border-[#2a2622] bg-[#16140f] [scrollbar-width:none] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4845a] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, i) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading={eager && i === 0 ? "eager" : "lazy"}
            decoding="async"
            className="aspect-[16/10] h-auto w-full shrink-0 snap-center object-contain"
          />
        ))}
      </div>
      {(many || current.caption) && (
        <figcaption className="mt-2 flex items-start justify-between gap-4">
          <span className={`${label} min-w-0 pt-1`} aria-live={many ? "polite" : undefined}>
            {many && (
              <span className="text-[#d4845a]">
                {index + 1}/{images.length}
                {current.caption ? " · " : ""}
              </span>
            )}
            {current.caption}
          </span>
          {many && (
            <span className="flex shrink-0 gap-1.5">
              <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous screenshot" className={`${boxSecondary} w-[44px] !px-0 disabled:opacity-35`}>
                <ArrowLeft className="h-4 w-4" aria-hidden />
              </button>
              <button type="button" onClick={() => go(index + 1)} disabled={index === images.length - 1} aria-label="Next screenshot" className={`${boxSecondary} w-[44px] !px-0 disabled:opacity-35`}>
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}

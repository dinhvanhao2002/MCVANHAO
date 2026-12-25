import { useState, useRef, useEffect, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { photos } from "./data/gallery";
import { ArrowLeft, ArrowRight, X, Expand } from "lucide-react";

export function Arrows({ move }: { move: (n: number) => void }) {
  return (
    <div className="flex gap-3">
      <button className="round" aria-label="Ảnh trước" onClick={() => move(-1)}>
        <ArrowLeft />
      </button>
      <button className="round" aria-label="Ảnh sau" onClick={() => move(1)}>
        <ArrowRight />
      </button>
    </div>
  );
}

export function Gallery({
  album = [8, 9],
  showAllLabel = false,
}: {
  album?: number[];
  showAllLabel?: boolean;
}) {
  const [opened, show] = useState(false);
  const [i, select] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const start = useRef(0);
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const reduceMotion = useReducedMotion();

  const items = album.map((id) => photos[id]);
  const move = (d: number) =>
    select((v) => (v + d + items.length) % items.length);

  const scrollToSlide = useCallback(
    (index: number) => {
      const el = trackRef.current;
      if (!el || !el.children.length) return;
      const wrapped = (index + items.length) % items.length;
      const child = el.children[wrapped] as HTMLElement | undefined;
      if (!child) return;
      el.scrollTo({
        left: child.offsetLeft,
        behavior: reduceMotion ? "auto" : "smooth",
      });
      setActiveSlide(wrapped);
    },
    [items.length, reduceMotion],
  );

  const slideBy = useCallback(
    (dir: number) => {
      scrollToSlide(activeSlide + dir);
    },
    [activeSlide, scrollToSlide],
  );

  // Sync activeSlide when user scrolls/swipes manually
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const children = Array.from(el.children) as HTMLElement[];
        if (!children.length) return;
        const left = el.scrollLeft;
        let closest = 0;
        let minDist = Infinity;
        children.forEach((child, idx) => {
          const dist = Math.abs(child.offsetLeft - left);
          if (dist < minDist) {
            minDist = dist;
            closest = idx;
          }
        });
        setActiveSlide(closest);
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Gentle auto-slide when visible and not hovered/opened
  useEffect(() => {
    if (reduceMotion || paused || opened || items.length <= 1) return;
    const timer = setInterval(() => {
      const el = trackRef.current;
      if (!el) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 16;
      scrollToSlide(atEnd ? 0 : activeSlide + 1);
    }, 4200);
    return () => clearInterval(timer);
  }, [activeSlide, items.length, opened, paused, reduceMotion, scrollToSlide]);

  return (
    <div
      className="gallery-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          {showAllLabel && <span className="gallery-label">Tất cả</span>}
          <span className="text-xs tracking-[0.2em] uppercase opacity-70">
            {String(activeSlide + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </span>
        </div>
        {items.length > 1 && <Arrows move={slideBy} />}
      </div>

      <div
        ref={trackRef}
        data-count={items.length}
        className="gallery-track flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 select-none"
        onPointerDown={(e) => {
          const el = trackRef.current;
          if (!el) return;
          drag.current = {
            active: true,
            startX: e.clientX,
            scrollLeft: el.scrollLeft,
            moved: false,
          };
        }}
        onPointerMove={(e) => {
          const el = trackRef.current;
          if (!el || !drag.current.active) return;
          const dx = e.clientX - drag.current.startX;
          if (Math.abs(dx) > 6) drag.current.moved = true;
          if (drag.current.moved) {
            el.scrollLeft = drag.current.scrollLeft - dx;
          }
        }}
        onPointerUp={() => {
          drag.current.active = false;
        }}
        onPointerCancel={() => {
          drag.current.active = false;
        }}
      >
        {items.map((x, j) => (
          <motion.button
            key={x.id}
            type="button"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: Math.min(j * 0.06, 0.3) }}
            className="gallery-card snap-start shrink-0 relative overflow-hidden rounded-sm group text-left border border-white/10 hover:border-[var(--gold)]/60"
            onClick={() => {
              if (drag.current.moved) {
                drag.current.moved = false;
                return;
              }
              select(j);
              show(true);
              ref.current?.showModal();
            }}
          >
            <img
              loading="lazy"
              draggable={false}
              className="w-full h-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-108"
              alt={x.tags[0] + " " + (x.id + 1)}
              src={x.thumb}
            />
            <div className="gallery-overlay absolute inset-0 flex flex-col justify-end p-5 opacity-90 group-hover:opacity-100 transition-opacity duration-300">
              <div className="flex items-end justify-between gap-3">
                <div className="translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="block text-[11px] uppercase tracking-[0.22em] text-[var(--gold)] mb-1">
                    0{j + 1}
                  </span>
                  <span className="block text-sm text-white/95 font-medium">
                    {x.tags.slice(0, 2).join(" • ")}
                  </span>
                </div>
                <span className="w-9 h-9 rounded-full border border-white/30 bg-black/50 backdrop-blur-xs flex items-center justify-center text-white group-hover:border-[var(--gold)] group-hover:text-[var(--gold)] transition-colors">
                  <Expand className="w-4 h-4" />
                </span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {items.length > 1 && (
        <div className="flex items-center justify-between gap-4 mt-5">
          <div className="track flex-1 max-w-[220px]">
            <div
              style={{
                width: `${((activeSlide + 1) / items.length) * 100}%`,
              }}
            />
          </div>
          <div className="flex items-center gap-2">
            {items.map((x, idx) => (
              <button
                key={x.id}
                type="button"
                aria-label={`Chuyển tới ảnh ${idx + 1}`}
                onClick={() => scrollToSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeSlide
                    ? "w-7 bg-[var(--gold)]"
                    : "w-1.5 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      <dialog
        onClose={() => show(false)}
        aria-label="Xem ảnh"
        ref={ref}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <button
          className="absolute right-5 top-5 round bg-black"
          aria-label="Đóng"
          onClick={() => ref.current?.close()}
        >
          <X />
        </button>
        <img
          className="max-h-[78dvh] max-w-full object-contain"
          src={opened ? items[i].src : undefined}
          alt={items[i]?.tags[0]}
          onTouchStart={(e) => (start.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const d = start.current - e.changedTouches[0].clientX;
            if (Math.abs(d) > 40) move(Math.sign(d));
          }}
        />
        <div className="flex items-center gap-6 mt-4">
          {i + 1} / {items.length}
          <Arrows move={move} />
        </div>
      </dialog>
    </div>
  );
}

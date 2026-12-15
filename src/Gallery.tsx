import { useState, useRef } from "react";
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
  album = photos.map((x) => x.id),
  filters = false,
}: {
  album?: number[];
  filters?: boolean;
}) {
  const [opened, show] = useState(false),
    [tag, set] = useState("Tất cả"),
    [i, select] = useState(0),
    ref = useRef<HTMLDialogElement>(null),
    start = useRef(0);
  const items = album
    .map((id) => photos[id])
    .filter((x) => tag === "Tất cả" || x.tags.includes(tag));
  const move = (d: number) =>
    select((v) => (v + d + items.length) % items.length);
  return (
    <>
      {filters && (
        <div className="flex flex-wrap gap-2 mb-8">
          {["Tất cả", ...new Set(photos.flatMap((x) => x.tags))].map((t) => (
            <button
              className="filter"
              key={t}
              aria-pressed={t === tag}
              onClick={() => {
                set(t);
                select(0);
              }}
            >
              {t}
            </button>
          ))}
        </div>
      )}
      <div className="columns-2 md:columns-3 lg:columns-4 gap-4">
        {items.map((x, j) => (
          <button
            className="block relative overflow-hidden mb-4 w-full group"
            key={x.id}
            onClick={() => {
              select(j);
              show(true);
              ref.current?.showModal();
            }}
          >
            <img
              style={{ aspectRatio: x.ratio }}
              loading="lazy"
              className="w-full transition duration-700 group-hover:scale-105"
              alt={x.tags[0] + " " + (x.id + 1)}
              src={x.thumb}
            />
            <Expand className="absolute bottom-4 right-4 text-white" />
          </button>
        ))}
      </div>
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
    </>
  );
}

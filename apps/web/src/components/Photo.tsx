import { existsSync } from "node:fs";
import { join } from "node:path";
import { PHOTOS, type PhotoKey } from "@/content/photos";
import { Star } from "./icons";

const dir = join(process.cwd(), "public", "images");
export const photoExists = (key: PhotoKey) => existsSync(join(dir, PHOTOS[key].file));

/**
 * A photo slot. Shows the real photo when its file is in public/images, otherwise a branded
 * gradient (decorative, so it is hidden from screen readers).
 */
export function Photo({ name, className = "", priority = false }: { name: PhotoKey; className?: string; priority?: boolean }) {
  const p = PHOTOS[name];
  if (photoExists(name)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`/images/${p.file}`}
        alt={p.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      data-photo-slot={p.file}
      className={`relative grid h-full w-full place-items-center overflow-hidden bg-[radial-gradient(120%_90%_at_85%_10%,#FFF4E4_0%,transparent_55%),linear-gradient(160deg,#F9DACF_0%,#F7C6B8_55%,#EBB0A2_100%)] ${className}`}
    >
      <Star className="size-10 fill-gold/80" />
    </div>
  );
}

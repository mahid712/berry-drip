import { cn } from "@/lib/utils"

interface BrandEmblemProps {
  size?: "sm" | "md" | "lg"
  className?: string
}

export function BrandEmblem({ size = "md", className }: BrandEmblemProps) {
  const dims =
    size === "sm"
      ? "size-10 sm:size-11"
      : size === "lg"
        ? "size-24 sm:size-32"
        : "size-14"

  return (
    <div
      className={cn(
        "relative shrink-0 rounded-full p-[3px] bg-gradient-to-b from-[#e4bf74] via-[#9c6e27] to-[#4c2f0c] shadow-[0_6px_16px_rgba(8,2,1,0.65),inset_0_1px_0_rgba(255,245,214,0.6)]",
        dims,
        className
      )}
      aria-label="Berry Drip Fine Chocolate emblem"
    >
      <div className="relative h-full w-full overflow-hidden rounded-full bg-[radial-gradient(circle_at_35%_30%,#562e23_0%,#42221a_58%,#2d1510_100%)] shadow-[inset_0_2px_6px_rgba(0,0,0,0.65)]">
        {/* Confetti dots from profile avatar */}
        <span className="absolute top-[18%] left-[22%] size-1 rounded-full bg-cream-100/75" />
        <span className="absolute top-[28%] left-[14%] size-1 rounded-full bg-[#f4b6be]/75" />
        <span className="absolute top-[62%] left-[18%] size-1 rounded-full bg-cream-100/65" />
        <span className="absolute top-[58%] right-[16%] size-1 rounded-full bg-[#f4b6be]/70" />
        <span className="absolute top-[24%] right-[28%] size-1 rounded-full bg-cream-100/70" />

        {/* Glossy chocolate swirl top-right */}
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M68,2 C84,6 96,18 98,35 C86,38 72,30 66,18 C62,10 64,4 68,2 Z"
            fill="#24100c"
          />
          <path
            d="M72,5 C82,10 90,19 93,29"
            stroke="#7b4530"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />
          {/* Top-right strawberry accents */}
          <ellipse cx="80" cy="18" rx="6.5" ry="7.5" fill="#d92332" />
          <ellipse cx="89" cy="28" rx="5.5" ry="6.5" fill="#c21b29" />
          <path d="M77,11 L80,14 L83,10" stroke="#477a33" strokeWidth="2" fill="none" />

          {/* Bottom strawberry arc */}
          <ellipse cx="32" cy="85" rx="7" ry="6" transform="rotate(-20 32 85)" fill="#d62433" />
          <ellipse cx="49" cy="82" rx="7.5" ry="7" fill="#e2303f" />
          <ellipse cx="50" cy="82" rx="4.2" ry="4" fill="#f7b2b7" opacity="0.65" />
          <ellipse cx="67" cy="85" rx="7" ry="6" transform="rotate(18 67 85)" fill="#c91f2d" />
          <path d="M45,74 L49,77 L53,74" stroke="#4d8237" strokeWidth="2" fill="none" />
        </svg>

        {/* Centered Editorial Wordmark */}
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-1 text-center">
          <span
            className={cn(
              "font-serif font-bold tracking-tight text-white drop-shadow-[0_1.5px_2px_rgba(12,4,2,0.8)] leading-none",
              size === "sm"
                ? "text-[9px]"
                : size === "lg"
                  ? "text-xl sm:text-2xl"
                  : "text-[11px]"
            )}
          >
            Berry drip
          </span>
          {size !== "sm" && (
            <span
              className={cn(
                "mt-0.5 font-sans font-semibold uppercase tracking-[0.22em] text-cream-200/90 leading-none",
                size === "lg" ? "text-[7px] sm:text-[8px]" : "text-[4.5px]"
              )}
            >
              Fine Chocolate
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

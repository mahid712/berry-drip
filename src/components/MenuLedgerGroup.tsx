import * as React from "react"
import { ChevronRight } from "lucide-react"
import type { MenuDish } from "@/data/menu"
import { Badge } from "@/components/ui/badge"

interface MenuLedgerGroupProps {
  title: string
  items: MenuDish[]
  activeDishId: string
  onSelectDish: (dish: MenuDish) => void
}

export function MenuLedgerGroup({
  title,
  items,
  activeDishId,
  onSelectDish,
}: MenuLedgerGroupProps) {
  const listRef = React.useRef<HTMLDivElement | null>(null)
  const [slider, setSlider] = React.useState<{
    top: number
    height: number
    visible: boolean
  }>({ top: 0, height: 0, visible: false })

  const updateSlider = React.useCallback(() => {
    const container = listRef.current
    if (!container) return
    const activeBtn = container.querySelector<HTMLElement>(
      '[data-active-dish="true"]'
    )
    if (!activeBtn) {
      setSlider((prev) => (prev.visible ? { ...prev, visible: false } : prev))
      return
    }
    setSlider({
      top: activeBtn.offsetTop,
      height: activeBtn.offsetHeight,
      visible: true,
    })
  }, [])

  React.useLayoutEffect(() => {
    updateSlider()
    const container = listRef.current
    if (!container) return
    const ro = new ResizeObserver(() => updateSlider())
    ro.observe(container)
    return () => ro.disconnect()
  }, [activeDishId, items, updateSlider])

  return (
    <div className="skeuo-parchment-card rounded-3xl p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between border-b border-[#8a603e]/25 pb-2.5">
        <h3 className="font-script text-2xl text-[#6e1420]">{title}:</h3>
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#7c4d3c]">
          {items.length} {items.length === 1 ? "Item" : "Items"}
        </span>
      </div>

      <div ref={listRef} className="relative space-y-2.5">
        {/* Sliding active cocoa plaque */}
        <span
          aria-hidden="true"
          className={`skeuo-cocoa-panel pointer-events-none absolute inset-x-0 top-0 z-0 rounded-2xl ring-2 ring-[#c29e53]/65 transition-[transform,height,opacity] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            slider.visible ? "opacity-100" : "opacity-0"
          }`}
          style={{
            height: `${slider.height}px`,
            transform: `translate3d(0, ${slider.top}px, 0)`,
          }}
        />

        {items.map((dish) => {
          const isActive = activeDishId === dish.id
          return (
            <button
              key={dish.id}
              type="button"
              data-active-dish={isActive ? "true" : "false"}
              onClick={() => onSelectDish(dish)}
              className={`group relative z-10 flex w-full items-center gap-3 rounded-2xl p-2 sm:p-2.5 text-left transition-colors duration-300 cursor-pointer ${
                isActive
                  ? "text-cream-50"
                  : "border border-[#8a603e]/18 bg-white/65 hover:bg-white/90"
              }`}
            >
              <div className="size-16 sm:size-[72px] shrink-0 overflow-hidden rounded-xl border border-black/15 bg-[#24110c]">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span
                    className={`font-serif text-sm sm:text-lg font-bold transition-colors duration-300 ${
                      isActive ? "text-white" : "text-[#2b140e]"
                    }`}
                  >
                    {dish.name}
                  </span>
                  {dish.badge && (
                    <Badge
                      variant={
                        dish.badge === "Best Selling" ||
                        dish.badge === "Most Ordered"
                          ? "berry"
                          : "foil"
                      }
                    >
                      {dish.badge}
                    </Badge>
                  )}
                </div>
                <p
                  className={`mt-0.5 line-clamp-1 text-xs transition-colors duration-300 ${
                    isActive ? "text-cream-200" : "text-[#633a2c]"
                  }`}
                >
                  {dish.shortSubtitle}
                </p>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <span className="skeuo-foil-seal rounded-lg px-2 sm:px-2.5 py-1 text-xs sm:text-sm font-extrabold">
                  {dish.priceDisplay}
                </span>
                <ChevronRight
                  className={`hidden sm:block size-4 transition-transform duration-300 ${
                    isActive
                      ? "translate-x-0.5 text-gold-300"
                      : "text-[#8a5d46] group-hover:translate-x-0.5"
                  }`}
                />
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

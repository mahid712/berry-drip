import {
  ChefHat,
  Clock,
  Layers,
  ShieldAlert,
  Utensils,
} from "lucide-react"
import type { MenuDish } from "@/data/menu"
import { ChocolateGauge } from "@/components/ChocolateGauge"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

interface DishLedgerInspectorProps {
  dish: MenuDish
  onOpenFullModal: (dish: MenuDish) => void
}

export function DishLedgerInspector({
  dish,
  onOpenFullModal,
}: DishLedgerInspectorProps) {
  return (
    <aside className="skeuo-parchment-card sticky top-24 overflow-hidden rounded-3xl p-5 sm:p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
      <div key={dish.id} className="animate-bd-enter">
        {/* Clean Unobstructed Product Photo */}
        <button
          type="button"
          onClick={() => onOpenFullModal(dish)}
          className="skeuo-photo-bezel group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl cursor-pointer"
          aria-label={`View larger photo of ${dish.name}`}
        >
          <img
            src={dish.image}
            alt={dish.name}
            className="animate-bd-img h-full w-full rounded-[11px] object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        {dish.badge && (
          <div className="absolute top-3 left-3">
            <Badge
              variant={
                dish.badge === "Best Selling" || dish.badge === "Most Ordered"
                  ? "berry"
                  : "foil"
              }
            >
              {dish.badge}
            </Badge>
          </div>
        )}
        <div className="skeuo-foil-seal absolute top-3 right-3 rounded-xl px-3.5 py-1 text-base font-extrabold">
          {dish.priceDisplay}
        </div>
      </button>

      {/* Dish Title & Summary */}
      <div className="mt-4 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-berry-800">
            {dish.subCategory}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6a3f30]">
            <Clock className="size-3 text-berry-700" />
            {dish.prepTime}
          </span>
        </div>
        <h3 className="font-serif text-2xl font-bold text-[#2b140e]">
          {dish.name}
        </h3>
        <p className="text-sm leading-relaxed text-[#5c362a]">
          {dish.shortSubtitle}
        </p>
      </div>

      <div className="my-4">
        <ChocolateGauge layers={dish.chocolateLayers} />
      </div>

      <Separator className="my-4" />

      {/* Ingredients */}
      <div className="space-y-2.5">
        <h4 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-berry-800">
          <Layers className="size-3.5" />
          Ingredients Inside
        </h4>
        <div className="skeuo-recessed-cream divide-y divide-[#6e3b25]/15 rounded-2xl px-3.5 py-1">
          {dish.whatsInside.map((item) => (
            <div
              key={item.name}
              className="flex items-start justify-between gap-3 py-2"
            >
              <div>
                <p className="text-xs font-bold text-[#2b140e]">{item.name}</p>
                <p className="text-[11px] text-[#6a4133]">{item.role}</p>
              </div>
              <span className="shrink-0 rounded-md border border-[#723d2a]/15 bg-white/80 px-2 py-0.5 text-[11px] font-bold text-[#4a261b]">
                {item.portion}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Preparation */}
      <div className="mt-4 space-y-2.5">
        <h4 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-berry-800">
          <ChefHat className="size-3.5" />
          How We Make It
        </h4>
        <ol className="space-y-2">
          {dish.howItsMade.map((step) => (
            <li
              key={step.step}
              className="flex items-start gap-2.5 rounded-xl border border-[#723d2a]/14 bg-white/65 p-2.5"
            >
              <span className="skeuo-berry-btn flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold">
                {step.step}
              </span>
              <div>
                <p className="text-xs font-bold text-[#2b140e]">{step.title}</p>
                <p className="text-[11px] leading-relaxed text-[#5c362a]">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Footer specs */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#723d2a]/15 pt-3 text-[11px] text-[#5d3527]">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Utensils className="size-3.5 text-berry-700" />
          {dish.servingStyle}
        </span>
        <div className="flex flex-wrap items-center gap-1">
          <ShieldAlert className="size-3 text-berry-700" />
          <span>{dish.allergens.join(" · ")}</span>
        </div>
      </div>
      </div>
    </aside>
  )
}

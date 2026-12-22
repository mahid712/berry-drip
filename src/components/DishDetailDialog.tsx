import {
  CheckCircle2,
  ChefHat,
  Clock,
  Layers,
  ShieldAlert,
  Utensils,
} from "lucide-react"
import type { MenuDish } from "@/data/menu"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { ChocolateGauge } from "@/components/ChocolateGauge"

interface DishDetailDialogProps {
  dish: MenuDish | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function DishDetailDialog({
  dish,
  open,
  onOpenChange,
}: DishDetailDialogProps) {
  if (!dish) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-5 sm:p-7">
        <div className="grid gap-6 md:grid-cols-[0.95fr_1.25fr]">
          {/* Left column: Visual showcase & quick specs */}
          <div className="space-y-4">
            <div className="skeuo-photo-bezel relative aspect-[4/3] md:aspect-square overflow-hidden">
              <img
                src={dish.image}
                alt={dish.name}
                className="h-full w-full rounded-[11px] object-cover"
              />
              <div className="skeuo-foil-seal absolute bottom-3 left-3 rounded-xl px-3.5 py-1.5 text-base font-extrabold">
                {dish.priceDisplay}
              </div>
              {dish.badge && (
                <div className="absolute top-3 left-3">
                  <Badge variant="berry">{dish.badge}</Badge>
                </div>
              )}
            </div>

            <ChocolateGauge layers={dish.chocolateLayers} />

            {/* Meta Specs Tray */}
            <div className="skeuo-recessed-cream grid grid-cols-2 gap-3 rounded-2xl p-3.5 text-xs text-[#3b1f17]">
              <div className="flex items-start gap-2">
                <Clock className="mt-0.5 size-4 shrink-0 text-berry-700" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#75493a]">
                    Fresh Prep Time
                  </p>
                  <p className="font-semibold">{dish.prepTime}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Utensils className="mt-0.5 size-4 shrink-0 text-berry-700" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#75493a]">
                    Served In
                  </p>
                  <p className="font-semibold">{dish.servingStyle}</p>
                </div>
              </div>
            </div>

            {/* Allergens */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#6a3f30]">
                <ShieldAlert className="size-3.5 text-berry-700" />
                Contains:
              </span>
              {dish.allergens.map((allergen) => (
                <Badge key={allergen} variant="whiteChoco">
                  {allergen}
                </Badge>
              ))}
            </div>
          </div>

          {/* Right column: Full Ingredients & How It's Made */}
          <div className="flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <DialogHeader className="pr-8">
                <div className="flex items-center gap-2">
                  <Badge variant="cocoa">{dish.subCategory}</Badge>
                </div>
                <DialogTitle className="text-2xl sm:text-3xl">
                  {dish.name}
                </DialogTitle>
                <DialogDescription className="text-sm sm:text-base">
                  {dish.shortSubtitle}
                </DialogDescription>
              </DialogHeader>

              <Separator />

              {/* What is added into it */}
              <div className="space-y-2.5">
                <h4 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-berry-800">
                  <Layers className="size-4" />
                  What Is Added Into It
                </h4>
                <div className="skeuo-recessed-cream divide-y divide-[#6e3b25]/15 rounded-2xl px-3.5 py-1">
                  {dish.whatsInside.map((item) => (
                    <div
                      key={item.name}
                      className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div>
                        <p className="flex items-center gap-1.5 text-sm font-bold text-[#2b140e]">
                          <CheckCircle2 className="size-3.5 shrink-0 text-berry-700" />
                          {item.name}
                        </p>
                        <p className="pl-5 text-xs text-[#694032]">
                          {item.role}
                        </p>
                      </div>
                      <Badge
                        variant="whiteChoco"
                        className="self-start sm:self-center"
                      >
                        {item.portion}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* How they are made */}
              <div className="space-y-2.5">
                <h4 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-berry-800">
                  <ChefHat className="size-4" />
                  How It&apos;s Made
                </h4>
                <ol className="space-y-2">
                  {dish.howItsMade.map((step) => (
                    <li
                      key={step.step}
                      className="flex items-start gap-3 rounded-xl border border-[#723d2a]/15 bg-white/65 p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_5px_rgba(48,22,12,0.08)]"
                    >
                      <span className="skeuo-berry-btn flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold">
                        {step.step}
                      </span>
                      <div>
                        <p className="text-xs font-extrabold text-[#2b140e]">
                          {step.title}
                        </p>
                        <p className="text-xs leading-relaxed text-[#5c362a]">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <Button
                variant="chocolate"
                size="default"
                onClick={() => onOpenChange(false)}
              >
                Back to Menu
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

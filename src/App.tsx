import { useMemo, useState } from "react"
import { Clock, MapPin, Phone } from "lucide-react"
import {
  ADD_ONS,
  CATEGORY_META,
  MENU_DISHES,
  type ChocolateProfile,
  type MenuCategory,
  type MenuDish,
} from "@/data/menu"
import { BrandEmblem } from "@/components/BrandEmblem"
import { DishDetailDialog } from "@/components/DishDetailDialog"
import { DishLedgerInspector } from "@/components/DishLedgerInspector"
import { MenuLedgerGroup } from "@/components/MenuLedgerGroup"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TooltipProvider } from "@/components/ui/tooltip"

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

type CategoryTab = "all" | MenuCategory

const SPOUT_PROFILES: Record<
  Exclude<ChocolateProfile, "triple">,
  {
    label: string
    cocoaNote: string
    swatchStyle: string
    sampleDishId: string
  }
> = {
  milk: {
    label: "Milk Chocolate",
    cocoaNote:
      "Smooth, creamy sweet cocoa poured warm over strawberries, bananas, and mallows.",
    swatchStyle:
      "linear-gradient(180deg, #9d6145 0%, #6e3b25 65%, #4e2717 100%)",
    sampleDishId: "strawberry-milk-stick",
  },
  dark: {
    label: "Hot Dark Chocolate",
    cocoaNote:
      "Rich bittersweet cocoa poured hot for Midnight Sticks, Dark Cups, and our Choco Lava Set.",
    swatchStyle:
      "linear-gradient(180deg, #563126 0%, #2d150f 65%, #1c0b07 100%)",
    sampleDishId: "strawberry-dark-stick",
  },
  white: {
    label: "White Chocolate",
    cocoaNote:
      "Velvety ivory cocoa butter glazed warm over White Choco Sticks and White Chocolate Cups.",
    swatchStyle:
      "linear-gradient(180deg, #fffdf7 0%, #f2e3c6 65%, #dec69f 100%)",
    sampleDishId: "strawberry-white-stick",
  },
}

const CATEGORY_TABS: { id: CategoryTab; label: string }[] = [
  { id: "strawberry", label: "Strawberry" },
  { id: "banana", label: "Banana" },
  { id: "marshmallow", label: "Marshmallow" },
  { id: "specials", label: "Combos & Shakes" },
  { id: "all", label: "Full Menu (23)" },
]

export function App() {
  const [activeTab, setActiveTab] = useState<CategoryTab>("strawberry")
  const [activeSpout, setActiveSpout] =
    useState<Exclude<ChocolateProfile, "triple">>("milk")
  const [inspectedDish, setInspectedDish] = useState<MenuDish>(
    MENU_DISHES.find((d) => d.id === "strawberry-loaded-cup") ?? MENU_DISHES[0]
  )
  const [modalDish, setModalDish] = useState<MenuDish | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const subGroups = useMemo(() => {
    const visible =
      activeTab === "all"
        ? MENU_DISHES
        : MENU_DISHES.filter((d) => d.category === activeTab)

    const map = new Map<string, MenuDish[]>()
    for (const dish of visible) {
      const list = map.get(dish.subCategory) ?? []
      list.push(dish)
      map.set(dish.subCategory, list)
    }
    return Array.from(map.entries()).map(([title, items]) => ({ title, items }))
  }, [activeTab])

  function handleTabChange(nextTab: string) {
    const tab = nextTab as CategoryTab
    setActiveTab(tab)
    const firstInTab =
      tab === "all"
        ? MENU_DISHES[0]
        : MENU_DISHES.find((d) => d.category === tab)
    if (firstInTab) setInspectedDish(firstInTab)
  }

  function handleSelectRow(dish: MenuDish) {
    setInspectedDish(dish)
    if (window.innerWidth < 1024) {
      setModalDish(dish)
      setModalOpen(true)
    }
  }

  function handleOpenModal(dish: MenuDish) {
    setModalDish(dish)
    setModalOpen(true)
  }

  const spoutKeys = Object.keys(SPOUT_PROFILES) as Array<
    keyof typeof SPOUT_PROFILES
  >
  const activeSpoutIndex = spoutKeys.indexOf(activeSpout)
  const spoutData = SPOUT_PROFILES[activeSpout]
  const spoutDish =
    MENU_DISHES.find((d) => d.id === spoutData.sampleDishId) ?? MENU_DISHES[0]

  const page2Specials = MENU_DISHES.filter((d) => d.category === "specials")

  return (
    <TooltipProvider>
      <div className="min-h-screen patisserie-ledger-bg text-[#2c140e]">
        {/* ==================== HEADER ==================== */}
        <header className="sticky top-0 z-40 border-b border-[#8a603e]/25 bg-[#faf4ec]/95 backdrop-blur-md shadow-[0_4px_18px_rgba(38,16,9,0.08)]">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-3.5">
            <a href="#top" className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <BrandEmblem size="sm" />
              <div>
                <p className="font-serif text-base sm:text-lg font-bold leading-none text-[#2b140e] whitespace-nowrap">
                  Berry Drip
                </p>
                <p className="mt-0.5 text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.2em] text-[#7a4b3a] whitespace-nowrap">
                  Made Fresh Served Hot
                </p>
              </div>
            </a>

            <nav className="hidden items-center gap-5 lg:gap-8 text-sm font-semibold text-[#5a3224] md:flex">
              <a
                href="#menu"
                className="hover:text-berry-700 transition-colors whitespace-nowrap"
              >
                Our Menu
              </a>
              <a
                href="#specials"
                className="hover:text-berry-700 transition-colors whitespace-nowrap"
              >
                Specials &amp; Add-Ons
              </a>
              <a
                href="#visit"
                className="hover:text-berry-700 transition-colors whitespace-nowrap"
              >
                Visit Counter
              </a>
            </nav>

            <Button variant="chocolate" size="sm" asChild>
              <a
                href="https://www.instagram.com/berrydripp.official"
                target="_blank"
                rel="noreferrer"
                className="whitespace-nowrap"
              >
                <InstagramIcon className="size-3.5 text-gold-300" />
                <span className="hidden lg:inline">@berrydripp.official</span>
                <span className="lg:hidden">Instagram</span>
              </a>
            </Button>
          </div>
        </header>

        {/* ==================== HERO ==================== */}
        <section
          id="top"
          className="cocoa-leather-bg relative overflow-hidden border-b-4 border-[#c29e53]/60 text-cream-50"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:gap-10 sm:px-8 sm:py-14 lg:grid-cols-[1.08fr_0.92fr] lg:py-20">
            <div className="space-y-5 sm:space-y-6">
              <div className="flex items-center gap-3.5 sm:gap-4">
                <BrandEmblem size="lg" />
                <div>
                  <Badge variant="foil">Dip It. Drip It. Love It.</Badge>
                  <p className="mt-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-cream-300">
                    Opposite Mandavi Emerald, Manipal
                  </p>
                </div>
              </div>

              <h1 className="font-serif text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
                Fresh Berries, Bananas &amp; Mallows Drenched in Hot Chocolate.
              </h1>
              <p className="max-w-lg text-sm leading-relaxed text-cream-200/90 sm:text-base">
                Every stick, cup, and lava set is prepared to order at our
                counter. Tap any dish below to see what goes inside and how it
                is made.
              </p>

              {/* 3-Spout Chocolate Switcher */}
              <div className="skeuo-cocoa-panel rounded-2xl p-3.5 sm:p-4 space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-300">
                  Our Three Hot Chocolate Pours
                </p>
                <div className="skeuo-recessed-well relative grid grid-cols-3 rounded-xl p-1">
                  <span
                    aria-hidden="true"
                    className="skeuo-berry-btn pointer-events-none absolute top-1 bottom-1 left-1 z-0 rounded-lg transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      width: "calc((100% - 8px) / 3)",
                      transform: `translate3d(${activeSpoutIndex * 100}%, 0, 0)`,
                    }}
                  />
                  {spoutKeys.map((key) => {
                    const item = SPOUT_PROFILES[key]
                    const selected = activeSpout === key
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActiveSpout(key)}
                        className={`relative z-10 flex items-center justify-center gap-1.5 sm:gap-2 rounded-lg px-2 py-2 text-[11px] sm:text-xs font-bold transition-colors duration-300 cursor-pointer ${
                          selected
                            ? "text-white"
                            : "text-cream-300 hover:text-white"
                        }`}
                      >
                        <span
                          className="size-2.5 sm:size-3 rounded-full border border-white/40 shrink-0 transition-transform duration-300"
                          style={{ background: item.swatchStyle }}
                        />
                        <span>
                          {key === "milk"
                            ? "Milk"
                            : key === "dark"
                              ? "Dark"
                              : "White"}
                        </span>
                      </button>
                    )
                  })}
                </div>
                <p
                  key={activeSpout}
                  className="animate-bd-enter text-xs leading-relaxed text-cream-200"
                >
                  <strong className="text-white">{spoutData.label}:</strong>{" "}
                  {spoutData.cocoaNote}
                </p>
              </div>
            </div>

            {/* Hero Right Visuals */}
            <div className="grid gap-4">
              <button
                type="button"
                onClick={() => handleOpenModal(spoutDish)}
                className="skeuo-parchment-card group w-full overflow-hidden rounded-3xl p-3 sm:p-3.5 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(14,5,3,0.35)] cursor-pointer"
              >
                <div
                  key={spoutDish.id}
                  className="animate-bd-enter grid items-center gap-4 sm:grid-cols-[152px_1fr]"
                >
                  <div className="skeuo-photo-bezel aspect-[4/3] sm:aspect-square overflow-hidden rounded-2xl">
                    <img
                      src={spoutDish.image}
                      alt={spoutDish.name}
                      className="animate-bd-img h-full w-full rounded-[11px] object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 space-y-1.5 pr-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="cocoa">{spoutData.label}</Badge>
                      <span className="skeuo-foil-seal rounded-lg px-2.5 py-0.5 text-xs font-extrabold shrink-0">
                        {spoutDish.priceDisplay}
                      </span>
                    </div>
                    <h2 className="font-serif text-xl font-bold text-[#2b140e]">
                      {spoutDish.name}
                    </h2>
                    <p className="text-xs leading-relaxed text-[#5c362a]">
                      {spoutDish.shortSubtitle}
                    </p>
                  </div>
                </div>
              </button>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {[
                  MENU_DISHES.find((d) => d.id === "strawberry-loaded-cup")!,
                  MENU_DISHES.find((d) => d.id === "choco-lava-mallow-set")!,
                ].map((spot) => (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => handleOpenModal(spot)}
                    className="skeuo-parchment-card group overflow-hidden rounded-2xl p-2 sm:p-2.5 text-left transition-transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <div className="skeuo-photo-bezel relative aspect-[4/3] overflow-hidden rounded-xl">
                      <img
                        src={spot.image}
                        alt={spot.name}
                        className="h-full w-full rounded-[8px] object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="skeuo-foil-seal absolute right-2 bottom-2 rounded-md px-2 py-0.5 text-[11px] font-extrabold">
                        {spot.priceDisplay}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-1 font-serif text-xs sm:text-sm font-bold text-[#2b140e]">
                      {spot.name.replace("Signature ", "")}
                    </p>
                    <p className="text-[10px] sm:text-[11px] font-semibold text-berry-800">
                      {spot.badge ?? spot.subCategory}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== INTERACTIVE MENU LEDGER (#menu) ==================== */}
        <section
          id="menu"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16"
        >
          <div className="mb-7 flex flex-col items-center text-center">
            <h2 className="font-script text-4xl text-[#5d2416] sm:text-6xl">
              Our Menu
            </h2>
            <p className="mt-2 max-w-lg text-xs sm:text-sm text-[#61392a]">
              Tap any item to see its photo, ingredients, and how it is prepared
              at the counter.
            </p>
          </div>

          {/* Category Ledger Tabs */}
          <div className="mb-7 flex justify-center">
            <Tabs value={activeTab} onValueChange={handleTabChange}>
              <TabsList className="max-w-full">
                {CATEGORY_TABS.map((t) => (
                  <TabsTrigger key={t.id} value={t.id}>
                    {t.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          {activeTab !== "all" && (
            <p className="mb-8 text-center text-[11px] sm:text-xs font-semibold uppercase tracking-[0.15em] text-[#7c4d3c]">
              {CATEGORY_META[activeTab].tagline}
            </p>
          )}

          {/* Master-Detail Split */}
          <div className="grid items-start gap-8 lg:grid-cols-[1.06fr_0.94fr]">
            <div key={activeTab} className="animate-bd-enter space-y-6 sm:space-y-8">
              {subGroups.map((group) => (
                <MenuLedgerGroup
                  key={group.title}
                  title={group.title}
                  items={group.items}
                  activeDishId={inspectedDish.id}
                  onSelectDish={handleSelectRow}
                />
              ))}
            </div>

            <div className="hidden lg:block">
              <DishLedgerInspector
                dish={inspectedDish}
                onOpenFullModal={handleOpenModal}
              />
            </div>
          </div>
        </section>

        {/* ==================== SPECIALS & ₹20 ADD-ONS (#specials) ==================== */}
        <section
          id="specials"
          className="scroll-mt-20 border-y border-[#8a603e]/25 bg-[#efe4d4]/70 py-12 sm:py-16"
        >
          <div className="mx-auto max-w-6xl space-y-10 sm:space-y-12 px-4 sm:px-8">
            <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-berry-800">
                  Combos, Sharing Sets &amp; Shakes
                </p>
                <h2 className="mt-1 font-serif text-3xl font-bold text-[#2b140e] sm:text-4xl">
                  Signature Specials
                </h2>
              </div>
              <p className="text-xs text-[#633b2c] sm:text-sm">
                Tap any card for ingredients and preparation steps.
              </p>
            </div>

            <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {page2Specials.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleOpenModal(item)}
                  className="skeuo-parchment-card group flex flex-col overflow-hidden rounded-3xl p-3 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(38,16,9,0.2)] cursor-pointer"
                >
                  <div className="skeuo-photo-bezel relative aspect-square w-full overflow-hidden rounded-2xl">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full rounded-[11px] object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    {item.badge && (
                      <div className="absolute top-2.5 left-2.5">
                        <Badge variant="berry">{item.badge}</Badge>
                      </div>
                    )}
                    <div className="skeuo-foil-seal absolute right-2.5 bottom-2.5 rounded-lg px-2.5 py-0.5 text-xs font-extrabold">
                      {item.priceDisplay}
                    </div>
                  </div>
                  <div className="flex-1 px-1.5 pt-3 pb-1">
                    <h3 className="font-serif text-lg font-bold text-[#2b140e]">
                      {item.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5c362a]">
                      {item.shortSubtitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* ₹20 Add-On's Tray */}
            <div className="skeuo-cocoa-panel rounded-3xl p-5 sm:p-8 text-cream-50">
              <div className="mb-6 flex flex-col justify-between gap-2 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
                <div>
                  <span className="skeuo-foil-seal inline-block rounded-lg px-3 py-0.5 text-xs font-extrabold">
                    ₹20/- Each
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-white">
                    Add-On&apos;s
                  </h3>
                </div>
                <p className="text-xs text-cream-300">
                  Extra warm dip and toppings available for any stick or cup
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {ADD_ONS.map((addon) => (
                  <div
                    key={addon.id}
                    className="skeuo-recessed-well flex items-center gap-3.5 rounded-2xl p-3.5"
                  >
                    <img
                      src={addon.image}
                      alt={addon.name}
                      className="size-14 sm:size-16 shrink-0 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]"
                    />
                    <div>
                      <p className="font-serif text-base font-bold text-white">
                        {addon.name}
                      </p>
                      <p className="text-[11px] text-cream-300">{addon.note}</p>
                      <span className="mt-1 inline-block text-xs font-extrabold text-gold-300">
                        {addon.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== FOOTER ==================== */}
        <footer id="visit" className="cocoa-leather-bg py-10 sm:py-12 text-cream-50">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-8 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <BrandEmblem size="md" />
              <div>
                <p className="font-serif text-2xl font-bold text-white">
                  Berry Drip
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                  Made Fresh Served Hot · Dip It. Drip It. Love It.
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-cream-300">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3.5 text-berry-500" />
                    Opposite Mandavi Emerald, Manipal
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-3.5 text-gold-300" />
                    6:00 PM – 11:00 PM Daily
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button variant="parchment" size="sm" asChild>
                <a href="tel:+919980258526">
                  <Phone className="size-3.5 text-berry-700" />
                  9980258526
                </a>
              </Button>
              <Button variant="berry" size="sm" asChild>
                <a
                  href="https://www.instagram.com/berrydripp.official"
                  target="_blank"
                  rel="noreferrer"
                >
                  <InstagramIcon className="size-3.5" />
                  @berrydripp.official
                </a>
              </Button>
            </div>
          </div>
        </footer>

        <DishDetailDialog
          dish={modalDish}
          open={modalOpen}
          onOpenChange={setModalOpen}
        />
      </div>
    </TooltipProvider>
  )
}

export default App

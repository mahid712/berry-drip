import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "@/lib/utils"

function Tabs({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-4", className)}
      {...props}
    />
  )
}

function TabsList({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
  const listRef = React.useRef<HTMLDivElement | null>(null)
  const [indicator, setIndicator] = React.useState<{
    left: number
    top: number
    width: number
    height: number
    visible: boolean
  }>({ left: 0, top: 0, width: 0, height: 0, visible: false })

  const updateIndicator = React.useCallback(() => {
    const listEl = listRef.current
    if (!listEl) return
    const activeEl = listEl.querySelector<HTMLElement>(
      '[data-slot="tabs-trigger"][data-state="active"]'
    )
    if (!activeEl) return
    setIndicator({
      left: activeEl.offsetLeft,
      top: activeEl.offsetTop,
      width: activeEl.offsetWidth,
      height: activeEl.offsetHeight,
      visible: true,
    })
  }, [])

  React.useLayoutEffect(() => {
    const listEl = listRef.current
    if (!listEl) return

    updateIndicator()

    const mo = new MutationObserver(() => {
      updateIndicator()
    })
    mo.observe(listEl, {
      attributes: true,
      subtree: true,
      attributeFilter: ["data-state"],
    })

    const ro = new ResizeObserver(() => {
      updateIndicator()
    })
    ro.observe(listEl)

    return () => {
      mo.disconnect()
      ro.disconnect()
    }
  }, [updateIndicator])

  return (
    <TabsPrimitive.List
      ref={listRef}
      data-slot="tabs-list"
      className={cn(
        "skeuo-recessed-cream relative inline-flex flex-wrap items-center justify-center rounded-2xl p-1.5 gap-1.5",
        className
      )}
      {...props}
    >
      {indicator.visible && (
        <span
          aria-hidden="true"
          className="skeuo-chocolate-btn pointer-events-none absolute top-0 left-0 z-0 rounded-xl transition-[transform,width,height] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            width: `${indicator.width}px`,
            height: `${indicator.height}px`,
            transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
          }}
        />
      )}
      {children}
    </TabsPrimitive.List>
  )
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-[#5d3527] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none",
        "hover:text-[#2b140e]",
        "data-[state=active]:text-[#fcf7f2] data-[state=active]:hover:text-[#fcf7f2]",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }

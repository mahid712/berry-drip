import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-gold-400/70 cursor-pointer select-none",
  {
    variants: {
      variant: {
        berry: "skeuo-berry-btn",
        chocolate: "skeuo-chocolate-btn",
        parchment: "skeuo-parchment-btn",
        recessed:
          "skeuo-recessed-well text-cream-200 hover:text-cream-50 hover:border-cream-300/25 active:translate-y-[0.5px]",
        ghost:
          "text-cream-200 hover:bg-white/10 hover:text-cream-50 active:bg-white/15",
        link: "text-berry-600 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 rounded-lg px-3.5 text-xs",
        lg: "h-12 rounded-xl px-7 text-base",
        icon: "size-9 rounded-lg",
      },
    },
    defaultVariants: {
      variant: "berry",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button }

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap shrink-0 gap-1 select-none",
  {
    variants: {
      variant: {
        foil: "skeuo-foil-seal",
        berry:
          "bg-gradient-to-b from-[#dc2838] to-[#9b1623] text-white border border-[#6e0e18] shadow-[inset_0_1px_0_rgba(255,205,210,0.45),0_2px_5px_rgba(22,4,6,0.4)]",
        cocoa:
          "bg-gradient-to-b from-[#543025] to-[#341b14] text-cream-100 border border-[#21100b] shadow-[inset_0_1px_0_rgba(255,230,214,0.22),0_2px_4px_rgba(12,5,3,0.4)]",
        cream:
          "skeuo-recessed-cream text-[#4b271d] font-semibold normal-case tracking-normal",
        whiteChoco:
          "bg-gradient-to-b from-[#fffaf1] to-[#ecdac1] text-[#4b2a1e] border border-[#c6a784] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_4px_rgba(32,16,8,0.2)]",
      },
    },
    defaultVariants: {
      variant: "cocoa",
    },
  }
)

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge }

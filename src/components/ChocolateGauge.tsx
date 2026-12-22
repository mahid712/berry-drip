import type { ChocolateLayer } from "@/data/menu"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface ChocolateGaugeProps {
  layers: ChocolateLayer[]
}

export function ChocolateGauge({ layers }: ChocolateGaugeProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#6a3f30]">
        <span>Chocolate Coat</span>
        <span className="text-[#4a261b]">
          {layers.length === 1
            ? layers[0].name.replace("Warm ", "").replace("Creamy Ivory ", "")
            : `${layers.length}-Layer Blend`}
        </span>
      </div>
      {/* Recessed groove bar housing glossy chocolate segments */}
      <div className="skeuo-recessed-cream flex h-3.5 w-full overflow-hidden rounded-full p-[2px] gap-[2px]">
        {layers.map((layer) => (
          <Tooltip key={layer.name}>
            <TooltipTrigger asChild>
              <div
                className="h-full rounded-full cursor-help transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-y-110"
                style={{
                  width: `${layer.percent}%`,
                  background: `linear-gradient(180deg, ${layer.highlightHex} 0%, ${layer.hex} 60%, ${layer.hex} 100%)`,
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.42), 0 1px 2px rgba(28,12,8,0.35)",
                }}
              />
            </TooltipTrigger>
            <TooltipContent>{layer.name}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </div>
  )
}

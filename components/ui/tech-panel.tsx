import * as React from "react"
import { cn } from "@/lib/utils"

interface TechPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  subtitle?: string
  cornerAccent?: boolean
  borderAccent?: boolean
  glowEffect?: boolean
}

const TechPanel = React.forwardRef<HTMLDivElement, TechPanelProps>(
  ({ className, title, subtitle, cornerAccent, borderAccent, glowEffect, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative bg-card text-card-foreground border",
          cornerAccent && "border-l-2 border-l-primary",
          borderAccent && "border-primary/20",
          glowEffect && "shadow-lg",
          className,
        )}
        {...props}
      >
        {cornerAccent && (
          <>
            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-primary" />
          </>
        )}

        {(title || subtitle) && (
          <div className="px-4 py-3 border-b border-border">
            {title && <h3 className="font-mono text-sm font-semibold tracking-wider uppercase">{title}</h3>}
            {subtitle && <p className="text-xs text-muted-foreground font-mono tracking-wide">{subtitle}</p>}
          </div>
        )}

        <div className="p-4">{children}</div>
      </div>
    )
  },
)
TechPanel.displayName = "TechPanel"

export { TechPanel }


export function TechPanelSection({
  title,
  children,
  className,
}: {
  title?: string
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      {title ? <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</div> : null}
      {children}
    </div>
  )
}

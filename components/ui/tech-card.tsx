import * as React from "react"
import { cn } from "@/lib/utils"

interface TechCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outline" | "ghost"
  cornerAccent?: boolean
  glowEffect?: boolean
}

const TechCard = React.forwardRef<HTMLDivElement, TechCardProps>(
  ({ className, variant = "default", cornerAccent, glowEffect, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative rounded-lg border bg-card text-card-foreground shadow-sm transition-all",
          variant === "default" && "border-border",
          variant === "outline" && "border-2 border-primary/20",
          variant === "ghost" && "border-transparent bg-transparent",
          cornerAccent && "border-l-2 border-l-primary",
          glowEffect && "hover:shadow-lg hover:shadow-primary/10",
          className,
        )}
        {...props}
      />
    )
  },
)
TechCard.displayName = "TechCard"

const TechCardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col space-y-1.5 p-4 pb-2", className)} {...props} />
  ),
)
TechCardHeader.displayName = "TechCardHeader"

const TechCardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("text-sm font-semibold leading-none tracking-tight font-mono uppercase", className)}
      {...props}
    />
  ),
)
TechCardTitle.displayName = "TechCardTitle"

const TechCardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("text-xs text-muted-foreground font-mono", className)} {...props} />
  ),
)
TechCardDescription.displayName = "TechCardDescription"

const TechCardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("p-4 pt-0", className)} {...props} />,
)
TechCardContent.displayName = "TechCardContent"

const TechCardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center p-4 pt-0", className)} {...props} />
  ),
)
TechCardFooter.displayName = "TechCardFooter"

export { TechCard, TechCardHeader, TechCardFooter, TechCardTitle, TechCardDescription, TechCardContent }


import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"

import { cn } from "@/lib/utils"

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> & {
    value?: number
    max?: number
    indicatorClassName?: string
    showValue?: boolean
    valueClassName?: string
    gradient?: boolean
    animation?: "slide" | "grow" | "pulse" | "none"
    thickness?: "thin" | "default" | "thick"
  }
>(({ 
  className, 
  value, 
  max = 100, 
  indicatorClassName, 
  showValue = false, 
  valueClassName, 
  gradient = false,
  animation = "slide",
  thickness = "default",
  ...props 
}, ref) => {
  const [hasAnimated, setHasAnimated] = React.useState(false)
  const percentage = value != null ? Math.min(Math.max(value, 0), max) : 0
  
  React.useEffect(() => {
    // Trigger animation after component mounts
    const timer = setTimeout(() => setHasAnimated(true), 100)
    return () => clearTimeout(timer)
  }, [])
  
  const displayValue = Math.round(percentage)

  const getThicknessClass = () => {
    switch (thickness) {
      case "thin": return "h-2";
      case "thick": return "h-6";
      default: return "h-4";
    }
  }

  const getAnimationClass = () => {
    if (!hasAnimated) return "";
    
    switch (animation) {
      case "grow": return "transition-all duration-1000 ease-out";
      case "pulse": return "transition-all duration-700 ease-in-out animate-pulse";
      case "none": return "transition-none";
      default: return "transition-all duration-700 ease-in-out";
    }
  }

  return (
    <ProgressPrimitive.Root
      ref={ref}
      className={cn(
        "relative overflow-hidden rounded-full bg-secondary/30",
        getThicknessClass(),
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className={cn(
          "h-full w-full flex-1",
          getAnimationClass(),
          gradient ? "bg-gradient-to-r from-primary via-accent to-secondary" : "bg-primary",
          indicatorClassName
        )}
        style={{ 
          transform: animation === "slide" ? 
            `translateX(-${100 - (hasAnimated ? (percentage / max) * 100 : 0)}%)` : 
            "none",
          width: animation !== "slide" ? `${hasAnimated ? (percentage / max) * 100 : 0}%` : "100%"
        }}
      />
      {showValue && (
        <span className={cn(
          "absolute inset-0 flex items-center justify-center text-xs font-medium",
          valueClassName || "text-white"
        )}>
          {displayValue}%
        </span>
      )}
    </ProgressPrimitive.Root>
  )
})
Progress.displayName = "Progress"

export { Progress }

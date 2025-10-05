import * as React from "react"
import { cn } from "../../lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border px-3 py-2 text-sm transition-all duration-200",
          //  Light theme
          "border-input bg-background text-foreground placeholder:text-muted-foreground",
          //  Dark theme (Apple Fitness inspired)
          "dark:bg-dark-surface dark:border-dark-border dark:text-dark-text dark:placeholder:text-dark-textMuted",
          //  Focus ring
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:focus-visible:ring-dark-primary dark:focus-visible:ring-offset-dark-background",
          //  Disabled
          "disabled:cursor-not-allowed disabled:opacity-60 dark:disabled:opacity-50",
          className
        )}
        {...props}
      />
    )
  }
)

Input.displayName = "Input"

export { Input }

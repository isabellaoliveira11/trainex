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
          `
          flex h-10 w-full rounded-md px-3 text-sm
          bg-[var(--color-bg)]
          text-[var(--color-text)]
          border border-[var(--color-input)]
          placeholder:text-[var(--color-muted)]
          transition-all duration-200
          
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-[var(--color-ring)]
          focus-visible:ring-offset-2
          focus-visible:ring-offset-[var(--color-bg)]
          
          disabled:cursor-not-allowed
          disabled:opacity-60
          `,
          className
        )}
        {...props}
      />
    )
  }
)

Input.displayName = "Input"

export { Input }

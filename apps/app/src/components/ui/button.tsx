import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: `
          bg-primary text-primary-foreground shadow-sm 
          hover:bg-primary/90 focus-visible:ring-ring ring-offset-background
          dark:bg-gradient-to-br dark:from-dark-primary dark:to-dark-primary/80 
          dark:text-dark-surface dark:shadow-glow
          dark:hover:shadow-glow/80 dark:focus-visible:ring-dark-primary
        `,
        secondary: `
          bg-secondary text-secondary-foreground hover:bg-secondary/80 
          focus-visible:ring-ring ring-offset-background
          dark:bg-dark-surface dark:text-dark-text dark:hover:bg-dark-border
          dark:border dark:border-dark-border
        `,
        outline: `
          border border-input bg-transparent hover:bg-accent hover:text-accent-foreground
          dark:border-dark-border dark:text-dark-text dark:hover:bg-dark-border
        `,
        ghost: `
          hover:bg-muted hover:text-foreground
          dark:hover:bg-dark-surface/60 dark:text-dark-text
        `,
        link: `
          text-primary underline-offset-4 hover:underline
          dark:text-dark-primary
        `,
        destructive: `
          bg-destructive text-destructive-foreground hover:bg-destructive/90
          dark:bg-red-600 dark:hover:bg-red-500
        `,
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3 text-sm",
        lg: "h-11 rounded-md px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }

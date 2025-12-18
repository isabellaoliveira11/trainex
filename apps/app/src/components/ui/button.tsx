import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"

const buttonVariants = cva(
  `
  inline-flex items-center justify-center whitespace-nowrap
  rounded-md text-sm font-medium
  transition-all duration-200
  focus-visible:outline-none
  focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]
  focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]
  disabled:pointer-events-none disabled:opacity-50
  `,
  {
    variants: {
      variant: {
        default: `
          bg-[var(--color-primary)]
          text-[var(--color-primary-foreground)]
          hover:opacity-90
          shadow-sm
        `,
        secondary: `
          bg-[var(--color-card)]
          text-[var(--color-text)]
          border border-[var(--color-border)]
          hover:bg-[var(--color-border)]
        `,
        outline: `
          bg-transparent
          text-[var(--color-text)]
          border border-[var(--color-border)]
          hover:bg-[var(--color-border)]
        `,
        ghost: `
          bg-transparent
          text-[var(--color-text)]
          hover:bg-[var(--color-border)]
        `,
        link: `
          bg-transparent
          text-[var(--color-primary)]
          underline underline-offset-4
          hover:opacity-80
        `,
        destructive: `
          bg-[var(--color-danger)]
          text-white
          hover:opacity-90
        `,
      },
      size: {
        default: "h-10 px-4",
        sm: "h-9 px-3 text-sm",
        lg: "h-11 px-8 text-base",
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
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    )
  }
)

Button.displayName = "Button"

export { Button, buttonVariants }

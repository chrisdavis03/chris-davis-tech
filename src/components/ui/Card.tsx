import { cn } from "@/lib/utils"

interface CardProps {
  className?: string
  children: React.ReactNode
}

export function Card({ className, children }: CardProps) {
  return (
    <div className={cn("rounded-lg border border-border bg-card p-6 transition-colors hover:shadow-sm", className)}>
      {children}
    </div>
  )
}

export function CardHeader({ className, children }: CardProps) {
  return <div className={cn("mb-4", className)}>{children}</div>
}

export function CardTitle({ className, children }: CardProps) {
  return <h3 className={cn("text-lg font-semibold tracking-tight", className)}>{children}</h3>
}

export function CardDescription({ className, children }: CardProps) {
  return <p className={cn("text-sm text-muted-foreground", className)}>{children}</p>
}

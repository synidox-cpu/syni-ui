"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { MoreHorizontal } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// Control Panel - Modular container for operational sections

interface ControlPanelProps {
  children: React.ReactNode
  className?: string
}

export function ControlPanel({ children, className }: ControlPanelProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card shadow-sm",
        className
      )}
    >
      {children}
    </div>
  )
}

interface ControlPanelHeaderProps {
  title: string
  subtitle?: string
  icon?: React.ReactNode
  badge?: React.ReactNode
  actions?: React.ReactNode
  className?: string
}

export function ControlPanelHeader({
  title,
  subtitle,
  icon,
  badge,
  actions,
  className,
}: ControlPanelHeaderProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between border-b border-border px-5 py-4",
        className
      )}
    >
      <div className="flex items-center gap-3">
        {icon && (
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            {icon}
          </div>
        )}
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-foreground">{title}</h3>
            {badge}
          </div>
          {subtitle && (
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          )}
        </div>
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  )
}

interface ControlPanelContentProps {
  children: React.ReactNode
  className?: string
  noPadding?: boolean
}

export function ControlPanelContent({
  children,
  className,
  noPadding = false,
}: ControlPanelContentProps) {
  return (
    <div className={cn(!noPadding && "p-5", className)}>
      {children}
    </div>
  )
}

interface ControlPanelFooterProps {
  children: React.ReactNode
  className?: string
}

export function ControlPanelFooter({ children, className }: ControlPanelFooterProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between border-t border-border px-5 py-3 bg-muted/30",
        className
      )}
    >
      {children}
    </div>
  )
}

// Action Button - Command center style buttons

interface ActionButtonProps {
  icon: React.ReactNode
  label?: string
  onClick?: () => void
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive"
  size?: "sm" | "md" | "lg"
  className?: string
  disabled?: boolean
  circular?: boolean
}

const variantStyles = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  outline: "border border-border bg-card text-foreground hover:bg-secondary",
  ghost: "text-foreground hover:bg-secondary",
  destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
}

const sizeStyles = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-12 px-5 text-base gap-2.5",
}

const iconOnlySizeStyles = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
}

export function ActionButton({
  icon,
  label,
  onClick,
  variant = "outline",
  size = "md",
  className,
  disabled = false,
  circular = false,
}: ActionButtonProps) {
  const isIconOnly = !label

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center font-medium transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none",
        variantStyles[variant],
        isIconOnly 
          ? cn(iconOnlySizeStyles[size], circular ? "rounded-full" : "rounded-lg")
          : cn(sizeStyles[size], circular ? "rounded-full" : "rounded-lg"),
        className
      )}
    >
      {icon}
      {label && <span>{label}</span>}
    </button>
  )
}

// Call Button - Prominent phone action
interface CallButtonProps {
  onClick?: () => void
  className?: string
  size?: "sm" | "md" | "lg"
}

export function CallButton({ onClick, className, size = "md" }: CallButtonProps) {
  const sizeConfig = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  }

  const iconSize = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6",
  }

  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md hover:bg-primary/90 transition-all active:scale-95",
        sizeConfig[size],
        className
      )}
    >
      <svg
        className={iconSize[size]}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 16.92V19.92C22 20.48 21.78 21.02 21.38 21.43C20.99 21.83 20.45 22.07 19.89 22.08C16.44 22.45 13.11 21.88 10.11 20.5C7.34 19.24 4.97 17.31 3.22 14.88C1.7 11.77 1.13 8.3 1.58 4.91C1.59 4.35 1.83 3.81 2.23 3.42C2.64 3.02 3.18 2.8 3.74 2.8H6.74C7.73 2.79 8.57 3.5 8.74 4.47C8.89 5.36 9.13 6.23 9.46 7.07C9.73 7.75 9.55 8.52 9.02 9L7.75 10.27C9.31 13.06 11.61 15.36 14.4 16.92L15.67 15.65C16.15 15.12 16.92 14.94 17.6 15.21C18.44 15.54 19.31 15.78 20.2 15.93C21.18 16.1 21.99 16.96 21.98 17.95L22 16.92Z" />
      </svg>
    </button>
  )
}

// Quick Menu for card actions
interface QuickMenuProps {
  items: {
    label: string
    icon?: React.ReactNode
    onClick?: () => void
    destructive?: boolean
  }[]
  className?: string
}

export function QuickMenu({ items, className }: QuickMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className={cn("h-8 w-8", className)}>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {items.map((item, index) => (
          <DropdownMenuItem
            key={index}
            onClick={item.onClick}
            className={cn(
              "gap-2",
              item.destructive && "text-destructive focus:text-destructive"
            )}
          >
            {item.icon}
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// Stat Card for KPIs
interface StatCardProps {
  icon: React.ReactNode
  label: string
  value: string | number
  trend?: string
  trendDirection?: "up" | "down" | "neutral"
  variant?: "default" | "warning" | "success" | "info"
  className?: string
  onClick?: () => void
}

const statVariants = {
  default: {
    bg: "bg-secondary/50",
    iconBg: "bg-muted",
    iconColor: "text-muted-foreground",
  },
  warning: {
    bg: "bg-[#FEF3C7]/50",
    iconBg: "bg-[#FEF3C7]",
    iconColor: "text-[#92400E]",
  },
  success: {
    bg: "bg-[#D1FAE5]/50",
    iconBg: "bg-[#D1FAE5]",
    iconColor: "text-[#065F46]",
  },
  info: {
    bg: "bg-[#DBEAFE]/50",
    iconBg: "bg-[#DBEAFE]",
    iconColor: "text-[#1E40AF]",
  },
}

export function StatCard({
  icon,
  label,
  value,
  trend,
  trendDirection = "neutral",
  variant = "default",
  className,
  onClick,
}: StatCardProps) {
  const styles = statVariants[variant]
  
  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-xl border border-border bg-card p-5 transition-all",
        onClick && "cursor-pointer hover:shadow-md hover:border-primary/30",
        className
      )}
    >
      <div className="flex items-center gap-4">
        <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl", styles.iconBg)}>
          <div className={styles.iconColor}>{icon}</div>
        </div>
        <div className="flex-1">
          <p className="text-3xl font-bold text-foreground tracking-tight">{value}</p>
          <p className="text-sm text-muted-foreground">{label}</p>
        </div>
        {trend && (
          <div
            className={cn(
              "text-xs font-medium px-2 py-1 rounded-full",
              trendDirection === "up" && "bg-[#D1FAE5] text-[#065F46]",
              trendDirection === "down" && "bg-[#FEE2E2] text-[#991B1B]",
              trendDirection === "neutral" && "bg-secondary text-muted-foreground"
            )}
          >
            {trend}
          </div>
        )}
      </div>
    </div>
  )
}

// Metric Panel - Command center style metrics display
interface MetricPanelProps {
  metrics: {
    label: string
    value: string | number
    change?: string
    changeType?: "positive" | "negative" | "neutral"
  }[]
  className?: string
}

export function MetricPanel({ metrics, className }: MetricPanelProps) {
  return (
    <div className={cn("rounded-xl border border-border bg-card overflow-hidden", className)}>
      <div className="grid divide-x divide-border" style={{ gridTemplateColumns: `repeat(${metrics.length}, minmax(0, 1fr))` }}>
        {metrics.map((metric, index) => (
          <div key={index} className="p-4 text-center">
            <p className="text-2xl font-bold text-foreground tracking-tight">{metric.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{metric.label}</p>
            {metric.change && (
              <span className={cn(
                "inline-block text-[10px] font-medium mt-1 px-1.5 py-0.5 rounded",
                metric.changeType === "positive" && "bg-[#D1FAE5] text-[#065F46]",
                metric.changeType === "negative" && "bg-[#FEE2E2] text-[#991B1B]",
                metric.changeType === "neutral" && "bg-secondary text-muted-foreground"
              )}>
                {metric.change}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// Alert Banner - System-wide notifications
interface AlertBannerProps {
  type: "info" | "warning" | "error" | "success"
  title: string
  message?: string
  action?: {
    label: string
    onClick: () => void
  }
  onDismiss?: () => void
  className?: string
}

export function AlertBanner({ type, title, message, action, onDismiss, className }: AlertBannerProps) {
  const config = {
    info: {
      bg: "bg-[#DBEAFE]",
      border: "border-[#3B82F6]/30",
      text: "text-[#1E40AF]",
      icon: "bg-[#3B82F6]",
    },
    warning: {
      bg: "bg-[#FEF3C7]",
      border: "border-[#F59E0B]/30",
      text: "text-[#92400E]",
      icon: "bg-[#F59E0B]",
    },
    error: {
      bg: "bg-[#FEE2E2]",
      border: "border-[#EF4444]/30",
      text: "text-[#991B1B]",
      icon: "bg-[#EF4444]",
    },
    success: {
      bg: "bg-[#D1FAE5]",
      border: "border-[#10B981]/30",
      text: "text-[#065F46]",
      icon: "bg-[#10B981]",
    },
  }[type]

  return (
    <div className={cn(
      "flex items-center gap-3 rounded-lg border px-4 py-3",
      config.bg,
      config.border,
      className
    )}>
      <div className={cn("h-2 w-2 rounded-full shrink-0", config.icon)} />
      <div className="flex-1 min-w-0">
        <p className={cn("text-sm font-medium", config.text)}>{title}</p>
        {message && <p className={cn("text-xs opacity-80", config.text)}>{message}</p>}
      </div>
      {action && (
        <Button
          variant="outline"
          size="sm"
          onClick={action.onClick}
          className={cn("shrink-0 text-xs", config.text)}
        >
          {action.label}
        </Button>
      )}
      {onDismiss && (
        <button
          onClick={onDismiss}
          className={cn("shrink-0 p-1 rounded hover:bg-black/5 transition-colors", config.text)}
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  )
}

// Timeline Item - For activity logs
interface TimelineItemProps {
  time: string
  title: string
  description?: string
  icon?: React.ReactNode
  status?: "success" | "warning" | "error" | "info" | "default"
  className?: string
}

export function TimelineItem({ time, title, description, icon, status = "default", className }: TimelineItemProps) {
  const dotColors = {
    success: "bg-[#10B981]",
    warning: "bg-[#F59E0B]",
    error: "bg-[#EF4444]",
    info: "bg-[#3B82F6]",
    default: "bg-muted-foreground",
  }

  return (
    <div className={cn("relative flex gap-4 pb-6 last:pb-0", className)}>
      {/* Line */}
      <div className="absolute left-[11px] top-6 bottom-0 w-px bg-border last:hidden" />
      
      {/* Dot/Icon */}
      <div className={cn(
        "relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
        icon ? "bg-muted" : dotColors[status]
      )}>
        {icon || <span className="h-2 w-2 rounded-full bg-white" />}
      </div>
      
      {/* Content */}
      <div className="flex-1 min-w-0 pt-0.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">{title}</p>
          <span className="text-[10px] text-muted-foreground shrink-0">{time}</span>
        </div>
        {description && (
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        )}
      </div>
    </div>
  )
}

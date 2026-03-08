"use client"

import { cn } from "@/lib/utils"
import { Clock, MessageSquare, CheckCircle2, AlertTriangle, XCircle, Truck, Radio, Shield } from "lucide-react"

type StatusType = 
  | "pending" 
  | "replied" 
  | "booked" 
  | "risk" 
  | "delayed" 
  | "in-transit"
  | "delivered"
  | "available"
  | "at-pickup"
  | "loaded"
  | "document-received"
  | "verified"
  | "expired"

interface StatusPillProps {
  status: StatusType
  className?: string
  showIcon?: boolean
  size?: "sm" | "md" | "lg"
  pulse?: boolean
}

const statusConfig: Record<StatusType, {
  label: string
  icon: React.ElementType
  bg: string
  text: string
  border: string
}> = {
  pending: {
    label: "Pending",
    icon: Clock,
    bg: "bg-[#FEF3C7]",
    text: "text-[#92400E]",
    border: "border-[#F59E0B]/30",
  },
  replied: {
    label: "Broker Replied",
    icon: MessageSquare,
    bg: "bg-[#DBEAFE]",
    text: "text-[#1E40AF]",
    border: "border-[#3B82F6]/30",
  },
  booked: {
    label: "Booked",
    icon: CheckCircle2,
    bg: "bg-[#D1FAE5]",
    text: "text-[#065F46]",
    border: "border-[#10B981]/30",
  },
  risk: {
    label: "At Risk",
    icon: AlertTriangle,
    bg: "bg-[#FEE2E2]",
    text: "text-[#991B1B]",
    border: "border-[#EF4444]/30",
  },
  delayed: {
    label: "Delayed",
    icon: AlertTriangle,
    bg: "bg-[#FEF3C7]",
    text: "text-[#92400E]",
    border: "border-[#F59E0B]/30",
  },
  "in-transit": {
    label: "In Transit",
    icon: Truck,
    bg: "bg-[#DBEAFE]",
    text: "text-[#1E40AF]",
    border: "border-[#3B82F6]/30",
  },
  delivered: {
    label: "Delivered",
    icon: CheckCircle2,
    bg: "bg-[#D1FAE5]",
    text: "text-[#065F46]",
    border: "border-[#10B981]/30",
  },
  available: {
    label: "Available",
    icon: Radio,
    bg: "bg-[#D1FAE5]",
    text: "text-[#065F46]",
    border: "border-[#10B981]/30",
  },
  "at-pickup": {
    label: "At Pickup",
    icon: Clock,
    bg: "bg-[#FEF3C7]",
    text: "text-[#92400E]",
    border: "border-[#F59E0B]/30",
  },
  loaded: {
    label: "Loaded",
    icon: Truck,
    bg: "bg-[#DBEAFE]",
    text: "text-[#1E40AF]",
    border: "border-[#3B82F6]/30",
  },
  "document-received": {
    label: "Document Received",
    icon: CheckCircle2,
    bg: "bg-[#D1FAE5]",
    text: "text-[#065F46]",
    border: "border-[#10B981]/30",
  },
  verified: {
    label: "Verified",
    icon: Shield,
    bg: "bg-[#D1FAE5]",
    text: "text-[#065F46]",
    border: "border-[#10B981]/30",
  },
  expired: {
    label: "Expired",
    icon: XCircle,
    bg: "bg-[#FEE2E2]",
    text: "text-[#991B1B]",
    border: "border-[#EF4444]/30",
  },
}

const sizeConfig = {
  sm: "px-2 py-0.5 text-[10px] gap-1",
  md: "px-2.5 py-1 text-xs gap-1.5",
  lg: "px-3 py-1.5 text-sm gap-2",
}

const iconSizeConfig = {
  sm: "h-3 w-3",
  md: "h-3.5 w-3.5",
  lg: "h-4 w-4",
}

export function StatusPill({ status, className, showIcon = true, size = "md", pulse = false }: StatusPillProps) {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-full border transition-all",
        config.bg,
        config.text,
        config.border,
        sizeConfig[size],
        className
      )}
    >
      {showIcon && (
        <Icon className={cn(iconSizeConfig[size], pulse && "animate-pulse")} />
      )}
      <span className="leading-none">{config.label}</span>
    </span>
  )
}

// Strength indicator specifically for loads
interface StrengthPillProps {
  strength: "Strong" | "Medium" | "Weak"
  className?: string
}

export function StrengthPill({ strength, className }: StrengthPillProps) {
  const config = {
    Strong: {
      bg: "bg-[#D1FAE5]",
      text: "text-[#065F46]",
      border: "border-[#10B981]/30",
      dot: "bg-[#10B981]",
    },
    Medium: {
      bg: "bg-[#FEF3C7]",
      text: "text-[#92400E]",
      border: "border-[#F59E0B]/30",
      dot: "bg-[#F59E0B]",
    },
    Weak: {
      bg: "bg-[#FEE2E2]",
      text: "text-[#991B1B]",
      border: "border-[#EF4444]/30",
      dot: "bg-[#EF4444]",
    },
  }[strength]

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full border",
        config.bg,
        config.text,
        config.border,
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", config.dot)} />
      {strength}
    </span>
  )
}

// Priority level indicator for dispatch operations
interface PriorityIndicatorProps {
  level: "critical" | "high" | "medium" | "low"
  label?: boolean
  className?: string
}

export function PriorityIndicator({ level, label = true, className }: PriorityIndicatorProps) {
  const config = {
    critical: {
      bg: "bg-[#FEE2E2]",
      text: "text-[#991B1B]",
      border: "border-[#EF4444]/40",
      indicator: "bg-[#EF4444]",
      labelText: "Critical",
    },
    high: {
      bg: "bg-[#FEF3C7]",
      text: "text-[#92400E]",
      border: "border-[#F59E0B]/40",
      indicator: "bg-[#F59E0B]",
      labelText: "High",
    },
    medium: {
      bg: "bg-[#DBEAFE]",
      text: "text-[#1E40AF]",
      border: "border-[#3B82F6]/40",
      indicator: "bg-[#3B82F6]",
      labelText: "Medium",
    },
    low: {
      bg: "bg-secondary",
      text: "text-muted-foreground",
      border: "border-border",
      indicator: "bg-muted-foreground",
      labelText: "Low",
    },
  }[level]

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded border",
        config.bg,
        config.text,
        config.border,
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full animate-pulse", config.indicator)} />
      {label && config.labelText}
    </span>
  )
}

// Live system status indicator
interface SystemStatusProps {
  status: "operational" | "degraded" | "outage" | "maintenance"
  className?: string
}

export function SystemStatus({ status, className }: SystemStatusProps) {
  const config = {
    operational: {
      bg: "bg-[#D1FAE5]",
      text: "text-[#065F46]",
      dot: "bg-[#10B981]",
      label: "Operational",
      pulse: true,
    },
    degraded: {
      bg: "bg-[#FEF3C7]",
      text: "text-[#92400E]",
      dot: "bg-[#F59E0B]",
      label: "Degraded",
      pulse: true,
    },
    outage: {
      bg: "bg-[#FEE2E2]",
      text: "text-[#991B1B]",
      dot: "bg-[#EF4444]",
      label: "Outage",
      pulse: false,
    },
    maintenance: {
      bg: "bg-[#DBEAFE]",
      text: "text-[#1E40AF]",
      dot: "bg-[#3B82F6]",
      label: "Maintenance",
      pulse: false,
    },
  }[status]

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg",
        config.bg,
        config.text,
        className
      )}
    >
      <span className="relative flex h-2 w-2">
        {config.pulse && (
          <span className={cn("absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping", config.dot)} />
        )}
        <span className={cn("relative inline-flex h-2 w-2 rounded-full", config.dot)} />
      </span>
      {config.label}
    </span>
  )
}

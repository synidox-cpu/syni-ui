"use client"

import { cn } from "@/lib/utils"
import { DollarSign, Truck, Clock, MapPin, Calendar, Star, ArrowRight, Thermometer } from "lucide-react"
import { RouteIcon } from "./icons"

interface DataChipProps {
  children: React.ReactNode
  icon?: React.ReactNode
  variant?: "default" | "primary" | "success" | "warning" | "info" | "muted"
  className?: string
}

const variantStyles = {
  default: "bg-secondary/80 text-secondary-foreground border-border",
  primary: "bg-primary/10 text-primary border-primary/20",
  success: "bg-[#D1FAE5] text-[#065F46] border-[#10B981]/20",
  warning: "bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]/20",
  info: "bg-[#DBEAFE] text-[#1E40AF] border-[#3B82F6]/20",
  muted: "bg-muted text-muted-foreground border-transparent",
}

export function DataChip({ children, icon, variant = "default", className }: DataChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-1 text-xs font-medium rounded-md border transition-colors",
        variantStyles[variant],
        className
      )}
    >
      {icon}
      {children}
    </span>
  )
}

// Specialized chips for common logistics data

interface RpmChipProps {
  value: number
  className?: string
}

export function RpmChip({ value, className }: RpmChipProps) {
  return (
    <DataChip
      variant="success"
      icon={<DollarSign className="h-3 w-3" />}
      className={cn("font-semibold", className)}
    >
      {value.toFixed(2)}/mi
    </DataChip>
  )
}

interface EquipmentChipProps {
  type: "Dry Van" | "Reefer" | "Flatbed" | "Step Deck" | "Conestoga" | string
  className?: string
}

export function EquipmentChip({ type, className }: EquipmentChipProps) {
  const isReefer = type.toLowerCase() === "reefer"
  return (
    <DataChip
      variant={isReefer ? "info" : "default"}
      icon={isReefer ? <Thermometer className="h-3 w-3" /> : <Truck className="h-3 w-3" />}
      className={cn("uppercase tracking-wide", className)}
    >
      {type}
    </DataChip>
  )
}

interface TimeChipProps {
  time: string
  date?: string
  className?: string
}

export function TimeChip({ time, date, className }: TimeChipProps) {
  return (
    <DataChip
      variant="muted"
      icon={<Clock className="h-3 w-3" />}
      className={className}
    >
      {date && <span className="opacity-70">{date}</span>}
      {date && time && <span className="opacity-50 mx-0.5">·</span>}
      {time}
    </DataChip>
  )
}

interface RouteChipProps {
  origin: string
  destination: string
  className?: string
  compact?: boolean
}

export function RouteChip({ origin, destination, className, compact = false }: RouteChipProps) {
  if (compact) {
    return (
      <DataChip
        variant="default"
        icon={<MapPin className="h-3 w-3" />}
        className={className}
      >
        <span className="truncate max-w-[60px]">{origin.split(",")[0]}</span>
        <ArrowRight className="h-2.5 w-2.5 opacity-50" />
        <span className="truncate max-w-[60px]">{destination.split(",")[0]}</span>
      </DataChip>
    )
  }

  return (
    <div className={cn("flex items-center gap-2 text-sm", className)}>
      <RouteIcon size={18} className="text-primary shrink-0" />
      <span className="font-semibold text-foreground">{origin}</span>
      <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
      <span className="font-semibold text-foreground">{destination}</span>
    </div>
  )
}

interface DateChipProps {
  date: string
  className?: string
}

export function DateChip({ date, className }: DateChipProps) {
  return (
    <DataChip
      variant="muted"
      icon={<Calendar className="h-3 w-3" />}
      className={className}
    >
      {date}
    </DataChip>
  )
}

interface RatingChipProps {
  rating: number
  className?: string
}

export function RatingChip({ rating, className }: RatingChipProps) {
  const variant = rating >= 4 ? "success" : rating >= 3 ? "warning" : "default"
  return (
    <DataChip
      variant={variant}
      icon={<Star className="h-3 w-3 fill-current" />}
      className={className}
    >
      {rating.toFixed(1)}
    </DataChip>
  )
}

interface TotalChipProps {
  amount: number
  className?: string
}

export function TotalChip({ amount, className }: TotalChipProps) {
  return (
    <DataChip
      variant="primary"
      icon={<DollarSign className="h-3 w-3" />}
      className={cn("font-semibold", className)}
    >
      {amount.toLocaleString()} total
    </DataChip>
  )
}

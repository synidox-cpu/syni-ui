"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { ChevronDown, Eye, Phone, User, FileText, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { RouteChip, RpmChip, EquipmentChip, TimeChip, RatingChip, TotalChip } from "./data-chip"
import { StrengthPill, StatusPill } from "./status-pill"
import { CallButton, QuickMenu } from "./control-panel"
import { ProfitIcon } from "./icons"

export interface LoadData {
  id: string
  origin: string
  destination: string
  broker: string
  brokerRating: number
  ratePerMile: number
  totalAmount: number
  pickupDate: string
  pickupTime: string
  equipment: string
  estimatedProfit: number
  status: "pending" | "replied" | "booked"
  strength: "Strong" | "Medium" | "Weak"
  profitBreakdown: {
    revenue: number
    fuel: number
    driver: number
    other: number
    profit: number
  }
}

interface LoadCardProps {
  load: LoadData
  className?: string
  onViewDetails?: () => void
  onCallBroker?: () => void
  onAssignDriver?: () => void
  onViewDocuments?: () => void
}

export function LoadCard({
  load,
  className,
  onViewDetails,
  onCallBroker,
  onAssignDriver,
  onViewDocuments,
}: LoadCardProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div
      className={cn(
        "group relative rounded-xl border border-border bg-card transition-all hover:shadow-lg hover:border-primary/30",
        "before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:rounded-l-xl",
        load.status === "pending" && "before:bg-[#F59E0B]",
        load.status === "replied" && "before:bg-[#3B82F6]",
        load.status === "booked" && "before:bg-[#10B981]",
        className
      )}
    >
      {/* Header */}
      <div className="px-4 pt-4 pb-3">
        <div className="flex items-start justify-between gap-3 mb-3">
          <RouteChip origin={load.origin} destination={load.destination} />
          <StrengthPill strength={load.strength} />
        </div>

        {/* Broker Info */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">{load.broker}</span>
            <RatingChip rating={load.brokerRating} />
          </div>
          <CallButton size="sm" onClick={onCallBroker} />
        </div>

        {/* Key Metrics */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <RpmChip value={load.ratePerMile} />
          <TotalChip amount={load.totalAmount} />
        </div>

        {/* Secondary Data Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <TimeChip date={load.pickupDate} time={load.pickupTime} />
          <EquipmentChip type={load.equipment} />
        </div>
      </div>

      {/* Profit Breakdown Collapsible */}
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <div className="border-t border-border">
          <CollapsibleTrigger asChild>
            <button className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-2">
                <ProfitIcon size={18} className="text-primary" />
                <span className="text-sm font-medium text-foreground">Profit Breakdown</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-success">
                  ${load.estimatedProfit.toLocaleString()} est.
                </span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 text-muted-foreground transition-transform",
                    isOpen && "rotate-180"
                  )}
                />
              </div>
            </button>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="px-4 pb-4">
              <div className="rounded-lg bg-muted/50 p-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Revenue</span>
                  <span className="font-medium text-foreground">
                    ${load.profitBreakdown.revenue.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Fuel</span>
                  <span className="text-destructive">
                    -${load.profitBreakdown.fuel.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Driver Pay</span>
                  <span className="text-destructive">
                    -${load.profitBreakdown.driver.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Other</span>
                  <span className="text-destructive">
                    -${load.profitBreakdown.other.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-semibold pt-2 border-t border-border">
                  <span className="text-foreground">Net Profit</span>
                  <span className="text-success">
                    ${load.profitBreakdown.profit.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </CollapsibleContent>
        </div>
      </Collapsible>

      {/* Actions */}
      <div className="border-t border-border px-4 py-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity bg-muted/30">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 gap-1.5"
          onClick={onViewDetails}
        >
          <Eye className="h-3.5 w-3.5" />
          Details
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex-1 gap-1.5"
          onClick={onCallBroker}
        >
          <Phone className="h-3.5 w-3.5" />
          Broker
        </Button>
        <QuickMenu
          items={[
            {
              label: "Assign Driver",
              icon: <User className="h-4 w-4" />,
              onClick: onAssignDriver,
            },
            {
              label: "View Documents",
              icon: <FileText className="h-4 w-4" />,
              onClick: onViewDocuments,
            },
          ]}
        />
      </div>
    </div>
  )
}

// Compact load row for table view
interface LoadRowProps {
  load: LoadData
  className?: string
  onViewDetails?: () => void
}

export function LoadRow({ load, className, onViewDetails }: LoadRowProps) {
  return (
    <tr
      onClick={onViewDetails}
      className={cn(
        "border-b border-border hover:bg-muted/50 cursor-pointer transition-colors",
        className
      )}
    >
      <td className="p-4">
        <RouteChip origin={load.origin} destination={load.destination} compact />
      </td>
      <td className="p-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-foreground">{load.broker}</span>
          <RatingChip rating={load.brokerRating} />
        </div>
      </td>
      <td className="p-4">
        <div className="flex items-center gap-2">
          <RpmChip value={load.ratePerMile} />
          <span className="text-sm text-muted-foreground">
            ${load.totalAmount.toLocaleString()}
          </span>
        </div>
      </td>
      <td className="p-4">
        <EquipmentChip type={load.equipment} />
      </td>
      <td className="p-4">
        <TimeChip date={load.pickupDate} time={load.pickupTime} />
      </td>
      <td className="p-4">
        <StatusPill status={load.status} size="sm" />
      </td>
      <td className="p-4">
        <span className="font-semibold text-success">
          ${load.estimatedProfit.toLocaleString()}
        </span>
      </td>
      <td className="p-4">
        <QuickMenu
          items={[
            { label: "View Details", icon: <Eye className="h-4 w-4" /> },
            { label: "Call Broker", icon: <Phone className="h-4 w-4" /> },
            { label: "Assign Driver", icon: <User className="h-4 w-4" /> },
          ]}
        />
      </td>
    </tr>
  )
}

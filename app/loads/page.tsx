"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Clock,
  MessageSquare,
  CheckCircle2,
  Search,
  Filter,
  LayoutGrid,
  List,
  Plus,
  Download,
} from "lucide-react"
import { LoadsIcon } from "@/components/syni/icons"
import { LoadCard, LoadRow, type LoadData } from "@/components/syni/load-card"
import { StatusPill } from "@/components/syni/status-pill"
import { 
  StatCard,
  ControlPanel,
  ControlPanelHeader,
  ControlPanelContent,
} from "@/components/syni/control-panel"

const loads: LoadData[] = [
  {
    id: "1",
    origin: "Nashville, TN",
    destination: "Indianapolis, IN",
    broker: "Coyote Logistics",
    brokerRating: 2.9,
    ratePerMile: 3.38,
    totalAmount: 2680,
    pickupDate: "Feb 19, 2026",
    pickupTime: "11:34",
    equipment: "Dry Van",
    estimatedProfit: 1280,
    status: "pending",
    strength: "Strong",
    profitBreakdown: {
      revenue: 2680,
      fuel: 680,
      driver: 560,
      other: 160,
      profit: 1280,
    },
  },
  {
    id: "2",
    origin: "Baltimore, MD",
    destination: "Indianapolis, IN",
    broker: "J.B. Hunt",
    brokerRating: 3.8,
    ratePerMile: 3.51,
    totalAmount: 5079,
    pickupDate: "Feb 13, 2026",
    pickupTime: "20:34",
    equipment: "Reefer",
    estimatedProfit: 2462,
    status: "booked",
    strength: "Strong",
    profitBreakdown: {
      revenue: 5079,
      fuel: 1290,
      driver: 1050,
      other: 277,
      profit: 2462,
    },
  },
  {
    id: "3",
    origin: "Boston, MA",
    destination: "Denver, CO",
    broker: "Saia Inc.",
    brokerRating: 4.9,
    ratePerMile: 3.94,
    totalAmount: 2616,
    pickupDate: "Feb 22, 2026",
    pickupTime: "02:34",
    equipment: "Flatbed",
    estimatedProfit: 1321,
    status: "booked",
    strength: "Strong",
    profitBreakdown: {
      revenue: 2616,
      fuel: 650,
      driver: 490,
      other: 155,
      profit: 1321,
    },
  },
]

export default function LoadsPage() {
  const [view, setView] = useState<"board" | "table">("board")
  const [activeTab, setActiveTab] = useState("all")

  const pendingLoads = loads.filter((l) => l.status === "pending")
  const repliedLoads = loads.filter((l) => l.status === "replied")
  const bookedLoads = loads.filter((l) => l.status === "booked")

  const filteredLoads = activeTab === "all" 
    ? loads 
    : loads.filter(l => l.status === activeTab)

  return (
    <DashboardLayout
      title="Loads Management"
      subtitle="Track status of all contacted loads"
    >
      <div className="p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard
            icon={<Clock className="h-6 w-6" />}
            label="Pending"
            value={pendingLoads.length}
            variant="warning"
            onClick={() => setActiveTab("pending")}
          />
          <StatCard
            icon={<MessageSquare className="h-6 w-6" />}
            label="Broker Replied"
            value={repliedLoads.length}
            variant="info"
            onClick={() => setActiveTab("replied")}
          />
          <StatCard
            icon={<CheckCircle2 className="h-6 w-6" />}
            label="Booked"
            value={bookedLoads.length}
            variant="success"
            onClick={() => setActiveTab("booked")}
          />
        </div>

        {/* Filters and Controls */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search loads..."
                className="pl-10 bg-card border-border"
              />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-36 bg-card border-border">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Equipment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="dry-van">Dry Van</SelectItem>
                <SelectItem value="reefer">Reefer</SelectItem>
                <SelectItem value="flatbed">Flatbed</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="best-margin">
              <SelectTrigger className="w-40 bg-card border-border">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="best-margin">Best Margin</SelectItem>
                <SelectItem value="highest-rate">Highest Rate</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="pickup-time">Pickup Time</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              Add Load
            </Button>
            <Tabs value={view} onValueChange={(v) => setView(v as "board" | "table")}>
              <TabsList className="bg-card border border-border">
                <TabsTrigger value="board" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <LayoutGrid className="h-4 w-4" />
                  Board
                </TabsTrigger>
                <TabsTrigger value="table" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <List className="h-4 w-4" />
                  Table
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Status Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-card border border-border p-1">
            <TabsTrigger value="all" className="gap-2 data-[state=active]:bg-secondary">
              All
              <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded-full">{loads.length}</span>
            </TabsTrigger>
            <TabsTrigger value="pending" className="gap-2 data-[state=active]:bg-secondary">
              <StatusPill status="pending" showIcon={false} size="sm" />
              <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded-full">{pendingLoads.length}</span>
            </TabsTrigger>
            <TabsTrigger value="replied" className="gap-2 data-[state=active]:bg-secondary">
              <StatusPill status="replied" showIcon={false} size="sm" />
              <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded-full">{repliedLoads.length}</span>
            </TabsTrigger>
            <TabsTrigger value="booked" className="gap-2 data-[state=active]:bg-secondary">
              <StatusPill status="booked" showIcon={false} size="sm" />
              <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded-full">{bookedLoads.length}</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Board View */}
        {view === "board" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Pending Column */}
            <ControlPanel>
              <ControlPanelHeader
                title="Pending"
                icon={<Clock className="h-5 w-5 text-[#F59E0B]" />}
                badge={
                  <span className="text-xs font-medium bg-[#FEF3C7] text-[#92400E] px-2 py-0.5 rounded-full">
                    {pendingLoads.length}
                  </span>
                }
              />
              <ControlPanelContent noPadding>
                <ScrollArea className="h-[calc(100vh-420px)]">
                  <div className="p-4 space-y-4">
                    {pendingLoads.map((load) => (
                      <LoadCard key={load.id} load={load} />
                    ))}
                    {pendingLoads.length === 0 && (
                      <div className="text-center py-12 text-muted-foreground">
                        <LoadsIcon size={32} className="mx-auto mb-3 opacity-30" />
                        <p className="text-sm">No pending loads</p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </ControlPanelContent>
            </ControlPanel>

            {/* Replied Column */}
            <ControlPanel>
              <ControlPanelHeader
                title="Broker Replied"
                icon={<MessageSquare className="h-5 w-5 text-[#3B82F6]" />}
                badge={
                  <span className="text-xs font-medium bg-[#DBEAFE] text-[#1E40AF] px-2 py-0.5 rounded-full">
                    {repliedLoads.length}
                  </span>
                }
              />
              <ControlPanelContent noPadding>
                <ScrollArea className="h-[calc(100vh-420px)]">
                  <div className="p-4 space-y-4">
                    {repliedLoads.map((load) => (
                      <LoadCard key={load.id} load={load} />
                    ))}
                    {repliedLoads.length === 0 && (
                      <div className="text-center py-12 text-muted-foreground">
                        <MessageSquare className="h-8 w-8 mx-auto mb-3 opacity-30" />
                        <p className="text-sm">No broker replies</p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </ControlPanelContent>
            </ControlPanel>

            {/* Booked Column */}
            <ControlPanel>
              <ControlPanelHeader
                title="Booked"
                icon={<CheckCircle2 className="h-5 w-5 text-[#10B981]" />}
                badge={
                  <span className="text-xs font-medium bg-[#D1FAE5] text-[#065F46] px-2 py-0.5 rounded-full">
                    {bookedLoads.length}
                  </span>
                }
              />
              <ControlPanelContent noPadding>
                <ScrollArea className="h-[calc(100vh-420px)]">
                  <div className="p-4 space-y-4">
                    {bookedLoads.map((load) => (
                      <LoadCard key={load.id} load={load} />
                    ))}
                    {bookedLoads.length === 0 && (
                      <div className="text-center py-12 text-muted-foreground">
                        <CheckCircle2 className="h-8 w-8 mx-auto mb-3 opacity-30" />
                        <p className="text-sm">No booked loads</p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </ControlPanelContent>
            </ControlPanel>
          </div>
        )}

        {/* Table View */}
        {view === "table" && (
          <ControlPanel>
            <ControlPanelContent noPadding>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      <th className="text-left p-4 font-medium text-muted-foreground text-sm">Route</th>
                      <th className="text-left p-4 font-medium text-muted-foreground text-sm">Broker</th>
                      <th className="text-left p-4 font-medium text-muted-foreground text-sm">Rate</th>
                      <th className="text-left p-4 font-medium text-muted-foreground text-sm">Equipment</th>
                      <th className="text-left p-4 font-medium text-muted-foreground text-sm">Pickup</th>
                      <th className="text-left p-4 font-medium text-muted-foreground text-sm">Status</th>
                      <th className="text-left p-4 font-medium text-muted-foreground text-sm">Profit</th>
                      <th className="text-left p-4 font-medium text-muted-foreground text-sm"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLoads.map((load) => (
                      <LoadRow key={load.id} load={load} />
                    ))}
                  </tbody>
                </table>
              </div>
            </ControlPanelContent>
          </ControlPanel>
        )}
      </div>
    </DashboardLayout>
  )
}

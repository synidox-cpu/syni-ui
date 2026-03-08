"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import {
  Truck,
  Search,
  Send,
  Paperclip,
  Image as ImageIcon,
  FileText,
  MapPin,
  Clock,
  Navigation,
  AlertTriangle,
  CheckCircle2,
  Phone,
  Package,
  X,
  Camera,
  Radio,
} from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { DriversIcon, LiveIndicator } from "@/components/syni/icons"
import { StatusPill } from "@/components/syni/status-pill"
import { DataChip, EquipmentChip, RouteChip } from "@/components/syni/data-chip"
import {
  ControlPanel,
  ControlPanelHeader,
  ControlPanelContent,
  StatCard,
  CallButton,
  QuickMenu,
  ActionButton,
} from "@/components/syni/control-panel"
import { ConversationItem } from "@/components/syni/chat"

interface Driver {
  id: string
  name: string
  initials: string
  truckNumber: string
  trailerType: string
  currentRoute?: string
  status: "at-pickup" | "loaded" | "in-transit" | "delayed" | "delivered" | "available"
  eta?: string
  lastMessage: string
  lastMessageTime: string
  unread?: number
  phone: string
}

const drivers: Driver[] = [
  {
    id: "1",
    name: "Mike Johnson",
    initials: "MJ",
    truckNumber: "TRK-2847",
    trailerType: "Reefer",
    currentRoute: "Baltimore, MD → Indianapolis, IN",
    status: "in-transit",
    eta: "4h 23m",
    lastMessage: "Just passed Columbus, running on schedule",
    lastMessageTime: "25 min ago",
    unread: 2,
    phone: "(555) 111-2222",
  },
  {
    id: "2",
    name: "Sarah Williams",
    initials: "SW",
    truckNumber: "TRK-3192",
    trailerType: "Dry Van",
    currentRoute: "Nashville, TN → Indianapolis, IN",
    status: "at-pickup",
    lastMessage: "Waiting at dock, should be loaded in 30 min",
    lastMessageTime: "1h ago",
    phone: "(555) 222-3333",
  },
  {
    id: "3",
    name: "David Chen",
    initials: "DC",
    truckNumber: "TRK-1856",
    trailerType: "Flatbed",
    currentRoute: "Boston, MA → Denver, CO",
    status: "delayed",
    eta: "Delayed 2h",
    lastMessage: "Traffic jam on I-70, will update when moving",
    lastMessageTime: "45 min ago",
    unread: 1,
    phone: "(555) 333-4444",
  },
  {
    id: "4",
    name: "Emma Rodriguez",
    initials: "ER",
    truckNumber: "TRK-4521",
    trailerType: "Reefer",
    currentRoute: "Chicago, IL → Atlanta, GA",
    status: "loaded",
    eta: "12h 15m",
    lastMessage: "Loaded and ready to roll",
    lastMessageTime: "2h ago",
    phone: "(555) 444-5555",
  },
  {
    id: "5",
    name: "James Wilson",
    initials: "JW",
    truckNumber: "TRK-2103",
    trailerType: "Dry Van",
    status: "available",
    lastMessage: "Delivery complete, available for next load",
    lastMessageTime: "3h ago",
    phone: "(555) 555-6666",
  },
]

const messages = [
  {
    id: "1",
    sender: "driver",
    content: "Hey dispatch, just picked up the load. Everything looks good.",
    time: "10:30 AM",
  },
  {
    id: "2",
    sender: "dispatcher",
    content: "Great! Safe travels. Let me know when you pass Columbus.",
    time: "10:35 AM",
  },
  {
    id: "3",
    sender: "driver",
    content: "Will do. Any updates on the delivery window?",
    time: "10:40 AM",
  },
  {
    id: "4",
    sender: "dispatcher",
    content: "Receiver confirmed 3-5 PM delivery window. You should be right on time.",
    time: "10:45 AM",
  },
  {
    id: "5",
    sender: "driver",
    content: "Just passed Columbus, running on schedule",
    time: "2:15 PM",
    attachment: { type: "image", name: "highway_update.jpg" },
  },
  {
    id: "6",
    sender: "driver",
    content: "Traffic looks clear ahead",
    time: "2:16 PM",
  },
]

const sharedFiles = [
  { id: "1", name: "Load_Confirmation.pdf", type: "pdf", size: "43 KB" },
  { id: "2", name: "BOL_Baltimore_Indy.pdf", type: "pdf", size: "128 KB" },
  { id: "3", name: "pickup_photo.jpg", type: "image", size: "1.2 MB" },
]

const issueTypes = [
  { value: "breakdown", label: "Breakdown", icon: AlertTriangle, color: "text-[#991B1B]" },
  { value: "delay", label: "Delay", icon: Clock, color: "text-[#92400E]" },
  { value: "detention", label: "Detention", icon: Clock, color: "text-[#92400E]" },
  { value: "lumper", label: "Lumper Fee", icon: Package, color: "text-[#1E40AF]" },
  { value: "route", label: "Route Issue", icon: Navigation, color: "text-[#92400E]" },
  { value: "accident", label: "Accident/Urgent", icon: AlertTriangle, color: "text-[#991B1B]" },
]

export default function DriversPage() {
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(drivers[0])
  const [messageInput, setMessageInput] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredDrivers = drivers.filter(
    (d) => d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
           d.truckNumber.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const inTransitCount = drivers.filter(d => d.status === "in-transit").length
  const delayedCount = drivers.filter(d => d.status === "delayed").length
  const availableCount = drivers.filter(d => d.status === "available").length

  return (
    <DashboardLayout hideHeader>
      <div className="flex h-screen">
        {/* Driver List */}
        <div className="w-80 border-r border-border bg-card flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-2 mb-4">
              <DriversIcon size={24} className="text-primary" />
              <div>
                <h2 className="font-semibold text-foreground">Driver Hub</h2>
                <p className="text-xs text-muted-foreground">{drivers.length} active drivers</p>
              </div>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search drivers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background border-border"
              />
            </div>
          </div>

          {/* Quick Stats */}
          <div className="p-4 border-b border-border">
            <div className="grid grid-cols-3 gap-2">
              <div className="text-center p-2 rounded-lg bg-[#DBEAFE]">
                <p className="text-lg font-bold text-[#1E40AF]">{inTransitCount}</p>
                <p className="text-[10px] text-[#1E40AF]/70">In Transit</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-[#FEE2E2]">
                <p className="text-lg font-bold text-[#991B1B]">{delayedCount}</p>
                <p className="text-[10px] text-[#991B1B]/70">Delayed</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-[#D1FAE5]">
                <p className="text-lg font-bold text-[#065F46]">{availableCount}</p>
                <p className="text-[10px] text-[#065F46]/70">Available</p>
              </div>
            </div>
          </div>

          {/* Driver List */}
          <ScrollArea className="flex-1">
            <div className="p-2 space-y-1">
              {filteredDrivers.map((driver) => (
                <button
                  key={driver.id}
                  onClick={() => setSelectedDriver(driver)}
                  className={`w-full text-left p-3 rounded-lg transition-all ${
                    selectedDriver?.id === driver.id
                      ? "bg-primary/10 border border-primary/20"
                      : "hover:bg-muted/50 border border-transparent"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-secondary text-secondary-foreground text-sm font-medium">
                          {driver.initials}
                        </AvatarFallback>
                      </Avatar>
                      <LiveIndicator 
                        isLive={driver.status === "in-transit" || driver.status === "loaded"} 
                        className="absolute -bottom-0.5 -right-0.5 ring-2 ring-card"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-medium text-sm text-foreground truncate">
                          {driver.name}
                        </span>
                        {driver.unread && driver.unread > 0 && (
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                            {driver.unread}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <DataChip variant="muted">{driver.truckNumber}</DataChip>
                        <EquipmentChip type={driver.trailerType} />
                      </div>
                      <div className="flex items-center justify-between">
                        <StatusPill status={driver.status} size="sm" />
                        <span className="text-[10px] text-muted-foreground">{driver.lastMessageTime}</span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Main Chat Area */}
        {selectedDriver ? (
          <>
            <div className="flex-1 flex flex-col bg-background">
              {/* Chat Header */}
              <div className="flex items-center justify-between border-b border-border px-6 py-4 bg-card">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar className="h-11 w-11">
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {selectedDriver.initials}
                      </AvatarFallback>
                    </Avatar>
                    <LiveIndicator 
                      isLive={selectedDriver.status === "in-transit" || selectedDriver.status === "loaded"} 
                      className="absolute bottom-0 right-0 ring-2 ring-card"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-semibold text-foreground">{selectedDriver.name}</h2>
                      <StatusPill status={selectedDriver.status} size="sm" />
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <DataChip variant="muted">{selectedDriver.truckNumber}</DataChip>
                      {selectedDriver.currentRoute && (
                        <span className="text-xs text-muted-foreground">
                          {selectedDriver.currentRoute}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <CallButton size="md" />
                  <QuickMenu
                    items={[
                      { label: "View trip details", icon: <MapPin className="h-4 w-4" /> },
                      { label: "Share document", icon: <FileText className="h-4 w-4" /> },
                      { label: "Report issue", icon: <AlertTriangle className="h-4 w-4" /> },
                    ]}
                  />
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 px-6 py-4">
                <div className="space-y-4 max-w-2xl mx-auto">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === "dispatcher" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                          message.sender === "dispatcher"
                            ? "bg-primary text-primary-foreground rounded-br-md"
                            : "bg-card border border-border shadow-sm rounded-bl-md"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                        {message.attachment && (
                          <div className={`flex items-center gap-2 mt-2 p-2 rounded-lg ${
                            message.sender === "dispatcher" 
                              ? "bg-primary-foreground/10" 
                              : "bg-muted"
                          }`}>
                            {message.attachment.type === "image" ? (
                              <ImageIcon className="h-4 w-4" />
                            ) : (
                              <FileText className="h-4 w-4" />
                            )}
                            <span className="text-xs font-medium">{message.attachment.name}</span>
                          </div>
                        )}
                        <p className={`text-[10px] mt-1.5 ${
                          message.sender === "dispatcher" 
                            ? "text-primary-foreground/70" 
                            : "text-muted-foreground"
                        }`}>
                          {message.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              {/* Quick Actions */}
              <div className="px-6 py-3 border-t border-border bg-muted/30">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-medium text-muted-foreground">Quick:</span>
                  <Button variant="outline" size="sm" className="h-7 text-xs gap-1.5 border-border">
                    <CheckCircle2 className="h-3 w-3" />
                    Confirm ETA
                  </Button>
                  <Button variant="outline" size="sm" className="h-7 text-xs gap-1.5 border-border">
                    <Camera className="h-3 w-3" />
                    Request Photo
                  </Button>
                  <Button variant="outline" size="sm" className="h-7 text-xs gap-1.5 border-border">
                    <FileText className="h-3 w-3" />
                    Send BOL
                  </Button>
                  <Select>
                    <SelectTrigger className="h-7 w-auto text-xs gap-1.5 border-border bg-[#FEE2E2] text-[#991B1B] border-[#EF4444]/30">
                      <AlertTriangle className="h-3 w-3" />
                      Report Issue
                    </SelectTrigger>
                    <SelectContent>
                      {issueTypes.map((issue) => (
                        <SelectItem key={issue.value} value={issue.value}>
                          <div className="flex items-center gap-2">
                            <issue.icon className={`h-3.5 w-3.5 ${issue.color}`} />
                            {issue.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Message Input */}
              <div className="border-t border-border p-4 bg-card/50">
                <div className="max-w-2xl mx-auto">
                  <div className="rounded-xl border border-border bg-card p-3 focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20">
                    <Textarea
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      placeholder="Type a message to driver..."
                      className="min-h-[60px] border-0 bg-transparent focus-visible:ring-0 resize-none text-sm"
                    />
                    <div className="flex items-center justify-between pt-2 border-t border-border mt-2">
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                          <Paperclip className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                          <Camera className="h-4 w-4" />
                        </Button>
                      </div>
                      <Button size="sm" className="gap-2">
                        <Send className="h-4 w-4" />
                        Send
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Panel - Trip Details */}
            <div className="hidden w-80 border-l border-border bg-card xl:flex xl:flex-col">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Trip Details</h3>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <ScrollArea className="flex-1">
                <div className="p-4 space-y-4">
                  {/* Route Progress */}
                  {selectedDriver.currentRoute && (
                    <ControlPanel>
                      <ControlPanelHeader title="Route Progress" />
                      <ControlPanelContent className="space-y-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">From</span>
                          <span className="font-medium text-foreground">
                            {selectedDriver.currentRoute.split(" → ")[0]}
                          </span>
                        </div>
                        <Progress value={65} className="h-2" />
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">To</span>
                          <span className="font-medium text-foreground">
                            {selectedDriver.currentRoute.split(" → ")[1]}
                          </span>
                        </div>
                        {selectedDriver.eta && (
                          <div className="flex items-center justify-between pt-2 border-t border-border">
                            <span className="text-sm text-muted-foreground">ETA</span>
                            <DataChip 
                              variant={selectedDriver.status === "delayed" ? "warning" : "success"}
                              icon={<Clock className="h-3 w-3" />}
                            >
                              {selectedDriver.eta}
                            </DataChip>
                          </div>
                        )}
                      </ControlPanelContent>
                    </ControlPanel>
                  )}

                  {/* Driver Info */}
                  <ControlPanel>
                    <ControlPanelHeader title="Driver Info" />
                    <ControlPanelContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Phone</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-foreground">{selectedDriver.phone}</span>
                          <CallButton size="sm" />
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Truck</span>
                        <DataChip variant="muted">{selectedDriver.truckNumber}</DataChip>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Trailer</span>
                        <EquipmentChip type={selectedDriver.trailerType} />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Status</span>
                        <StatusPill status={selectedDriver.status} size="sm" />
                      </div>
                    </ControlPanelContent>
                  </ControlPanel>

                  {/* Shared Files */}
                  <ControlPanel>
                    <ControlPanelHeader 
                      title="Shared Files" 
                      badge={<span className="text-xs bg-muted px-1.5 py-0.5 rounded-full">{sharedFiles.length}</span>}
                    />
                    <ControlPanelContent className="space-y-2">
                      {sharedFiles.map((file) => (
                        <div
                          key={file.id}
                          className="flex items-center gap-3 p-2 rounded-lg bg-muted/50 hover:bg-muted cursor-pointer transition-colors"
                        >
                          {file.type === "pdf" ? (
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FEE2E2]">
                              <FileText className="h-4 w-4 text-[#991B1B]" />
                            </div>
                          ) : (
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#DBEAFE]">
                              <ImageIcon className="h-4 w-4 text-[#1E40AF]" />
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                            <p className="text-xs text-muted-foreground">{file.size}</p>
                          </div>
                        </div>
                      ))}
                    </ControlPanelContent>
                  </ControlPanel>
                </div>
              </ScrollArea>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-background">
            <div className="text-center">
              <DriversIcon size={48} className="mx-auto mb-4 text-muted-foreground/30" />
              <h3 className="font-semibold text-foreground mb-1">Select a driver</h3>
              <p className="text-sm text-muted-foreground">
                Choose a driver from the list to start messaging
              </p>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

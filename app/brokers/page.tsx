"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Search,
  Phone,
  Mail,
  Copy,
  FileText,
  Clock,
  Send,
  Paperclip,
  Star,
  TrendingUp,
  Users,
  CheckCircle2,
  MoreHorizontal,
  X,
  Building2,
  ExternalLink,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { BrokersIcon, DispatchRadioIcon, LiveIndicator } from "@/components/syni/icons"
import { StatusPill } from "@/components/syni/status-pill"
import { RatingChip, RouteChip, DataChip } from "@/components/syni/data-chip"
import {
  ControlPanel,
  ControlPanelHeader,
  ControlPanelContent,
  StatCard,
  CallButton,
  QuickMenu,
} from "@/components/syni/control-panel"
import { ConversationItem, ChatInput as SyniChatInput } from "@/components/syni/chat"

interface Conversation {
  id: string
  brokerName: string
  brokerInitials: string
  route: string
  lastMessage: string
  time: string
  status: "document-received" | "pending" | "replied" | "booked"
  attachment?: string
  unread?: boolean
}

const conversations: Conversation[] = [
  {
    id: "1",
    brokerName: "Miljan Dimitrijevic",
    brokerInitials: "MD",
    route: "Baltimore, MD → Indianapolis, IN",
    lastMessage: "Load confirmation attached",
    time: "19h ago",
    status: "document-received",
    attachment: "Load Confirmation.pdf",
  },
  {
    id: "2",
    brokerName: "Miljan Dimitrijevic",
    brokerInitials: "MD",
    route: "Boston, MA → Denver, CO",
    lastMessage: "Rate confirmed at $3.94/mi",
    time: "19h ago",
    status: "document-received",
    attachment: "Load Confirmation.pdf",
  },
  {
    id: "3",
    brokerName: "Sarah Johnson",
    brokerInitials: "SJ",
    route: "Chicago, IL → Atlanta, GA",
    lastMessage: "Can you do $3.25/mi?",
    time: "2h ago",
    status: "replied",
    unread: true,
  },
  {
    id: "4",
    brokerName: "Mike Chen",
    brokerInitials: "MC",
    route: "Dallas, TX → Phoenix, AZ",
    lastMessage: "Waiting for rate confirmation",
    time: "5h ago",
    status: "pending",
  },
]

const messages = [
  {
    id: "1",
    sender: "broker",
    content: "Hi, I have a load from Baltimore to Indianapolis. Interested?",
    time: "Mar 5, 10:30 AM",
  },
  {
    id: "2",
    sender: "dispatcher",
    content: "Yes, what are the details and rate?",
    time: "Mar 5, 10:45 AM",
  },
  {
    id: "3",
    sender: "broker",
    content: "Reefer load, 45k lbs. Pickup tomorrow at 8AM. Rate is $3.51/mi, total $5,079.",
    time: "Mar 5, 11:00 AM",
  },
  {
    id: "4",
    sender: "dispatcher",
    content: "That works for us. Please send the rate confirmation.",
    time: "Mar 5, 11:15 AM",
  },
  {
    id: "5",
    sender: "broker",
    content: "Perfect! I'm attaching the load confirmation now.",
    time: "Mar 5, 11:30 AM",
    attachment: "Load Confirmation.pdf",
  },
]

const brokers = [
  {
    id: "1",
    name: "J.B. Hunt Transport",
    mc: "MC-12345",
    phone: "(555) 123-4567",
    email: "dispatch@jbhunt.com",
    avgRate: 3.52,
    lanes: ["Midwest", "Southeast"],
    rating: 4.8,
    lastContact: "2 days ago",
    status: "favorite" as const,
    totalLoads: 45,
  },
  {
    id: "2",
    name: "Coyote Logistics",
    mc: "MC-23456",
    phone: "(555) 234-5678",
    email: "loads@coyote.com",
    avgRate: 3.38,
    lanes: ["Central", "West"],
    rating: 3.9,
    lastContact: "1 week ago",
    status: "active" as const,
    totalLoads: 32,
  },
  {
    id: "3",
    name: "Saia Inc.",
    mc: "MC-34567",
    phone: "(555) 345-6789",
    email: "freight@saia.com",
    avgRate: 3.94,
    lanes: ["Northeast", "West"],
    rating: 4.9,
    lastContact: "3 days ago",
    status: "favorite" as const,
    totalLoads: 28,
  },
  {
    id: "4",
    name: "XPO Logistics",
    mc: "MC-45678",
    phone: "(555) 456-7890",
    email: "dispatch@xpo.com",
    avgRate: 3.15,
    lanes: ["Southeast", "Midwest"],
    rating: 2.5,
    lastContact: "2 weeks ago",
    status: "risk" as const,
    totalLoads: 8,
  },
]

export default function BrokersPage() {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations[0])
  const [messageInput, setMessageInput] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredConversations = conversations.filter(
    (c) => c.brokerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
           c.route.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const favoriteBrokers = brokers.filter(b => b.status === "favorite")
  const riskBrokers = brokers.filter(b => b.status === "risk")

  return (
    <DashboardLayout hideHeader>
      <Tabs defaultValue="conversations" className="h-screen flex flex-col">
        {/* Tab Header */}
        <div className="border-b border-border bg-card px-6 py-3">
          <TabsList className="bg-transparent p-0 h-auto gap-6">
            <TabsTrigger 
              value="conversations" 
              className="data-[state=active]:bg-transparent data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-primary rounded-none pb-3 px-0 gap-2"
            >
              <DispatchRadioIcon size={18} />
              Active Conversations
            </TabsTrigger>
            <TabsTrigger 
              value="crm" 
              className="data-[state=active]:bg-transparent data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-primary rounded-none pb-3 px-0 gap-2"
            >
              <BrokersIcon size={18} />
              Broker CRM Overview
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Active Conversations Tab */}
        <TabsContent value="conversations" className="flex-1 mt-0 data-[state=inactive]:hidden">
          <div className="flex h-[calc(100vh-57px)]">
            {/* Conversation List */}
            <div className="w-80 border-r border-border bg-card flex flex-col">
              <div className="p-4 border-b border-border">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search conversations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-background border-border"
                  />
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-sm text-muted-foreground">
                    {filteredConversations.length} active conversations
                  </span>
                  <Select defaultValue="all">
                    <SelectTrigger className="w-28 h-8 text-xs bg-background border-border">
                      <SelectValue placeholder="Filter" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="unread">Unread</SelectItem>
                      <SelectItem value="replied">Replied</SelectItem>
                      <SelectItem value="waiting">Waiting</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <ScrollArea className="flex-1">
                <div className="p-2 space-y-1">
                  {filteredConversations.map((conversation) => (
                    <ConversationItem
                      key={conversation.id}
                      name={conversation.brokerName}
                      preview={conversation.route}
                      time={conversation.time}
                      unread={conversation.unread ? 1 : 0}
                      status={<StatusPill status={conversation.status} size="sm" />}
                      isActive={selectedConversation?.id === conversation.id}
                      onClick={() => setSelectedConversation(conversation)}
                      avatar={
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-secondary text-secondary-foreground text-sm font-medium">
                            {conversation.brokerInitials}
                          </AvatarFallback>
                        </Avatar>
                      }
                    />
                  ))}
                </div>
              </ScrollArea>
            </div>

            {/* Main Conversation Area */}
            {selectedConversation ? (
              <>
                <div className="flex-1 flex flex-col bg-background">
                  {/* Conversation Header */}
                  <div className="flex items-center justify-between border-b border-border px-6 py-4 bg-card">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Avatar className="h-11 w-11">
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                            {selectedConversation.brokerInitials}
                          </AvatarFallback>
                        </Avatar>
                        <LiveIndicator isLive className="absolute bottom-0 right-0 ring-2 ring-card" />
                      </div>
                      <div>
                        <h2 className="font-semibold text-foreground">
                          {selectedConversation.brokerName}
                        </h2>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          {selectedConversation.route.split(" → ")[0]}
                          <span className="text-muted-foreground/50">→</span>
                          {selectedConversation.route.split(" → ")[1]}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <CallButton size="md" />
                      <Button variant="outline" className="gap-2">
                        <Mail className="h-4 w-4" />
                        Email
                      </Button>
                      <QuickMenu
                        items={[
                          { label: "Copy phone number", icon: <Copy className="h-4 w-4" /> },
                          { label: "View email", icon: <Mail className="h-4 w-4" /> },
                          { label: "Open load details", icon: <FileText className="h-4 w-4" /> },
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
                                <FileText className="h-4 w-4" />
                                <span className="text-xs font-medium">{message.attachment}</span>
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

                  {/* Status Buttons */}
                  <div className="px-6 py-3 border-t border-border bg-muted/30">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-medium text-muted-foreground">Mark as:</span>
                      <Button variant="outline" size="sm" className="h-7 text-xs gap-1.5 border-border">
                        <CheckCircle2 className="h-3 w-3" />
                        Replied
                      </Button>
                      <Button variant="outline" size="sm" className="h-7 text-xs gap-1.5 border-border">
                        <Clock className="h-3 w-3" />
                        Waiting on rate
                      </Button>
                      <Button variant="outline" size="sm" className="h-7 text-xs gap-1.5 border-border">
                        <FileText className="h-3 w-3" />
                        Waiting on confirmation
                      </Button>
                      <Button size="sm" className="h-7 text-xs gap-1.5 bg-[#10B981] hover:bg-[#059669] text-white">
                        <CheckCircle2 className="h-3 w-3" />
                        Booked
                      </Button>
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="border-t border-border p-4 bg-card/50">
                    <div className="max-w-2xl mx-auto">
                      <div className="rounded-xl border border-border bg-card p-3 focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20">
                        <Textarea
                          value={messageInput}
                          onChange={(e) => setMessageInput(e.target.value)}
                          placeholder="Type a message..."
                          className="min-h-[60px] border-0 bg-transparent focus-visible:ring-0 resize-none text-sm"
                        />
                        <div className="flex items-center justify-between pt-2 border-t border-border mt-2">
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                              <Paperclip className="h-4 w-4" />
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

                {/* Right Panel - Broker Details */}
                <div className="hidden w-80 border-l border-border bg-card xl:flex xl:flex-col">
                  <div className="p-4 border-b border-border flex items-center justify-between">
                    <h3 className="font-semibold text-foreground">Broker Details</h3>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>

                  <ScrollArea className="flex-1">
                    <div className="p-4 space-y-4">
                      {/* Contact Info */}
                      <ControlPanel>
                        <ControlPanelContent className="space-y-4">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-12 w-12">
                              <AvatarFallback className="bg-primary/10 text-primary text-lg font-semibold">
                                {selectedConversation.brokerInitials}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold text-foreground">{selectedConversation.brokerName}</p>
                              <p className="text-sm text-muted-foreground">J.B. Hunt Transport</p>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
                              <Phone className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">(555) 123-4567</span>
                              <Button variant="ghost" size="icon" className="h-6 w-6 ml-auto">
                                <Copy className="h-3 w-3" />
                              </Button>
                            </div>
                            <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
                              <Mail className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm truncate">dispatch@jbhunt.com</span>
                              <Button variant="ghost" size="icon" className="h-6 w-6 ml-auto">
                                <Copy className="h-3 w-3" />
                              </Button>
                            </div>
                            <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
                              <Building2 className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">MC-12345</span>
                            </div>
                          </div>
                        </ControlPanelContent>
                      </ControlPanel>

                      {/* Rating */}
                      <ControlPanel>
                        <ControlPanelHeader title="Performance" />
                        <ControlPanelContent>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="text-center p-3 rounded-lg bg-muted/50">
                              <div className="flex items-center justify-center gap-1 mb-1">
                                <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
                                <span className="text-lg font-bold">4.8</span>
                              </div>
                              <span className="text-xs text-muted-foreground">Rating</span>
                            </div>
                            <div className="text-center p-3 rounded-lg bg-muted/50">
                              <span className="text-lg font-bold">45</span>
                              <p className="text-xs text-muted-foreground">Total Loads</p>
                            </div>
                            <div className="text-center p-3 rounded-lg bg-muted/50">
                              <span className="text-lg font-bold text-success">$3.52</span>
                              <p className="text-xs text-muted-foreground">Avg RPM</p>
                            </div>
                            <div className="text-center p-3 rounded-lg bg-muted/50">
                              <span className="text-lg font-bold">2h</span>
                              <p className="text-xs text-muted-foreground">Avg Response</p>
                            </div>
                          </div>
                        </ControlPanelContent>
                      </ControlPanel>

                      {/* Lanes */}
                      <ControlPanel>
                        <ControlPanelHeader title="Primary Lanes" />
                        <ControlPanelContent>
                          <div className="flex flex-wrap gap-2">
                            <DataChip variant="info">Midwest</DataChip>
                            <DataChip variant="info">Southeast</DataChip>
                          </div>
                        </ControlPanelContent>
                      </ControlPanel>
                    </div>
                  </ScrollArea>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center bg-background">
                <div className="text-center">
                  <DispatchRadioIcon size={48} className="mx-auto mb-4 text-muted-foreground/30" />
                  <h3 className="font-semibold text-foreground mb-1">Select a conversation to view</h3>
                  <p className="text-sm text-muted-foreground">
                    Conversations appear when brokers reply to your inquiries
                  </p>
                </div>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Broker CRM Tab */}
        <TabsContent value="crm" className="flex-1 mt-0 data-[state=inactive]:hidden overflow-auto">
          <div className="p-6 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <StatCard
                icon={<Users className="h-6 w-6" />}
                label="Active Brokers"
                value="47"
                variant="default"
              />
              <StatCard
                icon={<Clock className="h-6 w-6" />}
                label="Avg Response Time"
                value="2.4h"
                variant="info"
              />
              <StatCard
                icon={<TrendingUp className="h-6 w-6" />}
                label="Booking Rate"
                value="68%"
                variant="success"
                trend="+5%"
                trendDirection="up"
              />
              <StatCard
                icon={<Star className="h-6 w-6" />}
                label="Top Rated"
                value="12"
                variant="warning"
              />
            </div>

            {/* Broker Categories */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Favorites */}
              <ControlPanel>
                <ControlPanelHeader
                  title="Favorite Brokers"
                  icon={<Star className="h-5 w-5 text-[#F59E0B]" />}
                  badge={<span className="text-xs font-medium bg-[#FEF3C7] text-[#92400E] px-2 py-0.5 rounded-full">{favoriteBrokers.length}</span>}
                />
                <ControlPanelContent className="space-y-3">
                  {favoriteBrokers.map((broker) => (
                    <Card key={broker.id} className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-semibold text-foreground text-sm">{broker.name}</p>
                            <p className="text-xs text-muted-foreground">{broker.mc}</p>
                          </div>
                          <RatingChip rating={broker.rating} />
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <DataChip variant="success" icon={<span className="text-[10px]">$</span>}>
                            {broker.avgRate.toFixed(2)}/mi avg
                          </DataChip>
                          <DataChip variant="muted">
                            {broker.totalLoads} loads
                          </DataChip>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </ControlPanelContent>
              </ControlPanel>

              {/* Top Performing */}
              <ControlPanel>
                <ControlPanelHeader
                  title="Top Performing"
                  icon={<TrendingUp className="h-5 w-5 text-[#10B981]" />}
                  badge={<span className="text-xs font-medium bg-[#D1FAE5] text-[#065F46] px-2 py-0.5 rounded-full">{brokers.length}</span>}
                />
                <ControlPanelContent className="space-y-3">
                  {brokers.filter(b => b.rating >= 3.5).map((broker) => (
                    <Card key={broker.id} className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-semibold text-foreground text-sm">{broker.name}</p>
                            <p className="text-xs text-muted-foreground">{broker.mc}</p>
                          </div>
                          <RatingChip rating={broker.rating} />
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <DataChip variant="success" icon={<span className="text-[10px]">$</span>}>
                            {broker.avgRate.toFixed(2)}/mi avg
                          </DataChip>
                          <DataChip variant="muted">
                            {broker.totalLoads} loads
                          </DataChip>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </ControlPanelContent>
              </ControlPanel>

              {/* Risk */}
              <ControlPanel>
                <ControlPanelHeader
                  title="Risk / Low Trust"
                  icon={<MoreHorizontal className="h-5 w-5 text-[#EF4444]" />}
                  badge={<span className="text-xs font-medium bg-[#FEE2E2] text-[#991B1B] px-2 py-0.5 rounded-full">{riskBrokers.length}</span>}
                />
                <ControlPanelContent className="space-y-3">
                  {riskBrokers.map((broker) => (
                    <Card key={broker.id} className="hover:shadow-md transition-shadow cursor-pointer border-l-2 border-l-destructive">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-semibold text-foreground text-sm">{broker.name}</p>
                            <p className="text-xs text-muted-foreground">{broker.mc}</p>
                          </div>
                          <StatusPill status="risk" size="sm" />
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <DataChip variant="warning" icon={<span className="text-[10px]">$</span>}>
                            {broker.avgRate.toFixed(2)}/mi avg
                          </DataChip>
                          <DataChip variant="muted">
                            {broker.totalLoads} loads
                          </DataChip>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  {riskBrokers.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      <CheckCircle2 className="h-8 w-8 mx-auto mb-2 opacity-30" />
                      <p className="text-sm">No risky brokers</p>
                    </div>
                  )}
                </ControlPanelContent>
              </ControlPanel>
            </div>

            {/* All Brokers Table */}
            <ControlPanel>
              <ControlPanelHeader
                title="All Brokers"
                subtitle={`${brokers.length} total brokers`}
                actions={
                  <div className="flex items-center gap-2">
                    <div className="relative w-64">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input placeholder="Search brokers..." className="pl-10 h-9 bg-background border-border" />
                    </div>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                  </div>
                }
              />
              <ControlPanelContent noPadding>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-muted/30">
                        <th className="text-left p-4 font-medium text-muted-foreground text-sm">Broker</th>
                        <th className="text-left p-4 font-medium text-muted-foreground text-sm">MC Number</th>
                        <th className="text-left p-4 font-medium text-muted-foreground text-sm">Rating</th>
                        <th className="text-left p-4 font-medium text-muted-foreground text-sm">Avg Rate</th>
                        <th className="text-left p-4 font-medium text-muted-foreground text-sm">Lanes</th>
                        <th className="text-left p-4 font-medium text-muted-foreground text-sm">Last Contact</th>
                        <th className="text-left p-4 font-medium text-muted-foreground text-sm">Total Loads</th>
                        <th className="text-left p-4 font-medium text-muted-foreground text-sm"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {brokers.map((broker) => (
                        <tr key={broker.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-9 w-9">
                                <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
                                  {broker.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium text-foreground text-sm">{broker.name}</p>
                                <p className="text-xs text-muted-foreground">{broker.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-sm text-muted-foreground">{broker.mc}</td>
                          <td className="p-4">
                            <RatingChip rating={broker.rating} />
                          </td>
                          <td className="p-4">
                            <span className="font-semibold text-success">${broker.avgRate.toFixed(2)}/mi</span>
                          </td>
                          <td className="p-4">
                            <div className="flex gap-1 flex-wrap">
                              {broker.lanes.map((lane, i) => (
                                <DataChip key={i} variant="muted">{lane}</DataChip>
                              ))}
                            </div>
                          </td>
                          <td className="p-4 text-sm text-muted-foreground">{broker.lastContact}</td>
                          <td className="p-4 text-sm font-medium text-foreground">{broker.totalLoads}</td>
                          <td className="p-4">
                            <div className="flex items-center gap-1">
                              <CallButton size="sm" />
                              <QuickMenu
                                items={[
                                  { label: "View profile", icon: <Users className="h-4 w-4" /> },
                                  { label: "Send email", icon: <Mail className="h-4 w-4" /> },
                                  { label: "View loads", icon: <FileText className="h-4 w-4" /> },
                                ]}
                              />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </ControlPanelContent>
            </ControlPanel>
          </div>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  )
}

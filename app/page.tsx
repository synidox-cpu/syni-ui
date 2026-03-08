"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Truck,
  AlertCircle,
  TrendingUp,
  MapPin,
  Clock,
  DollarSign,
  FileText,
  Phone,
  User,
  RefreshCw,
} from "lucide-react"
import {
  CopilotIcon,
  LoadsIcon,
  DriversIcon,
  LiveIndicator,
} from "@/components/syni/icons"
import {
  ChatBubble,
  ChatInput,
  PromptCard,
  ChatHeader,
} from "@/components/syni/chat"
import {
  ControlPanel,
  ControlPanelHeader,
  ControlPanelContent,
  StatCard,
} from "@/components/syni/control-panel"
import { StatusPill } from "@/components/syni/status-pill"

const suggestedPrompts = [
  {
    icon: <LoadsIcon size={20} className="text-primary" />,
    title: "Find best loads",
    prompt: "Find best loads for my empty trucks",
  },
  {
    icon: <DollarSign className="h-5 w-5 text-primary" />,
    title: "High paying reefer",
    prompt: "Show highest paying reefer loads near Chicago",
  },
  {
    icon: <AlertCircle className="h-5 w-5 text-primary" />,
    title: "At-risk loads",
    prompt: "Which loads are at risk today?",
  },
  {
    icon: <FileText className="h-5 w-5 text-primary" />,
    title: "Broker replies",
    prompt: "Summarize broker replies",
  },
]

const quickStats = [
  { label: "Active Trucks", value: "12", icon: <Truck className="h-5 w-5" />, trend: "+2", trendDirection: "up" as const },
  { label: "Pending Loads", value: "8", icon: <Clock className="h-5 w-5" />, trend: null, trendDirection: "neutral" as const },
  { label: "Today's Revenue", value: "$24,580", icon: <DollarSign className="h-5 w-5" />, trend: "+12%", trendDirection: "up" as const },
]

const priorityAlerts = [
  {
    type: "warning" as const,
    message: "Load #4521 pickup in 2 hours - driver not confirmed",
    time: "10 min ago",
    status: "delayed" as const,
  },
  {
    type: "info" as const,
    message: "New broker reply: J.B. Hunt approved rate $3.51/mi",
    time: "25 min ago",
    status: "replied" as const,
  },
]

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp?: string
  actions?: {
    label: string
    icon: React.ReactNode
    variant?: "primary" | "secondary"
  }[]
}

const initialMessages: Message[] = [
  {
    id: "1",
    role: "assistant",
    content: "Good morning! I've analyzed your fleet status for today. You have 3 trucks completing deliveries and 2 ready for new loads near Indianapolis.",
    timestamp: "9:00 AM",
    actions: [
      { label: "View Fleet Status", icon: <Truck className="h-3.5 w-3.5" /> },
      { label: "Find Loads", icon: <MapPin className="h-3.5 w-3.5" /> },
    ],
  },
]

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [inputValue, setInputValue] = useState("")

  const handleSend = () => {
    if (!inputValue.trim()) return
    
    const newUserMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
    
    setMessages([...messages, newUserMessage])
    setInputValue("")
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I found 5 high-paying loads matching your criteria. The best option is Nashville, TN to Indianapolis, IN with Coyote Logistics at $3.38/mi ($2,680 total). This is rated as a Strong match with an estimated profit of $1,280.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actions: [
          { label: "Review Load", icon: <FileText className="h-3.5 w-3.5" />, variant: "primary" },
          { label: "Contact Broker", icon: <Phone className="h-3.5 w-3.5" /> },
          { label: "Assign Driver", icon: <User className="h-3.5 w-3.5" /> },
        ],
      }
      setMessages(prev => [...prev, aiResponse])
    }, 1000)
  }

  return (
    <DashboardLayout hideHeader>
      <div className="flex h-screen">
        {/* Main Chat Area */}
        <div className="flex flex-1 flex-col bg-background">
          {/* Chat Header */}
          <ChatHeader
            title="AI Dispatch Copilot"
            subtitle="Your intelligent dispatch assistant"
            status="online"
            actions={
              <Button variant="outline" size="sm" className="gap-2">
                <RefreshCw className="h-4 w-4" />
                New Chat
              </Button>
            }
          />

          {/* Messages Area */}
          <ScrollArea className="flex-1 px-6 py-6">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 mb-4">
                  <CopilotIcon size={40} className="text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Welcome to Syni
                </h2>
                <p className="text-muted-foreground max-w-md mb-8">
                  Your AI-powered dispatch copilot. Ask about loads, brokers, routes, or anything related to your operations.
                </p>
              </div>
            ) : (
              <div className="space-y-6 max-w-3xl mx-auto">
                {messages.map((message) => (
                  <ChatBubble
                    key={message.id}
                    message={message}
                  />
                ))}
              </div>
            )}

            {/* Suggested Prompts */}
            {messages.length <= 1 && (
              <div className="max-w-3xl mx-auto mt-8">
                <p className="text-sm font-medium text-muted-foreground mb-3">Suggested prompts</p>
                <div className="grid grid-cols-2 gap-3">
                  {suggestedPrompts.map((prompt, index) => (
                    <PromptCard
                      key={index}
                      icon={prompt.icon}
                      title={prompt.title}
                      description={prompt.prompt}
                      onClick={() => setInputValue(prompt.prompt)}
                    />
                  ))}
                </div>
              </div>
            )}
          </ScrollArea>

          {/* Input Area */}
          <div className="border-t border-border bg-card/50 p-4">
            <div className="max-w-3xl mx-auto">
              <ChatInput
                value={inputValue}
                onChange={setInputValue}
                onSend={handleSend}
                placeholder="Ask about loads, routes, brokers..."
              />
              <p className="text-center text-xs text-muted-foreground mt-2 flex items-center justify-center gap-2">
                <span className="font-semibold">Syni</span>
                <span className="text-muted-foreground/50">·</span>
                <span>AI Dispatch Copilot</span>
                <LiveIndicator isLive className="ml-1" />
              </p>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Insights Panel */}
        <div className="hidden w-80 border-l border-border bg-card xl:block">
          <div className="p-4 space-y-4">
            <h2 className="font-semibold text-foreground">Today&apos;s Overview</h2>
            
            {/* Quick Stats */}
            <div className="space-y-3">
              {quickStats.map((stat, index) => (
                <StatCard
                  key={index}
                  icon={stat.icon}
                  label={stat.label}
                  value={stat.value}
                  trend={stat.trend || undefined}
                  trendDirection={stat.trendDirection}
                  variant={index === 0 ? "info" : index === 1 ? "warning" : "success"}
                />
              ))}
            </div>

            {/* Priority Alerts */}
            <ControlPanel>
              <ControlPanelHeader
                title="Priority Alerts"
                icon={<AlertCircle className="h-5 w-5 text-warning" />}
              />
              <ControlPanelContent className="space-y-3">
                {priorityAlerts.map((alert, index) => (
                  <div
                    key={index}
                    className="rounded-lg border border-border p-3 bg-muted/30"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <StatusPill status={alert.status} size="sm" />
                      <span className="text-[10px] text-muted-foreground">{alert.time}</span>
                    </div>
                    <p className="text-sm text-foreground">{alert.message}</p>
                  </div>
                ))}
              </ControlPanelContent>
            </ControlPanel>

            {/* AI Recommendations */}
            <ControlPanel>
              <ControlPanelHeader
                title="AI Recommendations"
                icon={<TrendingUp className="h-5 w-5 text-primary" />}
              />
              <ControlPanelContent>
                <div className="rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 p-4">
                  <p className="text-sm font-medium text-foreground mb-1">High-value opportunity</p>
                  <p className="text-sm text-muted-foreground mb-3">
                    Reefer loads to Denver are paying 15% above average this week. 
                    Consider prioritizing westbound routes.
                  </p>
                  <Button variant="outline" size="sm" className="text-primary border-primary/30 hover:bg-primary/10">
                    View opportunities
                  </Button>
                </div>
              </ControlPanelContent>
            </ControlPanel>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

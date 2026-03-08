"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { Send, Paperclip, ChevronRight, FileText } from "lucide-react"
import { CopilotIcon, DispatchRadioIcon, LiveIndicator } from "./icons"
import { DataChip } from "./data-chip"

// Message bubble for AI/user conversations

interface Message {
  id: string
  role: "user" | "assistant" | "system"
  content: string
  timestamp?: string
  attachments?: {
    type: "document" | "load" | "driver"
    name: string
    meta?: string
  }[]
  actions?: {
    label: string
    icon: React.ReactNode
    onClick?: () => void
    variant?: "primary" | "secondary"
  }[]
}

interface ChatBubbleProps {
  message: Message
  className?: string
}

export function ChatBubble({ message, className }: ChatBubbleProps) {
  const isUser = message.role === "user"
  const isAssistant = message.role === "assistant"

  return (
    <div
      className={cn(
        "flex gap-3",
        isUser && "flex-row-reverse",
        className
      )}
    >
      {/* Avatar */}
      {isAssistant && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/20">
          <CopilotIcon size={18} className="text-primary" />
        </div>
      )}
      
      {isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary border border-border">
          <span className="text-sm font-semibold text-secondary-foreground">D</span>
        </div>
      )}

      {/* Content */}
      <div
        className={cn(
          "flex flex-col gap-2 max-w-[80%]",
          isUser && "items-end"
        )}
      >
        <div
          className={cn(
            "rounded-2xl px-4 py-3",
            isUser
              ? "bg-primary text-primary-foreground rounded-br-md"
              : "bg-card border border-border shadow-sm rounded-bl-md"
          )}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
          
          {/* Attachments */}
          {message.attachments && message.attachments.length > 0 && (
            <div className="mt-3 space-y-2">
              {message.attachments.map((attachment, index) => (
                <div
                  key={index}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2",
                    isUser 
                      ? "bg-primary-foreground/10" 
                      : "bg-muted"
                  )}
                >
                  <FileText className="h-4 w-4 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{attachment.name}</p>
                    {attachment.meta && (
                      <p className={cn(
                        "text-xs truncate",
                        isUser ? "text-primary-foreground/70" : "text-muted-foreground"
                      )}>
                        {attachment.meta}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        {message.actions && message.actions.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {message.actions.map((action, index) => (
              <Button
                key={index}
                variant={action.variant === "primary" ? "default" : "outline"}
                size="sm"
                className="gap-1.5 text-xs"
                onClick={action.onClick}
              >
                {action.icon}
                {action.label}
              </Button>
            ))}
          </div>
        )}

        {/* Timestamp */}
        {message.timestamp && (
          <span className={cn(
            "text-[10px]",
            isUser ? "text-muted-foreground" : "text-muted-foreground"
          )}>
            {message.timestamp}
          </span>
        )}
      </div>
    </div>
  )
}

// Chat input with command center styling

interface ChatInputProps {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  placeholder?: string
  disabled?: boolean
  className?: string
}

export function ChatInput({
  value,
  onChange,
  onSend,
  placeholder = "Type a message...",
  disabled = false,
  className,
}: ChatInputProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-xl border border-border bg-card p-2 shadow-sm",
        "focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20",
        "transition-all",
        className
      )}
    >
      <Button
        variant="ghost"
        size="icon"
        className="h-9 w-9 shrink-0 text-muted-foreground hover:text-foreground"
      >
        <Paperclip className="h-4 w-4" />
      </Button>
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
            onSend()
          }
        }}
        placeholder={placeholder}
        disabled={disabled}
        className="flex-1 border-0 bg-transparent focus-visible:ring-0 text-sm"
      />
      <Button
        onClick={onSend}
        disabled={!value.trim() || disabled}
        size="icon"
        className="h-9 w-9 shrink-0 rounded-lg"
      >
        <Send className="h-4 w-4" />
      </Button>
    </div>
  )
}

// Suggested prompt card

interface PromptCardProps {
  icon: React.ReactNode
  title: string
  description?: string
  onClick?: () => void
  className?: string
}

export function PromptCard({ icon, title, description, onClick, className }: PromptCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-left",
        "transition-all hover:border-primary/50 hover:shadow-md hover:bg-muted/30",
        "active:scale-[0.98]",
        className
      )}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm text-foreground">{title}</p>
        {description && (
          <p className="text-xs text-muted-foreground truncate">{description}</p>
        )}
      </div>
      <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
    </button>
  )
}

// Conversation list item for broker/driver chats

interface ConversationItemProps {
  avatar?: React.ReactNode
  name: string
  preview: string
  time: string
  unread?: number
  status?: React.ReactNode
  isActive?: boolean
  onClick?: () => void
  className?: string
}

export function ConversationItem({
  avatar,
  name,
  preview,
  time,
  unread = 0,
  status,
  isActive = false,
  onClick,
  className,
}: ConversationItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full items-start gap-3 rounded-lg p-3 text-left transition-all",
        isActive
          ? "bg-primary/10 border border-primary/20"
          : "hover:bg-muted/50 border border-transparent",
        className
      )}
    >
      {/* Avatar */}
      <div className="relative shrink-0">
        {avatar || (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary border border-border">
            <span className="text-sm font-semibold text-secondary-foreground">
              {name.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-medium text-sm text-foreground truncate">{name}</span>
          <span className="text-[10px] text-muted-foreground shrink-0">{time}</span>
        </div>
        <p className="text-xs text-muted-foreground truncate mb-1">{preview}</p>
        {status}
      </div>
    </button>
  )
}

// Chat header for conversations

interface ChatHeaderProps {
  title: string
  subtitle?: string
  avatar?: React.ReactNode
  status?: "online" | "offline" | "away"
  actions?: React.ReactNode
  className?: string
}

export function ChatHeader({
  title,
  subtitle,
  avatar,
  status,
  actions,
  className,
}: ChatHeaderProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between border-b border-border bg-card px-5 py-4",
        className
      )}
    >
      <div className="flex items-center gap-3">
        {avatar || (
          <div className="relative">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/20">
              <CopilotIcon size={20} className="text-primary" />
            </div>
            {status && (
              <LiveIndicator
                isLive={status === "online"}
                className="absolute bottom-0 right-0 ring-2 ring-card"
              />
            )}
          </div>
        )}
        <div>
          <h2 className="font-semibold text-foreground">{title}</h2>
          {subtitle && (
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          )}
        </div>
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  )
}

// Quick reply buttons

interface QuickReplyProps {
  replies: {
    label: string
    onClick?: () => void
  }[]
  className?: string
}

export function QuickReply({ replies, className }: QuickReplyProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {replies.map((reply, index) => (
        <Button
          key={index}
          variant="outline"
          size="sm"
          onClick={reply.onClick}
          className="text-xs"
        >
          {reply.label}
        </Button>
      ))}
    </div>
  )
}

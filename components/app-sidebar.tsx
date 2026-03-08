"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LogOut, ChevronRight } from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { 
  CopilotIcon, 
  LoadsIcon, 
  BrokersIcon, 
  DocumentsIcon, 
  DriversIcon 
} from "@/components/syni/icons"

const navItems = [
  {
    title: "Chat",
    href: "/",
    icon: CopilotIcon,
    description: "AI Dispatch Copilot",
  },
  {
    title: "Loads",
    href: "/loads",
    icon: LoadsIcon,
    description: "Load Management",
  },
  {
    title: "Brokers",
    href: "/brokers",
    icon: BrokersIcon,
    description: "Broker Communications",
  },
  {
    title: "Documents",
    href: "/documents",
    icon: DocumentsIcon,
    description: "Document Center",
  },
  {
    title: "Drivers",
    href: "/drivers",
    icon: DriversIcon,
    description: "Driver Hub",
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <TooltipProvider delayDuration={0}>
      <aside className="fixed left-0 top-0 z-40 flex h-screen w-[72px] flex-col bg-sidebar border-r border-sidebar-border lg:w-64">
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 px-4 lg:px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <span className="text-lg font-bold text-primary-foreground">S</span>
          </div>
          <div className="hidden lg:block">
            <span className="text-xl font-bold text-sidebar-foreground">Syn</span>
            <span className="text-xl font-bold text-primary">i</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href || 
              (item.href !== "/" && pathname.startsWith(item.href))
            
            return (
              <Tooltip key={item.href}>
                <TooltipTrigger asChild>
                  <Link
                    href={item.href}
                    className={cn(
                      "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground"
                    )}
                  >
                    <item.icon size={20} className={cn(
                      "shrink-0 transition-transform",
                      isActive && "scale-110"
                    )} />
                    <span className="hidden lg:block">{item.title}</span>
                    {isActive && (
                      <ChevronRight className="ml-auto hidden h-4 w-4 lg:block" />
                    )}
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right" className="lg:hidden">
                  <p className="font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </TooltipContent>
              </Tooltip>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-sidebar-border p-3">
          <Tooltip>
            <TooltipTrigger asChild>
              <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-muted transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground">
                <LogOut className="h-5 w-5 shrink-0" />
                <span className="hidden lg:block">Sign Out</span>
              </button>
            </TooltipTrigger>
            <TooltipContent side="right" className="lg:hidden">
              <p>Sign Out</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </aside>
    </TooltipProvider>
  )
}

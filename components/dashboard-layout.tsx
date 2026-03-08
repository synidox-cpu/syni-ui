"use client"

import { AppSidebar } from "./app-sidebar"
import { AppHeader } from "./app-header"

interface DashboardLayoutProps {
  children: React.ReactNode
  title?: string
  subtitle?: string
  hideHeader?: boolean
}

export function DashboardLayout({ 
  children, 
  title, 
  subtitle,
  hideHeader = false 
}: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <div className="flex flex-1 flex-col pl-[72px] lg:pl-64">
        {!hideHeader && <AppHeader title={title} subtitle={subtitle} />}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  )
}

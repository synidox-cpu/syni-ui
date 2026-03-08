"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Search,
  FileText,
  Image as ImageIcon,
  Upload,
  Download,
  Share2,
  Eye,
  Link2,
  Truck,
  Users,
  Calendar,
  LayoutGrid,
  List,
  ArrowRight,
  File,
} from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { DocumentsIcon } from "@/components/syni/icons"
import { StatusPill } from "@/components/syni/status-pill"
import { DataChip, RouteChip, DateChip } from "@/components/syni/data-chip"
import {
  ControlPanel,
  ControlPanelHeader,
  ControlPanelContent,
  StatCard,
  QuickMenu,
  ActionButton,
} from "@/components/syni/control-panel"

interface Document {
  id: string
  name: string
  type: "pdf" | "image" | "doc"
  category: "rate_confirmation" | "bol" | "pod" | "driver_doc" | "other"
  date: string
  route?: string
  size: string
  status: "verified" | "pending" | "expired"
  linkedTo?: {
    type: "load" | "broker" | "driver"
    name: string
  }
}

const documents: Document[] = [
  {
    id: "1",
    name: "Load Confirmation.pdf",
    type: "pdf",
    category: "rate_confirmation",
    date: "Mar 6, 2026",
    route: "Baltimore, MD → Indianapolis, IN",
    size: "43 KB",
    status: "verified",
    linkedTo: { type: "broker", name: "J.B. Hunt" },
  },
  {
    id: "2",
    name: "Load Confirmation.pdf",
    type: "pdf",
    category: "rate_confirmation",
    date: "Mar 6, 2026",
    route: "Boston, MA → Denver, CO",
    size: "43 KB",
    status: "verified",
    linkedTo: { type: "broker", name: "Saia Inc." },
  },
  {
    id: "3",
    name: "BOL_Chicago_Atlanta.pdf",
    type: "pdf",
    category: "bol",
    date: "Mar 5, 2026",
    route: "Chicago, IL → Atlanta, GA",
    size: "128 KB",
    status: "pending",
    linkedTo: { type: "load", name: "Load #4521" },
  },
  {
    id: "4",
    name: "POD_Delivery_Proof.pdf",
    type: "pdf",
    category: "pod",
    date: "Mar 4, 2026",
    route: "Nashville, TN → Indianapolis, IN",
    size: "256 KB",
    status: "verified",
    linkedTo: { type: "driver", name: "Mike Johnson" },
  },
  {
    id: "5",
    name: "Driver_License_MJohnson.jpg",
    type: "image",
    category: "driver_doc",
    date: "Feb 15, 2026",
    size: "1.2 MB",
    status: "verified",
    linkedTo: { type: "driver", name: "Mike Johnson" },
  },
  {
    id: "6",
    name: "Insurance_Certificate_2026.pdf",
    type: "pdf",
    category: "other",
    date: "Jan 1, 2026",
    size: "89 KB",
    status: "expired",
  },
]

const filterTabs = [
  { value: "all", label: "All Files", count: documents.length },
  { value: "rate_confirmation", label: "Rate Confirmations", count: 2 },
  { value: "bol", label: "BOL", count: 1 },
  { value: "pod", label: "POD", count: 1 },
  { value: "driver_doc", label: "Driver Docs", count: 1 },
]

function FileIcon({ type }: { type: string }) {
  if (type === "pdf") {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEE2E2] border border-[#EF4444]/20">
        <FileText className="h-6 w-6 text-[#991B1B]" />
      </div>
    )
  }
  if (type === "image") {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DBEAFE] border border-[#3B82F6]/20">
        <ImageIcon className="h-6 w-6 text-[#1E40AF]" />
      </div>
    )
  }
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary border border-border">
      <File className="h-6 w-6 text-muted-foreground" />
    </div>
  )
}

function LinkedBadge({ linkedTo }: { linkedTo: { type: string; name: string } }) {
  const icons: Record<string, typeof Truck> = {
    load: FileText,
    broker: Users,
    driver: Truck,
  }
  const Icon = icons[linkedTo.type] || FileText

  return (
    <DataChip variant="info" icon={<Icon className="h-3 w-3" />}>
      {linkedTo.name}
    </DataChip>
  )
}

export default function DocumentsPage() {
  const [view, setView] = useState<"list" | "grid">("list")
  const [activeTab, setActiveTab] = useState("all")
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null)

  const filteredDocs = activeTab === "all" 
    ? documents 
    : documents.filter(d => d.category === activeTab)

  return (
    <DashboardLayout
      title="Documents"
      subtitle={`${documents.length} files`}
    >
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard
            icon={<FileText className="h-6 w-6" />}
            label="Total Documents"
            value={documents.length}
            variant="default"
          />
          <StatCard
            icon={<DocumentsIcon size={24} />}
            label="Rate Confirmations"
            value={documents.filter(d => d.category === "rate_confirmation").length}
            variant="success"
          />
          <StatCard
            icon={<File className="h-6 w-6" />}
            label="Pending Review"
            value={documents.filter(d => d.status === "pending").length}
            variant="warning"
          />
          <StatCard
            icon={<Calendar className="h-6 w-6" />}
            label="Expired"
            value={documents.filter(d => d.status === "expired").length}
            variant="info"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search documents..."
                className="pl-10 bg-card border-border"
              />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-36 bg-card border-border">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="newest">
              <SelectTrigger className="w-36 bg-card border-border">
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="name">Name A-Z</SelectItem>
                <SelectItem value="size">Size</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button size="sm" className="gap-2">
              <Upload className="h-4 w-4" />
              Upload
            </Button>
            <Tabs value={view} onValueChange={(v) => setView(v as "list" | "grid")}>
              <TabsList className="bg-card border border-border">
                <TabsTrigger value="list" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <List className="h-4 w-4" />
                </TabsTrigger>
                <TabsTrigger value="grid" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <LayoutGrid className="h-4 w-4" />
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Category Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-card border border-border p-1">
            {filterTabs.map((tab) => (
              <TabsTrigger 
                key={tab.value} 
                value={tab.value}
                className="gap-2 data-[state=active]:bg-secondary"
              >
                {tab.label}
                <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded-full">{tab.count}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* List View */}
        {view === "list" && (
          <ControlPanel>
            <ControlPanelContent noPadding>
              <div className="divide-y divide-border">
                {filteredDocs.map((doc) => (
                  <div
                    key={doc.id}
                    onClick={() => setSelectedDoc(doc)}
                    className="flex items-center gap-4 p-4 hover:bg-muted/30 cursor-pointer transition-colors"
                  >
                    <FileIcon type={doc.type} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <p className="font-medium text-foreground truncate">{doc.name}</p>
                        <StatusPill status={doc.status} size="sm" />
                      </div>
                      <div className="flex items-center gap-3 flex-wrap">
                        {doc.route && (
                          <DataChip variant="muted">
                            {doc.route.split(" → ")[0]}
                            <ArrowRight className="h-2.5 w-2.5 mx-1 opacity-50" />
                            {doc.route.split(" → ")[1]}
                          </DataChip>
                        )}
                        {doc.linkedTo && <LinkedBadge linkedTo={doc.linkedTo} />}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">{doc.date}</p>
                        <p className="text-xs text-muted-foreground">{doc.size}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <ActionButton
                          icon={<Eye className="h-4 w-4" />}
                          variant="ghost"
                          size="sm"
                        />
                        <ActionButton
                          icon={<Download className="h-4 w-4" />}
                          variant="ghost"
                          size="sm"
                        />
                        <QuickMenu
                          items={[
                            { label: "Share", icon: <Share2 className="h-4 w-4" /> },
                            { label: "Link to load", icon: <Link2 className="h-4 w-4" /> },
                            { label: "Delete", icon: <FileText className="h-4 w-4" />, destructive: true },
                          ]}
                        />
                      </div>
                    </div>
                  </div>
                ))}
                {filteredDocs.length === 0 && (
                  <div className="text-center py-16">
                    <DocumentsIcon size={48} className="mx-auto mb-4 text-muted-foreground/30" />
                    <p className="text-muted-foreground">No documents found</p>
                  </div>
                )}
              </div>
            </ControlPanelContent>
          </ControlPanel>
        )}

        {/* Grid View */}
        {view === "grid" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredDocs.map((doc) => (
              <Card
                key={doc.id}
                onClick={() => setSelectedDoc(doc)}
                className="group cursor-pointer hover:shadow-lg hover:border-primary/30 transition-all"
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <FileIcon type={doc.type} />
                    <QuickMenu
                      items={[
                        { label: "View", icon: <Eye className="h-4 w-4" /> },
                        { label: "Download", icon: <Download className="h-4 w-4" /> },
                        { label: "Share", icon: <Share2 className="h-4 w-4" /> },
                      ]}
                    />
                  </div>
                  <p className="font-medium text-foreground text-sm truncate mb-2">{doc.name}</p>
                  <div className="flex items-center gap-2 mb-3">
                    <StatusPill status={doc.status} size="sm" showIcon={false} />
                    <span className="text-xs text-muted-foreground">{doc.size}</span>
                  </div>
                  {doc.route && (
                    <p className="text-xs text-muted-foreground truncate mb-2">
                      {doc.route}
                    </p>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{doc.date}</span>
                    {doc.linkedTo && <LinkedBadge linkedTo={doc.linkedTo} />}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Document Preview Sheet */}
        <Sheet open={!!selectedDoc} onOpenChange={() => setSelectedDoc(null)}>
          <SheetContent className="w-[450px] sm:max-w-[450px]">
            <SheetHeader>
              <SheetTitle>Document Preview</SheetTitle>
            </SheetHeader>
            
            {selectedDoc && (
              <div className="mt-6 space-y-6">
                {/* Preview Area */}
                <div className="aspect-[3/4] bg-muted rounded-xl border border-border flex items-center justify-center">
                  <div className="text-center">
                    <FileIcon type={selectedDoc.type} />
                    <p className="text-sm text-muted-foreground mt-4">Preview not available</p>
                  </div>
                </div>

                {/* Document Info */}
                <ControlPanel>
                  <ControlPanelHeader title="Details" />
                  <ControlPanelContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Name</span>
                      <span className="text-sm font-medium text-foreground">{selectedDoc.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Date</span>
                      <span className="text-sm text-foreground">{selectedDoc.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Size</span>
                      <span className="text-sm text-foreground">{selectedDoc.size}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Status</span>
                      <StatusPill status={selectedDoc.status} size="sm" />
                    </div>
                    {selectedDoc.route && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Route</span>
                        <DataChip variant="muted">
                          {selectedDoc.route.split(" → ")[0]}
                          <ArrowRight className="h-2.5 w-2.5 mx-1 opacity-50" />
                          {selectedDoc.route.split(" → ")[1]}
                        </DataChip>
                      </div>
                    )}
                    {selectedDoc.linkedTo && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Linked To</span>
                        <LinkedBadge linkedTo={selectedDoc.linkedTo} />
                      </div>
                    )}
                  </ControlPanelContent>
                </ControlPanel>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button className="flex-1 gap-2">
                    <Download className="h-4 w-4" />
                    Download
                  </Button>
                  <Button variant="outline" className="flex-1 gap-2">
                    <Share2 className="h-4 w-4" />
                    Share
                  </Button>
                </div>

                {/* Link to entities */}
                <ControlPanel>
                  <ControlPanelHeader 
                    title="Link Document" 
                    subtitle="Connect this document to loads, brokers, or drivers"
                  />
                  <ControlPanelContent className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                      <FileText className="h-4 w-4" />
                      Link to Load
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                      <Users className="h-4 w-4" />
                      Link to Broker
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                      <Truck className="h-4 w-4" />
                      Link to Driver
                    </Button>
                  </ControlPanelContent>
                </ControlPanel>
              </div>
            )}
          </SheetContent>
        </Sheet>
      </div>
    </DashboardLayout>
  )
}

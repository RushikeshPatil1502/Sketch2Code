"use client"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import {
    Upload,
    ImageIcon,
    Code2,
    Eye,
    Smartphone,
    Monitor,
    Tablet,
    Check,
    ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
    activeTab: "upload" | "canvas" | "code" | "preview"
    setActiveTab: (tab: "upload" | "canvas" | "code" | "preview") => void
    codeType: "react" | "html"
    setCodeType: (type: "react" | "html") => void
}

export function Sidebar({ activeTab, setActiveTab, codeType, setCodeType }: SidebarProps) {
    const tabs = [
        { id: "upload", label: "Upload", icon: Upload, description: "Upload your sketch", step: 1 },
        { id: "canvas", label: "Analyze", icon: ImageIcon, description: "AI detection", step: 2 },
        { id: "code", label: "Code", icon: Code2, description: "Edit & customize", step: 3 },
        { id: "preview", label: "Preview", icon: Eye, description: "Live preview", step: 4 },
    ] as const

    const getTabIndex = (tabId: string) => tabs.findIndex(t => t.id === tabId)
    const currentIndex = getTabIndex(activeTab)

    return (
        <div className="w-72 border-r border-border/50 bg-gradient-to-b from-card/80 to-card/40 backdrop-blur-xl">
            <div className="p-5">
                {/* Workflow Steps */}
                <div className="mb-4">
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        Workflow
                    </h3>
                </div>

                {/* Tab Navigation */}
                <div className="space-y-2">
                    {tabs.map((tab, index) => {
                        const isActive = activeTab === tab.id
                        const isCompleted = index < currentIndex
                        const isNext = index === currentIndex + 1

                        return (
                            <Button
                                key={tab.id}
                                variant="ghost"
                                className={cn(
                                    "w-full justify-start gap-3 h-14 px-3 relative overflow-hidden transition-all duration-300 group",
                                    isActive && "bg-teal-50 border border-teal-200 shadow-sm",
                                    isCompleted && !isActive && "text-muted-foreground",
                                    !isActive && !isCompleted && "hover:bg-accent/50"
                                )}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                {/* Step Number / Check */}
                                <div className={cn(
                                    "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all shrink-0",
                                    isActive && "bg-teal-500 text-white shadow-lg shadow-teal-500/25",
                                    isCompleted && !isActive && "bg-green-500/10 text-green-500 border border-green-500/20",
                                    !isActive && !isCompleted && "bg-muted/50 text-muted-foreground"
                                )}>
                                    {isCompleted && !isActive ? (
                                        <Check className="w-4 h-4" />
                                    ) : (
                                        tab.step
                                    )}
                                </div>

                                {/* Icon */}
                                <div className={cn(
                                    "w-9 h-9 rounded-lg flex items-center justify-center transition-all",
                                    isActive && "bg-primary/10 text-primary",
                                    !isActive && "text-muted-foreground group-hover:text-foreground"
                                )}>
                                    <tab.icon className="w-5 h-5" />
                                </div>

                                {/* Label & Description */}
                                <div className="text-left flex-1 min-w-0">
                                    <div className={cn(
                                        "font-semibold text-sm truncate",
                                        isActive && "text-foreground",
                                        !isActive && "text-muted-foreground group-hover:text-foreground"
                                    )}>
                                        {tab.label}
                                    </div>
                                    <div className="text-[11px] text-muted-foreground truncate">
                                        {tab.description}
                                    </div>
                                </div>

                                {/* Arrow for active */}
                                {isActive && (
                                    <ChevronRight className="w-4 h-4 text-primary animate-pulse" />
                                )}

                                {/* Next badge */}
                                {isNext && (
                                    <Badge variant="secondary" className="text-[9px] px-1.5 py-0 absolute right-2 top-1">
                                        Next
                                    </Badge>
                                )}
                            </Button>
                        )
                    })}
                </div>

                <Separator className="my-5 opacity-50" />

                {/* Output Format */}
                <div className="space-y-3">
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Output Format
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                        <Button
                            variant={codeType === "react" ? "default" : "outline"}
                            size="sm"
                            onClick={() => setCodeType("react")}
                            className={cn(
                                "text-xs font-medium transition-all",
                                codeType === "react" && "bg-teal-500 hover:bg-teal-600 shadow-md shadow-teal-500/20"
                            )}
                        >
                            <Code2 className="w-3 h-3 mr-1.5" />
                            React
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

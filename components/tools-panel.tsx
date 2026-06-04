"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Lightbulb, Sparkles, Wand2, CheckCircle2 } from "lucide-react"
import { AnalysisPanel } from "./analysis-panel"
import { ThemeCustomizer } from "./theme-customizer"
import type { AnalysisResult } from "@/lib/sketch-analyzer"

interface ToolsPanelProps {
    activeTab: "upload" | "canvas" | "code" | "preview"
    detectedElements: any[]
    setDetectedElements: (elements: any[]) => void
    generatedCode: string
    setGeneratedCode: (code: string) => void
    codeType: "react" | "html"
    sketchImage: string | null
}

export function ToolsPanel({
    activeTab,
    detectedElements,
    setDetectedElements,
    generatedCode,
    setGeneratedCode,
    codeType,
    sketchImage,
}: ToolsPanelProps) {
    // Mock analysis result for the analysis panel
    const mockAnalysisResult: AnalysisResult | null =
        detectedElements.length > 0
            ? {
                elements: detectedElements.map((element, index) => ({
                    id: element.id || `element-${index}`,
                    type: element.type || "container",
                    x: element.x || 0,
                    y: element.y || 0,
                    width: element.width || 100,
                    height: element.height || 40,
                    confidence: element.confidence || 0.8,
                    label: element.label || `Element ${index + 1}`,
                    properties: {
                        text: element.text || element.properties?.text || undefined,
                        placeholder: element.placeholder || element.properties?.placeholder || undefined,
                        variant: element.variant || element.properties?.variant || "default",
                        size: element.size || element.properties?.size || "medium",
                        color: element.color || element.properties?.color || undefined,
                        alignment: element.alignment || element.properties?.alignment || "left",
                    },
                })),
                layout: {
                    type: "flex",
                    gap: 16,
                },
                theme: {
                    primaryColor: "#0891b2",
                    secondaryColor: "#6366f1",
                    textColor: "#4b5563",
                    backgroundColor: "#ffffff",
                },
                colors: {
                    primary: "#0891b2",
                    secondary: "#6366f1",
                    background: "#ffffff",
                    text: "#4b5563",
                },
                responsive: true,
                complexity: "medium",
                suggestions: [
                    "Consider adding more spacing between elements",
                    "UI elements detected and ready for code generation",
                ],
            }
            : null

    const handleElementToggle = (elementId: string, visible: boolean) => {
        console.log(`Toggle element ${elementId}: ${visible}`)
    }

    const handleElementEdit = (elementId: string, properties: any) => {
        console.log(`Edit element ${elementId}:`, properties)
    }

    const handleElementDelete = (elementId: string) => {
        const updatedElements = detectedElements.filter((el) => el.id !== elementId)
        setDetectedElements(updatedElements)
    }

    if (activeTab === "upload") {
        return (
            <div className="w-80 border-l border-border/50 bg-gradient-to-b from-card/80 to-card/40 backdrop-blur-xl p-5">
                <Card className="border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
                    <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                                <Lightbulb className="w-4 h-4 text-white" />
                            </div>
                            Getting Started
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-5">
                        <div className="space-y-3">
                            <h4 className="font-semibold text-sm flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-teal-500" />
                                Tips for Better Results
                            </h4>
                            <ul className="text-sm text-muted-foreground space-y-2">
                                {[
                                    "Use clear, high-contrast sketches",
                                    "Draw UI elements with distinct shapes",
                                    "Label buttons and inputs clearly",
                                    "Keep layouts simple and organized"
                                ].map((tip, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                                        <span>{tip}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="space-y-3">
                            <h4 className="font-semibold text-sm flex items-center gap-2">
                                <Wand2 className="w-4 h-4 text-teal-500" />
                                Supported Elements
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                                {["Buttons", "Inputs", "Text", "Images", "Cards", "Forms", "Nav", "Footer"].map((element) => (
                                    <Badge
                                        key={element}
                                        variant="secondary"
                                        className="text-[10px] bg-teal-50 border border-teal-200 text-teal-700 hover:bg-teal-100 transition-all cursor-default"
                                    >
                                        {element}
                                    </Badge>
                                ))}
                            </div>
                        </div>

                        {/* Pro Tip */}
                        <div className="p-3 rounded-xl bg-teal-50 border border-teal-200">
                            <p className="text-xs text-muted-foreground">
                                💡 <span className="font-medium text-foreground">Pro Tip:</span> For best results, use sketching tools like Excalidraw or even hand-drawn sketches with clear lines.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        )
    }

    // Canvas tab - Analysis Results panel
    if (activeTab === "canvas") {
        return (
            <div className="w-80 border-l border-border/50 bg-gradient-to-b from-card/80 to-card/40 backdrop-blur-xl">
                <AnalysisPanel
                    analysisResult={mockAnalysisResult}
                    onElementToggle={handleElementToggle}
                    onElementEdit={handleElementEdit}
                    onElementDelete={handleElementDelete}
                />
            </div>
        )
    }

    if (activeTab === "code") {
        return (
            <div className="w-80 border-l border-border/50 bg-gradient-to-b from-card/80 to-card/40 backdrop-blur-xl p-5">
                <ThemeCustomizer generatedCode={generatedCode} setGeneratedCode={setGeneratedCode} codeType={codeType} />
            </div>
        )
    }

    if (activeTab === "preview") {
        return (
            <div className="w-80 border-l border-border/50 bg-gradient-to-b from-card/80 to-card/40 backdrop-blur-xl p-5">
                <ThemeCustomizer generatedCode={generatedCode} setGeneratedCode={setGeneratedCode} codeType={codeType} />
            </div>
        )
    }

    return null
}

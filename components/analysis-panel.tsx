"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Eye, EyeOff, Edit3, Trash2, Palette, Layout, Zap } from "lucide-react"
import type { AnalysisResult } from "@/lib/sketch-analyzer"


interface AnalysisPanelProps {
  analysisResult: AnalysisResult | null
  onElementToggle: (elementId: string, vAisible: boolean) => void
  onElementEdit: (elementId: string, properties: any) => void
  onElementDelete: (elementId: string) => void
  onApplyTheme?: (colors: any) => void // Added proper theme callback
}

export function AnalysisPanel({
  analysisResult,
  onElementToggle,
  onElementEdit,
  onElementDelete,
  onApplyTheme,
}: AnalysisPanelProps) {
  const [selectedElement, setSelectedElement] = useState<string | null>(null)
  const [hiddenElements, setHiddenElements] = useState<Set<string>>(new Set())

  if (!analysisResult) {
    return (
      <Card className="w-80">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Upload a sketch to see the analysis results</p>
        </CardContent>
      </Card>
    )
  }

  const toggleElementVisibility = (elementId: string) => {
    const newHidden = new Set(hiddenElements)
    if (newHidden.has(elementId)) {
      newHidden.delete(elementId)
    } else {
      newHidden.add(elementId)
    }
    setHiddenElements(newHidden)
    onElementToggle(elementId, !newHidden.has(elementId))
  }

  const getElementIcon = (type: string) => {
    const icons: Record<string, string> = {
      button: "🔘",
      input: "📝",
      text: "📄",
      image: "🖼️",
      container: "📦",
      icon: "⭐",
      checkbox: "☑️",
      radio: "🔘",
      select: "📋",
      textarea: "📝",
    }
    return icons[type] || "📄"
  }

  const handleApplyTheme = () => {
    if (analysisResult?.theme && onApplyTheme) {
      onApplyTheme({
        primary: analysisResult.theme.primaryColor,
        secondary: analysisResult.theme.secondaryColor,
        background: analysisResult.theme.backgroundColor,
        text: analysisResult.theme.textColor,
      })
    }
  }

  return (
    <Card className="w-80 h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="w-5 h-5" />
          Analysis Results
        </CardTitle>
        <div className="flex gap-2">
          <Badge variant="secondary">{analysisResult.elements.length} elements</Badge>
          <Badge
            variant={
              analysisResult.complexity === "simple"
                ? "default"
                : analysisResult.complexity === "medium"
                  ? "secondary"
                  : "destructive"
            }
          >
            {analysisResult.complexity}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <Tabs defaultValue="elements" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="elements">Elements</TabsTrigger>
            <TabsTrigger value="layout">Layout</TabsTrigger>
            <TabsTrigger value="theme">Theme</TabsTrigger>
          </TabsList>

          <TabsContent value="elements" className="p-4 space-y-2 max-h-96 overflow-y-auto">
            {analysisResult.elements.map((element) => (
              <Card
                key={element.id}
                className={`p-3 cursor-pointer transition-colors ${selectedElement === element.id ? "ring-2 ring-primary" : ""
                  } ${hiddenElements.has(element.id) ? "opacity-50" : ""}`}
                onClick={() => setSelectedElement(element.id)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{getElementIcon(element.type)}</span>
                    <span className="font-medium text-sm">{element.label}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleElementVisibility(element.id)
                      }}
                    >
                      {hiddenElements.has(element.id) ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        onElementEdit(element.id, element.properties)
                      }}
                    >
                      <Edit3 className="w-3 h-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        onElementDelete(element.id)
                      }}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Type: {element.type}</span>
                    <span>Confidence: {Math.round(element.confidence * 100)}%</span>
                  </div>
                  <Progress value={element.confidence * 100} className="h-1" />
                  <div className="text-xs text-muted-foreground">
                    Position: {element.x}, {element.y} | Size: {element.width}×{element.height}
                  </div>
                  {element.properties?.text && (
                    <div className="text-xs bg-muted p-1 rounded">"{element.properties.text}"</div>
                  )}
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="layout" className="p-4 space-y-4">
            <div>
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <Layout className="w-4 h-4" />
                Layout Type
              </h4>
              <Badge variant="outline" className="capitalize">
                {analysisResult.layout.type}
              </Badge>
            </div>

            {analysisResult.layout.columns && (
              <div>
                <h4 className="font-medium mb-2">Grid Structure</h4>
                <div className="text-sm text-muted-foreground">
                  {analysisResult.layout.columns} columns × {analysisResult.layout.rows} rows
                </div>
                <div className="text-sm text-muted-foreground">Gap: {analysisResult.layout.gap}px</div>
              </div>
            )}

            <div>
              <h4 className="font-medium mb-2">Responsive</h4>
              <Badge variant={analysisResult.responsive ? "default" : "secondary"}>
                {analysisResult.responsive ? "Yes" : "No"}
              </Badge>
            </div>
          </TabsContent>

          <TabsContent value="theme" className="p-4 space-y-4">
            <div>
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <Palette className="w-4 h-4" />
                Color Palette
              </h4>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded border"
                    style={{ backgroundColor: analysisResult.theme.primaryColor }}
                  />
                  <span className="text-xs">Primary</span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded border"
                    style={{ backgroundColor: analysisResult.theme.secondaryColor }}
                  />
                  <span className="text-xs">Secondary</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded border" style={{ backgroundColor: analysisResult.theme.textColor }} />
                  <span className="text-xs">Text</span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded border"
                    style={{ backgroundColor: analysisResult.theme.backgroundColor }}
                  />
                  <span className="text-xs">Background</span>
                </div>
              </div>
            </div>

            <Button onClick={handleApplyTheme} className="w-full">
              <Palette className="w-4 h-4 mr-2" />
              Apply Theme
            </Button>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

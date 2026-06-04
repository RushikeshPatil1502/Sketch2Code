"use client"

import type React from "react"

import { useState, useRef, useCallback, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Upload, Camera, FileImage, Zap, RotateCcw, ZoomIn, ZoomOut, Move, Square, Type, Trash2, Plus, GripVertical, RefreshCw, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { SketchAnalyzer } from "@/lib/sketch-analyzer"
import { DeepSeekAnalyzer, type DeepSeekAnalysisResult } from "@/lib/deepseek-analyzer"
import { generateReactFromDeepSeek } from "@/lib/deepseek-code-generator"
import type { WebsiteNiche } from "@/app/page"

export const NICHE_OPTIONS: { value: WebsiteNiche; label: string; emoji: string; group: string }[] = [
  { value: 'auto', label: 'Auto-Detect', emoji: '✨', group: '' },
  // Shopping
  { value: 'ecommerce', label: 'E-Commerce / Online Store', emoji: '🛒', group: 'Shopping' },
  { value: 'fashion', label: 'Fashion & Clothing', emoji: '👗', group: 'Shopping' },
  { value: 'jewelry', label: 'Jewelry & Accessories', emoji: '💍', group: 'Shopping' },
  { value: 'electronics', label: 'Electronics & Gadgets', emoji: '📱', group: 'Shopping' },
  { value: 'marketplace', label: 'Marketplace', emoji: '🏪', group: 'Shopping' },
  // Food & Drink
  { value: 'food', label: 'Restaurant / Food', emoji: '🍕', group: 'Food & Drink' },
  { value: 'cafe', label: 'Café / Coffee Shop', emoji: '☕', group: 'Food & Drink' },
  { value: 'bakery', label: 'Bakery / Desserts', emoji: '🍰', group: 'Food & Drink' },
  // Property & Auto
  { value: 'realestate', label: 'Real Estate', emoji: '🏠', group: 'Property' },
  { value: 'architecture', label: 'Architecture / Interior', emoji: '🏗️', group: 'Property' },
  { value: 'automotive', label: 'Automotive / Cars', emoji: '🚗', group: 'Property' },
  // Tech & Business
  { value: 'tech', label: 'Tech / Developer', emoji: '💻', group: 'Tech & Business' },
  { value: 'saas', label: 'SaaS / Software', emoji: '☁️', group: 'Tech & Business' },
  { value: 'startup', label: 'Startup / Landing Page', emoji: '🚀', group: 'Tech & Business' },
  { value: 'agency', label: 'Agency / Consulting', emoji: '🏢', group: 'Tech & Business' },
  // Creative
  { value: 'portfolio', label: 'Portfolio / Personal', emoji: '🎨', group: 'Creative' },
  { value: 'photography', label: 'Photography / Gallery', emoji: '📷', group: 'Creative' },
  { value: 'music', label: 'Music / Audio', emoji: '🎵', group: 'Creative' },
  { value: 'gaming', label: 'Gaming / Esports', emoji: '🎮', group: 'Creative' },
  { value: 'wedding', label: 'Wedding / Events', emoji: '💒', group: 'Creative' },
  // Content & Media
  { value: 'blog', label: 'Blog / Magazine', emoji: '✍️', group: 'Content & Media' },
  { value: 'news', label: 'News / Media', emoji: '📰', group: 'Content & Media' },
  { value: 'education', label: 'Education / Courses', emoji: '🎓', group: 'Content & Media' },
  { value: 'books', label: 'Books / Library', emoji: '📚', group: 'Content & Media' },
  // Health & Lifestyle
  { value: 'fitness', label: 'Fitness / Gym', emoji: '🏋️', group: 'Health & Lifestyle' },
  { value: 'healthcare', label: 'Healthcare / Medical', emoji: '🏥', group: 'Health & Lifestyle' },
  { value: 'beauty', label: 'Beauty / Salon', emoji: '💅', group: 'Health & Lifestyle' },
  { value: 'pets', label: 'Pets / Animals', emoji: '🐾', group: 'Health & Lifestyle' },
  // Other
  { value: 'travel', label: 'Travel / Tourism', emoji: '✈️', group: 'Other' },
  { value: 'sports', label: 'Sports', emoji: '⚽', group: 'Other' },
  { value: 'nonprofit', label: 'Nonprofit / Charity', emoji: '💚', group: 'Other' },
  { value: 'general', label: 'General / Other', emoji: '🌐', group: 'Other' },
]

interface SketchCanvasProps {
  sketchImage: string | null
  setSketchImage: (image: string | null) => void
  setActiveTab: (tab: "upload" | "canvas" | "code" | "preview") => void
  setIsProcessing: (processing: boolean) => void
  setDetectedElements: (elements: any[]) => void
  setGeneratedCode: (code: string) => void
  showAnnotations?: boolean
  detectedElements?: any[]
  onElementUpdate?: (elementId: string, updates: { x?: number; y?: number; width?: number; height?: number; type?: string; label?: string }) => void
  onElementDelete?: (elementId: string) => void
  onElementAdd?: (element: any) => void
  selectedElementId?: string | null
  onElementSelect?: (elementId: string | null) => void
  onRegenerateCode?: () => void
  onClearAllElements?: () => void
  selectedNiche?: WebsiteNiche
  onNicheChange?: (niche: WebsiteNiche) => void
}

export function SketchCanvas({
  sketchImage,
  setSketchImage,
  setActiveTab,
  setIsProcessing,
  setDetectedElements,
  setGeneratedCode,
  showAnnotations = false,
  detectedElements = [],
  onElementUpdate,
  onElementDelete,
  onElementAdd,
  selectedElementId,
  onElementSelect,
  onRegenerateCode,
  onClearAllElements,
  selectedNiche = 'auto',
  onNicheChange,
}: SketchCanvasProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const [processingProgress, setProcessingProgress] = useState(0)
  const [zoom, setZoom] = useState(100)
  const [selectedTool, setSelectedTool] = useState<"move" | "select" | "annotate" | "add">("move")
  const [apiKey, setApiKey] = useState(process.env.NEXT_PUBLIC_OPENROUTER_API_KEY || "")
  const [draggingElement, setDraggingElement] = useState<string | null>(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [isDrawingNew, setIsDrawingNew] = useState(false)
  const [newElementStart, setNewElementStart] = useState({ x: 0, y: 0 })
  const [newElementEnd, setNewElementEnd] = useState({ x: 0, y: 0 })
  const fileInputRef = useRef<HTMLInputElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  // processImageFile must be defined BEFORE handleDrop/handleFileSelect to avoid stale closures
  const processImageFile = useCallback(
    async (file: File) => {
      const reader = new FileReader()
      reader.onload = async (e) => {
        const imageUrl = e.target?.result as string
        setSketchImage(imageUrl)

        console.log("[Sketch2Code] Starting AI analysis...")
        console.log("[Sketch2Code] Selected niche:", selectedNiche)
        setIsProcessing(true)
        setProcessingProgress(0)

        const progressInterval = setInterval(() => {
          setProcessingProgress((prev) => {
            if (prev >= 90) {
              clearInterval(progressInterval)
              return 90
            }
            return prev + 10
          })
        }, 300)

        try {
          // Load image to canvas
          const img = new Image()
          img.src = imageUrl

          await new Promise((resolve) => {
            img.onload = resolve
          })

          const canvas = document.createElement('canvas')
          canvas.width = img.width
          canvas.height = img.height
          const ctx = canvas.getContext('2d')!
          ctx.drawImage(img, 0, 0)

          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
          const imageBase64 = canvas.toDataURL('image/png').split(',')[1]

          // Step 1: Detect regions
          const sketchAnalyzer = new SketchAnalyzer()
          const initialAnalysis = await sketchAnalyzer.analyze(
            imageData,
            canvas.width,
            canvas.height
          )

          console.log("[Sketch2Code] Detected regions:", initialAnalysis.elements.length)

          // Step 2: Classify with AI
          const deepseekAnalyzer = new DeepSeekAnalyzer(apiKey)
          const aiResult = await deepseekAnalyzer.analyzeWithAI(
            imageBase64,
            initialAnalysis.elements
          )

          console.log("[Sketch2Code] AI classification complete:", aiResult)

          // Step 3: Convert to standard format
          const finalAnalysis = deepseekAnalyzer.convertToAnalysisResult(aiResult)

          clearInterval(progressInterval)
          setProcessingProgress(100)

          const elements = finalAnalysis.elements.map((element) => ({
            id: element.id,
            type: element.type,
            x: element.x,
            y: element.y,
            width: element.width,
            height: element.height,
            confidence: element.confidence,
            label: element.label || element.type,
            properties: element.properties,
          }))

          console.log("[Sketch2Code] Final elements:", elements)
          setDetectedElements(elements)

          // Step 4: Generate code
          const currentNiche = finalAnalysis.niche || selectedNiche
          console.log(`[Sketch2Code] Generating code for niche: ${currentNiche}`)

          let generatedCode = ""
          // ONLY use Direct Vision-to-Code if the niche is 'general' or 'auto' (no specialized niche detected)
          if (currentNiche === 'general' || currentNiche === 'auto') {
            console.log("[Sketch2Code] No specialized niche found. Using Direct Vision-to-Code.")
            const visionResult = await deepseekAnalyzer.generateCodeWithVision(imageBase64, currentNiche)
            generatedCode = visionResult.content
          } else {
            console.log(`[Sketch2Code] Specialized niche detected: ${currentNiche}. Prioritizing template.`)
            generatedCode = generateReactFromDeepSeek(aiResult)
          }

          setGeneratedCode(generatedCode)

          setTimeout(() => {
            setIsProcessing(false)
            setActiveTab("canvas")
          }, 500)
        } catch (error) {
          console.error("[Sketch2Code] Analysis failed:", error)
          clearInterval(progressInterval)
          setIsProcessing(false)

          // Fallback elements
          const fallbackElements = [
            {
              id: "header",
              type: "header",
              x: 50,
              y: 50,
              width: 900,
              height: 60,
              confidence: 0.8,
              label: "Header Section",
              properties: { text: "Header Content", variant: "header" },
            },
            {
              id: "main-content",
              type: "container",
              x: 50,
              y: 150,
              width: 900,
              height: 300,
              confidence: 0.7,
              label: "Main Content Area",
              properties: { variant: "content" },
            },
            {
              id: "footer",
              type: "footer",
              x: 50,
              y: 500,
              width: 900,
              height: 50,
              confidence: 0.8,
              label: "Footer Section",
              properties: { text: "Footer Content", variant: "footer" },
            },
          ]
          setDetectedElements(fallbackElements)

          const fallbackCode = `import React from 'react';

export default function GeneratedComponent() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-200 bg-white p-4">
        <h1 className="text-xl font-bold">Header Content</h1>
      </header>
      <main className="p-8">
        <h2 className="text-2xl font-bold mb-4">Main Content</h2>
        <p>Content goes here...</p>
      </main>
      <footer className="border-t border-gray-200 bg-white p-4">
        <p className="text-gray-600">Footer Content</p>
      </footer>
    </div>
  );
}`
          setGeneratedCode(fallbackCode)
        }
      }
      reader.readAsDataURL(file)
    },
    [setSketchImage, setIsProcessing, setDetectedElements, setGeneratedCode, setActiveTab, apiKey, selectedNiche],
  )

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)

    const files = Array.from(e.dataTransfer.files)
    const imageFile = files.find((file) => file.type.startsWith("image/"))

    if (imageFile) {
      processImageFile(imageFile)
    }
  }, [processImageFile])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith("image/")) {
      processImageFile(file)
    }
  }, [processImageFile])

  const tools = [
    { id: "move", icon: Move, label: "Move" },
    { id: "select", icon: Square, label: "Select" },
    { id: "annotate", icon: Type, label: "Annotate" },
    { id: "add", icon: Plus, label: "Add Element" },
  ] as const

  // Drag handlers for elements
  const handleElementMouseDown = (e: React.MouseEvent, elementId: string) => {
    if (selectedTool !== 'select') return
    e.stopPropagation()

    const element = detectedElements.find(el => el.id === elementId)
    if (!element) return

    onElementSelect?.(elementId)
    setDraggingElement(elementId)

    const rect = containerRef.current?.getBoundingClientRect()
    if (rect) {
      const scale = zoom / 100
      setDragOffset({
        x: (e.clientX - rect.left) / scale - element.x,
        y: (e.clientY - rect.top) / scale - element.y
      })
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (draggingElement && selectedTool === 'select') {
      const rect = containerRef.current?.getBoundingClientRect()
      if (rect) {
        const scale = zoom / 100
        const newX = Math.max(0, (e.clientX - rect.left) / scale - dragOffset.x)
        const newY = Math.max(0, (e.clientY - rect.top) / scale - dragOffset.y)

        onElementUpdate?.(draggingElement, { x: newX, y: newY })
      }
    } else if (isDrawingNew && selectedTool === 'add') {
      const rect = containerRef.current?.getBoundingClientRect()
      if (rect) {
        const scale = zoom / 100
        setNewElementEnd({
          x: (e.clientX - rect.left) / scale,
          y: (e.clientY - rect.top) / scale
        })
      }
    }
  }

  const handleMouseUp = () => {
    if (draggingElement) {
      setDraggingElement(null)
    }
    if (isDrawingNew && selectedTool === 'add') {
      const width = Math.abs(newElementEnd.x - newElementStart.x)
      const height = Math.abs(newElementEnd.y - newElementStart.y)

      if (width > 20 && height > 20) {
        const newElement = {
          id: `element-${Date.now()}`,
          type: 'container',
          x: Math.min(newElementStart.x, newElementEnd.x),
          y: Math.min(newElementStart.y, newElementEnd.y),
          width,
          height,
          confidence: 1,
          label: 'New Element',
        }
        onElementAdd?.(newElement)
      }
      setIsDrawingNew(false)
    }
  }

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (selectedTool === 'add') {
      const rect = containerRef.current?.getBoundingClientRect()
      if (rect) {
        const scale = zoom / 100
        const x = (e.clientX - rect.left) / scale
        const y = (e.clientY - rect.top) / scale
        setNewElementStart({ x, y })
        setNewElementEnd({ x, y })
        setIsDrawingNew(true)
      }
    } else if (selectedTool === 'select') {
      onElementSelect?.(null) // Deselect when clicking canvas
    }
  }

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // Don't handle keys when focused on input/textarea elements
    const target = e.target as HTMLElement
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
      return
    }

    if (e.key === 'Delete' || e.key === 'Backspace') {
      if (selectedElementId) {
        e.preventDefault()
        onElementDelete?.(selectedElementId)
        onElementSelect?.(null)
      }
    }
  }, [selectedElementId, onElementDelete, onElementSelect])

  // Add keyboard listener
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  if (!sketchImage) {
    return (
      <div className="flex-1 flex flex-col">
        <div className="border-b border-border p-4">
          <h2 className="text-lg font-semibold">Upload Your Sketch</h2>
          <p className="text-sm text-muted-foreground">
            Upload a hand-drawn wireframe or sketch to convert it into code
          </p>
        </div>

        <div className="flex-1 p-6 overflow-y-auto">

          <Card
            className={cn(
              "border-2 border-dashed transition-colors min-h-[350px]",
              isDragOver ? "border-primary bg-primary/5" : "border-muted-foreground/25",
            )}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="h-full flex flex-col items-center justify-center p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Upload className="w-8 h-8 text-primary" />
              </div>

              <h3 className="text-xl font-semibold mb-2">Drop your sketch here</h3>
              <p className="text-muted-foreground mb-6 max-w-sm">
                Drag and drop your wireframe image, or click to browse files. Supports JPG, PNG, and other image
                formats.
              </p>

              <div className="flex gap-3">
                <Button onClick={() => fileInputRef.current?.click()}>
                  <FileImage className="w-4 h-4 mr-2" />
                  Browse Files
                </Button>
              </div>

              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />

              <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
                <div className="text-center">
                  <div className="w-12 h-12 bg-chart-1/10 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <Zap className="w-6 h-6 text-chart-1" />
                  </div>
                  <p className="text-xs text-muted-foreground">AI-Powered Detection</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-chart-2/10 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <FileImage className="w-6 h-6 text-chart-2" />
                  </div>
                  <p className="text-xs text-muted-foreground">Multiple Formats</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-chart-3/10 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <RotateCcw className="w-6 h-6 text-chart-3" />
                  </div>
                  <p className="text-xs text-muted-foreground">Real-time Preview</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col">
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">{showAnnotations ? "Sketch Analysis" : "Processing Sketch"}</h2>
            <p className="text-sm text-muted-foreground">
              {showAnnotations ? `Detected ${detectedElements.length} UI elements` : "Analyzing your wireframe with AI"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="secondary">{zoom}%</Badge>
            <Button variant="ghost" size="sm" onClick={() => setZoom(Math.max(25, zoom - 25))}>
              <ZoomOut className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setZoom(Math.min(200, zoom + 25))}>
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setSketchImage(null)}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {processingProgress > 0 && processingProgress < 100 && (
          <div className="mt-3">
            <Progress value={processingProgress} className="h-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {processingProgress < 30
                ? "Detecting regions..."
                : processingProgress < 60
                  ? "AI classifying elements..."
                  : processingProgress < 90
                    ? "Generating code structure..."
                    : "Finalizing component..."}
            </p>
          </div>
        )}
      </div>

      {showAnnotations && (
        <div className="border-b border-border p-2">
          <div className="flex items-center gap-1">
            {tools.map((tool) => (
              <Button
                key={tool.id}
                variant={selectedTool === tool.id ? "default" : "ghost"}
                size="sm"
                onClick={() => setSelectedTool(tool.id)}
              >
                <tool.icon className="w-4 h-4 mr-1" />
                {tool.label}
              </Button>
            ))}

            {/* Separator */}
            <div className="w-px h-6 bg-border mx-2" />


            {/* Regenerate Code Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onRegenerateCode?.()}
              className="text-green-600 hover:text-green-700 hover:bg-green-50"
            >
              <RefreshCw className="w-4 h-4 mr-1" />
              Apply Changes
            </Button>

            {/* Clear All Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onClearAllElements?.()}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <XCircle className="w-4 h-4 mr-1" />
              Clear All
            </Button>
          </div>
        </div>
      )}

      <div
        className="flex-1 overflow-auto bg-muted/20 sketch-canvas"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div className="p-8">
          <div
            ref={containerRef}
            className={cn(
              "relative mx-auto bg-white rounded-lg shadow-lg",
              selectedTool === 'add' && "cursor-crosshair",
              selectedTool === 'select' && "cursor-pointer"
            )}
            style={{
              transform: `scale(${zoom / 100})`,
              transformOrigin: "top left",
            }}
            onMouseDown={handleCanvasMouseDown}
          >
            <img
              src={sketchImage || "/placeholder.svg"}
              alt="Uploaded sketch"
              className="max-w-full h-auto rounded-lg pointer-events-none"
            />

            {showAnnotations &&
              detectedElements.map((element) => (
                <div
                  key={element.id}
                  className={cn(
                    "absolute border-2 rounded transition-all",
                    selectedElementId === element.id
                      ? "border-blue-500 bg-blue-500/20 ring-2 ring-blue-500 ring-offset-2"
                      : "border-primary bg-primary/10 hover:border-blue-400 hover:bg-blue-400/10",
                    draggingElement === element.id && "opacity-70",
                    selectedTool === 'select' && "cursor-move"
                  )}
                  style={{
                    left: element.x,
                    top: element.y,
                    width: element.width,
                    height: element.height,
                  }}
                  onMouseDown={(e) => handleElementMouseDown(e, element.id)}
                >
                  <div className={cn(
                    "absolute -top-6 left-0 text-xs px-2 py-1 rounded whitespace-nowrap flex items-center gap-1",
                    selectedElementId === element.id
                      ? "bg-blue-500 text-white"
                      : "bg-primary text-primary-foreground"
                  )}>
                    {selectedTool === 'select' && (
                      <GripVertical className="w-3 h-3 opacity-60" />
                    )}
                    {element.label} ({Math.round(element.confidence * 100)}%)
                  </div>

                  {/* Resize handles for selected element */}
                  {selectedElementId === element.id && selectedTool === 'select' && (
                    <>
                      <div className="absolute -right-1 -bottom-1 w-3 h-3 bg-blue-500 rounded-sm cursor-se-resize" />
                      <div className="absolute -left-1 -bottom-1 w-3 h-3 bg-blue-500 rounded-sm cursor-sw-resize" />
                      <div className="absolute -right-1 -top-1 w-3 h-3 bg-blue-500 rounded-sm cursor-ne-resize" />
                      <div className="absolute -left-1 -top-1 w-3 h-3 bg-blue-500 rounded-sm cursor-nw-resize" />
                    </>
                  )}
                </div>
              ))}

            {/* Preview rectangle when drawing new element */}
            {isDrawingNew && (
              <div
                className="absolute border-2 border-dashed border-blue-500 bg-blue-500/10 rounded"
                style={{
                  left: Math.min(newElementStart.x, newElementEnd.x),
                  top: Math.min(newElementStart.y, newElementEnd.y),
                  width: Math.abs(newElementEnd.x - newElementStart.x),
                  height: Math.abs(newElementEnd.y - newElementStart.y),
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
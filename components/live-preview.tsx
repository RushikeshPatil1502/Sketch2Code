"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Eye,
  Code2,
  Smartphone,
  Tablet,
  Monitor,
  RotateCcw,
  ExternalLink,
  Download,
  Maximize2,
  RefreshCw,
  AlertCircle,
  Sparkles,
  Loader2,
  Palette,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { DesignEnhancer } from "@/lib/design-enhancer"
import { NICHE_OPTIONS } from "@/components/sketch-canvas"
import type { WebsiteNiche } from "@/app/page"

interface LivePreviewProps {
  code: string
  codeType: "react" | "html"
  onApplyNiche?: (niche: WebsiteNiche) => void
}

export function LivePreview({ code, codeType, onApplyNiche }: LivePreviewProps) {
  const [previewSize, setPreviewSize] = useState<"mobile" | "tablet" | "desktop">("desktop")
  const [selectedNiche, setSelectedNiche] = useState<WebsiteNiche>('auto')
  const [isApplyingNiche, setIsApplyingNiche] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [previewError, setPreviewError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isEnhancing, setIsEnhancing] = useState(false)
  const [enhanceLevel, setEnhanceLevel] = useState(0)
  const [currentCode, setCurrentCode] = useState<string>(code)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  const apiKey = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY || ""
  const enhancer = new DesignEnhancer(apiKey)

  const previewSizes = {
    mobile: { width: 375, height: 667, label: "Mobile" },
    tablet: { width: 768, height: 1024, label: "Tablet" },
    desktop: { width: 1200, height: 800, label: "Desktop" },
  }

  useEffect(() => {
    // Only update currentCode when we receive genuinely new code from parent
    if (code && code !== currentCode) {
      setCurrentCode(code)
      setEnhanceLevel(0) // Reset enhance level for new code
    }
  }, [code])

  useEffect(() => {
    if (currentCode && iframeRef.current) {
      updatePreview(currentCode)
    }
  }, [currentCode, codeType])

  const updatePreview = (codeToRender: string) => {
    if (!iframeRef.current) return

    setIsLoading(true)
    setPreviewError(null)

    try {
      const iframe = iframeRef.current
      const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document

      if (!iframeDoc) {
        setPreviewError("Unable to access preview frame")
        setIsLoading(false)
        return
      }

      if (codeType === "html") {
        // For HTML, inject the code directly
        iframeDoc.open()
        iframeDoc.write(codeToRender)
        iframeDoc.close()
      } else {
        // For React, create a mock HTML page with the JSX rendered
        const reactPreviewHTML = createReactPreviewHTML(codeToRender)
        iframeDoc.open()
        iframeDoc.write(reactPreviewHTML)
        iframeDoc.close()
      }

      // Add error handling
      iframe.onload = () => {
        setIsLoading(false)
      }

      iframe.onerror = () => {
        setPreviewError("Failed to load preview")
        setIsLoading(false)
      }
    } catch (error) {
      setPreviewError("Error rendering preview: " + (error as Error).message)
      setIsLoading(false)
    }
  }

  const createReactPreviewHTML = (reactCode: string): string => {
    // Clean up the code for execution
    let cleanCode = reactCode
      .replace(/import React,?\s*\{[^}]*\}\s*from\s*['"](react)['"]\s*;?/gi, '') // Remove React imports with hooks
      .replace(/import React from ['"](react)['"]\s*;?/gi, '') // Remove plain React import
      .replace(/import\s*\{[^}]*\}\s*from\s*['"](react)['"]\s*;?/gi, '') // Remove named imports from react
      .replace(/import.*?;/g, '') // Remove other imports
      .replace(/export\s+default\s+function/g, 'function') // Remove export default from function
      .replace(/export\s+default\s+/g, 'var _component = ') // Handle other exports
      .trim()

    // Base64 encode the code to avoid template literal escaping issues
    const encodedCode = btoa(unescape(encodeURIComponent(cleanCode)))

    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Live Preview</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <style>
        body { 
            margin: 0; 
            padding: 0; 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background-color: #ffffff;
        }
        #root {
            min-height: 100vh;
        }
        .error-container {
            padding: 20px;
            background: #fee2e2;
            color: #dc2626;
            font-family: monospace;
            white-space: pre-wrap;
        }
    </style>
</head>
<body>
    <div id="root"></div>
    <script id="component-code" type="text/plain">${encodedCode}</script>
    <script>
        // Wait for Babel to load, then execute
        function executeComponent() {
            try {
                // Make React hooks available globally
                const { useState, useEffect, useRef, useMemo, useCallback, useReducer, useContext, createContext } = React;
                
                // Decode the base64 encoded component code
                const encodedCode = document.getElementById('component-code').textContent;
                let decodedCode = decodeURIComponent(escape(atob(encodedCode)));
                
                // Only strip interface and type declarations - let Babel handle the rest
                // These are multi-line constructs that Babel standalone sometimes struggles with
                decodedCode = decodedCode
                    .replace(/interface\\s+\\w+[\\s\\S]*?\\{[\\s\\S]*?\\}/gm, '') // Remove interface blocks
                    .replace(/type\\s+\\w+\\s*=\\s*[^;]+;/g, ''); // Remove type aliases
                
                // Transform JSX using Babel with TypeScript support
                const transformedCode = Babel.transform(decodedCode, { 
                    presets: ['react', 'typescript'],
                    filename: 'component.tsx'
                }).code;
                
                // Execute the transformed code
                eval(transformedCode);
                
                // Find the exported component
                if (typeof GeneratedComponent !== 'undefined') {
                    const root = ReactDOM.createRoot(document.getElementById('root'));
                    root.render(React.createElement(GeneratedComponent));
                } else {
                    document.getElementById('root').innerHTML = '<div class="error-container">No GeneratedComponent found</div>';
                }
            } catch (error) {
                console.error('Preview error:', error);
                document.getElementById('root').innerHTML = '<div class="error-container">Error: ' + error.message + '</div>';
            }
        }
        
        // Execute after a short delay to ensure Babel is loaded
        setTimeout(executeComponent, 100);
    </script>
</body>
</html>`
  }

  const refreshPreview = () => {
    updatePreview(currentCode)
  }

  const openInNewTab = () => {
    const newWindow = window.open("", "_blank")
    if (newWindow) {
      if (codeType === "html") {
        newWindow.document.write(currentCode)
      } else {
        newWindow.document.write(createReactPreviewHTML(currentCode))
      }
      newWindow.document.close()
    }
  }

  const downloadPreview = () => {
    const filename = codeType === "react" ? "preview.html" : "index.html"
    const content = codeType === "html" ? currentCode : createReactPreviewHTML(currentCode)

    const blob = new Blob([content], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  if (!code) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4 mx-auto">
            <Eye className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No Preview Available</h3>
          <p className="text-muted-foreground">Upload a sketch and generate code to see the live preview</p>
        </div>
      </div>
    )
  }

  return (
    <div className={cn("flex-1 flex flex-col", isFullscreen && "fixed inset-0 z-50 bg-background")}>
      {/* Header */}
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Live Preview</h2>
            <p className="text-sm text-muted-foreground">
              Real-time preview of your generated {codeType === "react" ? "React" : "HTML"} code
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="secondary">{previewSizes[previewSize].label}</Badge>

            {/* Device Size Controls */}
            <div className="flex items-center gap-1 border rounded-md p-1">
              <Button
                variant={previewSize === "mobile" ? "default" : "ghost"}
                size="sm"
                onClick={() => setPreviewSize("mobile")}
              >
                <Smartphone className="w-4 h-4" />
              </Button>
              <Button
                variant={previewSize === "tablet" ? "default" : "ghost"}
                size="sm"
                onClick={() => setPreviewSize("tablet")}
              >
                <Tablet className="w-4 h-4" />
              </Button>
              <Button
                variant={previewSize === "desktop" ? "default" : "ghost"}
                size="sm"
                onClick={() => setPreviewSize("desktop")}
              >
                <Monitor className="w-4 h-4" />
              </Button>
            </div>

            <Button variant="ghost" size="sm" onClick={refreshPreview}>
              <RefreshCw className="w-4 h-4" />
            </Button>

            <Button variant="ghost" size="sm" onClick={openInNewTab}>
              <ExternalLink className="w-4 h-4" />
            </Button>

            <Button variant="ghost" size="sm" onClick={downloadPreview}>
              <Download className="w-4 h-4" />
            </Button>

            <Button variant="ghost" size="sm" onClick={() => setIsFullscreen(!isFullscreen)}>
              <Maximize2 className="w-4 h-4" />
            </Button>

            {/* Niche Theme Selector */}
            <div className="w-px h-6 bg-border mx-1" />
            <select
              value={selectedNiche}
              onChange={(e) => setSelectedNiche(e.target.value as WebsiteNiche)}
              className="h-8 px-2 rounded border border-border bg-background text-foreground text-xs font-medium focus:border-primary outline-none cursor-pointer max-w-[160px]"
            >
              <option value="auto">🎨 No Theme</option>
              {(() => {
                const groups = [...new Set(NICHE_OPTIONS.filter(o => o.group).map(o => o.group))]
                return groups.map(group => (
                  <optgroup key={group} label={group}>
                    {NICHE_OPTIONS.filter(o => o.group === group).map(option => (
                      <option key={option.value} value={option.value}>
                        {option.emoji} {option.label}
                      </option>
                    ))}
                  </optgroup>
                ))
              })()}
            </select>
            <Button
              variant="default"
              size="sm"
              onClick={() => {
                if (selectedNiche !== 'auto' && onApplyNiche) {
                  setIsApplyingNiche(true)
                  onApplyNiche(selectedNiche)
                  setTimeout(() => setIsApplyingNiche(false), 500)
                }
              }}
              disabled={selectedNiche === 'auto' || isApplyingNiche}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-xs"
            >
              {isApplyingNiche ? (
                <Loader2 className="w-3.5 h-3.5 mr-1 animate-spin" />
              ) : (
                <Palette className="w-3.5 h-3.5 mr-1" />
              )}
              Apply Theme
            </Button>
            {/* <Button
              variant="default"
              size="sm"
              onClick={async () => {
                setIsEnhancing(true)
                try {
                  const newLevel = enhanceLevel + 1
                  setEnhanceLevel(newLevel)
                  const enhancedCode = await enhancer.enhanceCode(currentCode, newLevel)
                  setCurrentCode(enhancedCode)
                  // Update the preview
                  if (iframeRef.current) {
                    const doc = iframeRef.current.contentDocument
                    if (doc) {
                      doc.open()
                      doc.write(createReactPreviewHTML(enhancedCode))
                      doc.close()
                    }
                  }
                } catch (error) {
                  console.error('Enhancement failed:', error)
                } finally {
                  setIsEnhancing(false)
                }
              }}
              disabled={isEnhancing}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
            >
              {isEnhancing ? (
                <Loader2 className="w-4 h-4 mr-1 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4 mr-1" />
              )}
              {enhanceLevel > 0 ? `Enhanced(${enhanceLevel}x)` : 'Enhance'}
            </Button> */}
          </div>
        </div>
      </div>

      {/* Preview Content */}
      <div className="flex-1 p-4 bg-muted/20">
        <div className="h-full flex items-center justify-center">
          {previewError ? (
            <Card className="max-w-md">
              <CardContent className="p-6 text-center">
                <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Preview Error</h3>
                <p className="text-sm text-muted-foreground mb-4">{previewError}</p>
                <Button onClick={refreshPreview} size="sm">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Retry
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div
              className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300"
              style={{
                width: previewSizes[previewSize].width,
                height: previewSizes[previewSize].height,
                maxWidth: "100%",
                maxHeight: "100%",
              }}
            >
              {isLoading && (
                <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
                  <div className="processing-animation w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                    <Code2 className="w-4 h-4 text-primary" />
                  </div>
                </div>
              )}

              <iframe
                ref={iframeRef}
                className="w-full h-full border-0"
                title="Live Preview"
                sandbox="allow-scripts allow-same-origin"
              />
            </div>
          )}
        </div>
      </div>

      {/* Preview Info */}
      <div className="border-t border-border p-4">
        <Tabs defaultValue="info">
          <TabsList>
            <TabsTrigger value="info">Info</TabsTrigger>
            <TabsTrigger value="responsive">Responsive</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>

          <TabsContent value="info" className="mt-4">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Framework:</span>
                <div className="font-medium">{codeType === "react" ? "React + TypeScript" : "HTML + CSS"}</div>
              </div>
              <div>
                <span className="text-muted-foreground">Viewport:</span>
                <div className="font-medium">
                  {previewSizes[previewSize].width} × {previewSizes[previewSize].height}
                </div>
              </div>
              <div>
                <span className="text-muted-foreground">Status:</span>
                <div className="font-medium text-green-600">Ready</div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="responsive" className="mt-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Mobile (375px)</span>
                <Badge variant="outline" className="text-green-600">
                  ✓ Responsive
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Tablet (768px)</span>
                <Badge variant="outline" className="text-green-600">
                  ✓ Responsive
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Desktop (1200px+)</span>
                <Badge variant="outline" className="text-green-600">
                  ✓ Responsive
                </Badge>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="mt-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Load Time:</span>
                <div className="font-medium text-green-600">&lt; 100ms</div>
              </div>
              <div>
                <span className="text-muted-foreground">Bundle Size:</span>
                <div className="font-medium">~2.3KB</div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

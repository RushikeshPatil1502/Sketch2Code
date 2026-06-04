"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Copy, Download, Play, Settings, Code2, Smartphone, Monitor, Tablet, Zap, Palette } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"
import { AdvancedEditor } from "./advanced-editor"

interface CodeEditorProps {
  code: string
  setCode: (code: string) => void
  codeType: "react" | "html"
  isProcessing: boolean
  analysisResult?: any // Added analysis result for theme colors
}

export function CodeEditor({ code, setCode, codeType, isProcessing, analysisResult }: CodeEditorProps) {
  const [activeTab, setActiveTab] = useState<"code" | "settings" | "theme">("code") // Added theme tab
  const [framework, setFramework] = useState<"react" | "html">(codeType)
  const [styling, setStyling] = useState<"tailwind" | "css">("tailwind")
  const [componentLibrary, setComponentLibrary] = useState<"shadcn" | "none">("shadcn")
  const [previewSize, setPreviewSize] = useState<"mobile" | "tablet" | "desktop">("desktop")
  const [useAdvancedEditor, setUseAdvancedEditor] = useState(false)
  const [selectedTheme, setSelectedTheme] = useState<"default" | "custom">("default")
  const [customColors, setCustomColors] = useState({
    primary: "#3b82f6",
    secondary: "#64748b",
    background: "#ffffff",
    text: "#1f2937",
  })

  useEffect(() => {
    setFramework(codeType)
  }, [codeType])

  useEffect(() => {
    if (analysisResult?.colors) {
      setCustomColors({
        primary: analysisResult.colors.primary || "#3b82f6",
        secondary: analysisResult.colors.secondary || "#64748b",
        background: analysisResult.colors.background || "#ffffff",
        text: analysisResult.colors.text || "#1f2937",
      })
    }
  }, [analysisResult])

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code)
      // You could add a toast notification here
    } catch (err) {
      console.error("Failed to copy code:", err)
    }
  }

  const downloadCode = () => {
    const filename = framework === "react" ? "component.tsx" : "index.html"
    const blob = new Blob([code], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const formatCode = () => {
    // Simple code formatting - in a real app you'd use prettier or similar
    const formatted = code.replace(/></g, ">\n<").replace(/\s+/g, " ").trim()
    setCode(formatted)
  }

  const applyTheme = () => {
    if (selectedTheme === "custom") {
      let themedCode = code

      // Replace color values in the code
      themedCode = themedCode.replace(/bg-blue-600/g, `bg-[${customColors.primary}]`)
      themedCode = themedCode.replace(/text-blue-600/g, `text-[${customColors.primary}]`)
      themedCode = themedCode.replace(/border-blue-600/g, `border-[${customColors.primary}]`)
      themedCode = themedCode.replace(/bg-gray-600/g, `bg-[${customColors.secondary}]`)
      themedCode = themedCode.replace(/text-gray-600/g, `text-[${customColors.secondary}]`)
      themedCode = themedCode.replace(/bg-white/g, `bg-[${customColors.background}]`)
      themedCode = themedCode.replace(/text-gray-900/g, `text-[${customColors.text}]`)

      setCode(themedCode)
    }
  }

  if (isProcessing) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="processing-animation w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-4 mx-auto">
            <Code2 className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Generating Code</h3>
          <p className="text-muted-foreground">
            Converting your sketch into {codeType === "react" ? "React" : "HTML/CSS"} code...
          </p>
        </div>
      </div>
    )
  }

  if (useAdvancedEditor) {
    return (
      <AdvancedEditor
        code={code}
        setCode={setCode}
        codeType={codeType}
        onPreview={() => {
          /* Handle preview */
        }}
      />
    )
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Code Editor</h2>
            <p className="text-sm text-muted-foreground">Edit and customize your generated code</p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={useAdvancedEditor ? "default" : "outline"}
              size="sm"
              onClick={() => setUseAdvancedEditor(!useAdvancedEditor)}
            >
              <Zap className="w-4 h-4 mr-2" />
              {useAdvancedEditor ? "Simple Editor" : "Advanced Editor"}
            </Button>

            <Badge variant="secondary">{framework === "react" ? "React + TypeScript" : "HTML + CSS"}</Badge>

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

            <Button variant="ghost" size="sm" onClick={copyToClipboard}>
              <Copy className="w-4 h-4" />
            </Button>

            <Button variant="ghost" size="sm" onClick={downloadCode}>
              <Download className="w-4 h-4" />
            </Button>

            <Button variant="ghost" size="sm" onClick={formatCode}>
              <Play className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Editor Content */}
      <div className="flex-1 flex">
        <div className="flex-1">
          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as "code" | "settings" | "theme")}>
            <TabsList className="m-4">
              <TabsTrigger value="code">Code</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
              <TabsTrigger value="theme">Theme</TabsTrigger>
            </TabsList>

            <TabsContent value="code" className="px-4 pb-4 h-full">
              <Card className="h-full">
                <CardContent className="p-0 h-full">
                  <div className="relative h-full">
                    <Textarea
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className="code-editor h-full min-h-[500px] font-mono text-sm resize-none border-0 focus:ring-0"
                      placeholder="Generated code will appear here..."
                      style={{
                        fontFamily: 'Consolas, "Courier New", monospace',
                        lineHeight: "1.5",
                        tabSize: 2,
                      }}
                    />
                    <div className="absolute top-2 right-2">
                      <Badge variant="outline" className="text-xs">
                        {codeType === "react" ? "TSX" : "HTML"}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="px-4 pb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Framework</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Output Type</label>
                      <Select value={framework} onValueChange={(value: "react" | "html") => setFramework(value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="react">React + TypeScript</SelectItem>
                          <SelectItem value="html">HTML + CSS</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Styling</label>
                      <Select value={styling} onValueChange={(value: "tailwind" | "css") => setStyling(value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tailwind">Tailwind CSS</SelectItem>
                          <SelectItem value="css">Plain CSS</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Components</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Component Library</label>
                      <Select
                        value={componentLibrary}
                        onValueChange={(value: "shadcn" | "none") => setComponentLibrary(value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="shadcn">shadcn/ui</SelectItem>
                          <SelectItem value="none">None (Plain HTML)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Features</label>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span className="text-sm">Responsive Design</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked className="rounded" />
                          <span className="text-sm">Accessibility</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">Dark Mode</span>
                        </label>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-4">
                <Button className="w-full">
                  <Settings className="w-4 h-4 mr-2" />
                  Apply Settings & Regenerate
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="theme" className="px-4 pb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Palette className="w-4 h-4" />
                      Color Theme
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Theme Type</label>
                      <Select
                        value={selectedTheme}
                        onValueChange={(value: "default" | "custom") => setSelectedTheme(value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="default">Default Theme</SelectItem>
                          <SelectItem value="custom">Custom Colors</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {selectedTheme === "custom" && (
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm font-medium mb-1 block">Primary Color</label>
                          <div className="flex items-center gap-2">
                            <input
                              type="color"
                              value={customColors.primary}
                              onChange={(e) => setCustomColors((prev) => ({ ...prev, primary: e.target.value }))}
                              className="w-8 h-8 rounded border"
                            />
                            <input
                              type="text"
                              value={customColors.primary}
                              onChange={(e) => setCustomColors((prev) => ({ ...prev, primary: e.target.value }))}
                              className="flex-1 px-2 py-1 text-sm border rounded"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-1 block">Secondary Color</label>
                          <div className="flex items-center gap-2">
                            <input
                              type="color"
                              value={customColors.secondary}
                              onChange={(e) => setCustomColors((prev) => ({ ...prev, secondary: e.target.value }))}
                              className="w-8 h-8 rounded border"
                            />
                            <input
                              type="text"
                              value={customColors.secondary}
                              onChange={(e) => setCustomColors((prev) => ({ ...prev, secondary: e.target.value }))}
                              className="flex-1 px-2 py-1 text-sm border rounded"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-1 block">Background Color</label>
                          <div className="flex items-center gap-2">
                            <input
                              type="color"
                              value={customColors.background}
                              onChange={(e) => setCustomColors((prev) => ({ ...prev, background: e.target.value }))}
                              className="w-8 h-8 rounded border"
                            />
                            <input
                              type="text"
                              value={customColors.background}
                              onChange={(e) => setCustomColors((prev) => ({ ...prev, background: e.target.value }))}
                              className="flex-1 px-2 py-1 text-sm border rounded"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-1 block">Text Color</label>
                          <div className="flex items-center gap-2">
                            <input
                              type="color"
                              value={customColors.text}
                              onChange={(e) => setCustomColors((prev) => ({ ...prev, text: e.target.value }))}
                              className="w-8 h-8 rounded border"
                            />
                            <input
                              type="text"
                              value={customColors.text}
                              onChange={(e) => setCustomColors((prev) => ({ ...prev, text: e.target.value }))}
                              className="flex-1 px-2 py-1 text-sm border rounded"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Preview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 rounded border" style={{ backgroundColor: customColors.background }}>
                        <h3 className="font-semibold mb-2" style={{ color: customColors.text }}>
                          Theme Preview
                        </h3>
                        <button
                          className="px-3 py-1 rounded text-white text-sm mr-2"
                          style={{ backgroundColor: customColors.primary }}
                        >
                          Primary Button
                        </button>
                        <button
                          className="px-3 py-1 rounded text-white text-sm"
                          style={{ backgroundColor: customColors.secondary }}
                        >
                          Secondary Button
                        </button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-4">
                <Button onClick={applyTheme} className="w-full">
                  <Palette className="w-4 h-4 mr-2" />
                  Apply Theme to Code
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

"use client"

import type React from "react"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Download,
  Share2,
  Save,
  Package,
  Code2,
  Globe,
  FileText,
  Github,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react"
import { exportSystem, type ExportOptions } from "@/lib/export-system"

interface ExportDialogProps {
  code: string
  codeType: "react" | "html"
  trigger: React.ReactNode
}

export function ExportDialog({ code, codeType, trigger }: ExportDialogProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<"export" | "share" | "template">("export")
  const [isExporting, setIsExporting] = useState(false)
  const [exportOptions, setExportOptions] = useState<ExportOptions>({
    format: "react-project",
    includeAssets: true,
    includeTests: false,
    includeDocs: true,
    minify: false,
    typescript: true,
    styling: "tailwind",
    componentLibrary: "shadcn",
  })
  const [shareLink, setShareLink] = useState("")
  const [templateName, setTemplateName] = useState("")
  const [templateDescription, setTemplateDescription] = useState("")
  const [templateCategory, setTemplateCategory] = useState<
    "landing" | "dashboard" | "ecommerce" | "blog" | "portfolio" | "saas"
  >("portfolio")
  const [copied, setCopied] = useState(false)

  const exportFormats = [
    {
      id: "react-project",
      name: "React Project",
      description: "Complete React project with Vite",
      icon: <Code2 className="w-5 h-5" />,
      size: "~50KB",
    },
    {
      id: "html-bundle",
      name: "HTML Bundle",
      description: "Static HTML with CSS and JS",
      icon: <Globe className="w-5 h-5" />,
      size: "~15KB",
    },
    {
      id: "next-app",
      name: "Next.js App",
      description: "Full Next.js application",
      icon: <Package className="w-5 h-5" />,
      size: "~80KB",
    },
    {
      id: "single-file",
      name: "Single HTML File",
      description: "Everything in one file",
      icon: <FileText className="w-5 h-5" />,
      size: "~5KB",
    },
  ]

  const handleExport = async () => {
    setIsExporting(true)

    try {
      const blob = await exportSystem.exportProject(code, exportOptions)

      // Download the file
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `sketch2app-export-${exportOptions.format}.zip`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      setIsOpen(false)
    } catch (error) {
      console.error("Export failed:", error)
    } finally {
      setIsExporting(false)
    }
  }

  const handleGenerateShareLink = async () => {
    const link = await exportSystem.generateShareableLink(code, {
      framework: codeType,
      timestamp: Date.now(),
    })
    setShareLink(link)
  }

  const handleSaveTemplate = async () => {
    if (!templateName.trim()) return

    await exportSystem.saveTemplate(templateName, code, {
      description: templateDescription,
      category: templateCategory,
      framework: codeType,
      features: ["Responsive", "Modern Design"],
      complexity: "medium",
    })

    setIsOpen(false)
  }

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Export Your Project</DialogTitle>
          <DialogDescription>Choose how you want to export and share your generated code</DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="export">Export</TabsTrigger>
            <TabsTrigger value="share">Share</TabsTrigger>
            <TabsTrigger value="template">Save Template</TabsTrigger>
          </TabsList>

          <TabsContent value="export" className="space-y-6">
            {/* Export Format Selection */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Choose Export Format</h3>
              <div className="grid grid-cols-2 gap-4">
                {exportFormats.map((format) => (
                  <Card
                    key={format.id}
                    className={`cursor-pointer transition-colors ${
                      exportOptions.format === format.id ? "ring-2 ring-primary" : ""
                    }`}
                    onClick={() => setExportOptions((prev) => ({ ...prev, format: format.id as any }))}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="text-primary">{format.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-medium">{format.name}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{format.description}</p>
                          <Badge variant="outline" className="text-xs">
                            {format.size}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Export Options */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Export Options</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label>Framework</Label>
                    <Select
                      value={exportOptions.typescript ? "typescript" : "javascript"}
                      onValueChange={(value) =>
                        setExportOptions((prev) => ({ ...prev, typescript: value === "typescript" }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="typescript">TypeScript</SelectItem>
                        <SelectItem value="javascript">JavaScript</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Styling</Label>
                    <Select
                      value={exportOptions.styling}
                      onValueChange={(value: any) => setExportOptions((prev) => ({ ...prev, styling: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tailwind">Tailwind CSS</SelectItem>
                        <SelectItem value="css">Plain CSS</SelectItem>
                        <SelectItem value="styled-components">Styled Components</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Component Library</Label>
                    <Select
                      value={exportOptions.componentLibrary || "none"}
                      onValueChange={(value: any) =>
                        setExportOptions((prev) => ({
                          ...prev,
                          componentLibrary: value === "none" ? undefined : value,
                        }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="shadcn">shadcn/ui</SelectItem>
                        <SelectItem value="mui">Material-UI</SelectItem>
                        <SelectItem value="chakra">Chakra UI</SelectItem>
                        <SelectItem value="none">None</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Include Assets</Label>
                    <Switch
                      checked={exportOptions.includeAssets}
                      onCheckedChange={(checked) => setExportOptions((prev) => ({ ...prev, includeAssets: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Include Tests</Label>
                    <Switch
                      checked={exportOptions.includeTests}
                      onCheckedChange={(checked) => setExportOptions((prev) => ({ ...prev, includeTests: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Include Documentation</Label>
                    <Switch
                      checked={exportOptions.includeDocs}
                      onCheckedChange={(checked) => setExportOptions((prev) => ({ ...prev, includeDocs: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Minify Code</Label>
                    <Switch
                      checked={exportOptions.minify}
                      onCheckedChange={(checked) => setExportOptions((prev) => ({ ...prev, minify: checked }))}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={handleExport} disabled={isExporting} className="flex-1">
                {isExporting ? (
                  <div className="processing-animation w-4 h-4 mr-2" />
                ) : (
                  <Download className="w-4 h-4 mr-2" />
                )}
                {isExporting ? "Exporting..." : "Export Project"}
              </Button>

              <Button variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="share" className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Share Your Project</h3>

              <div className="grid gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Share2 className="w-5 h-5" />
                      Generate Share Link
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      Create a shareable link that others can use to view and fork your project
                    </p>

                    {shareLink ? (
                      <div className="flex gap-2">
                        <Input value={shareLink} readOnly className="flex-1" />
                        <Button variant="outline" onClick={() => copyToClipboard(shareLink)}>
                          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                        <Button variant="outline" onClick={() => window.open(shareLink, "_blank")}>
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <Button onClick={handleGenerateShareLink}>Generate Link</Button>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Github className="w-5 h-5" />
                      Deploy to Vercel
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      Deploy your project directly to Vercel with one click
                    </p>
                    <Button variant="outline" className="w-full bg-transparent">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Deploy to Vercel
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Code2 className="w-5 h-5" />
                      Export to CodeSandbox
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">Open your project in CodeSandbox for online editing</p>
                    <Button variant="outline" className="w-full bg-transparent">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Open in CodeSandbox
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="template" className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Save as Template</h3>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Save className="w-5 h-5" />
                    Create Template
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Template Name</Label>
                    <Input
                      placeholder="My Awesome Template"
                      value={templateName}
                      onChange={(e) => setTemplateName(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label>Description</Label>
                    <Textarea
                      placeholder="Describe what this template is for..."
                      value={templateDescription}
                      onChange={(e) => setTemplateDescription(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label>Category</Label>
                    <Select value={templateCategory} onValueChange={(value: any) => setTemplateCategory(value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="landing">Landing Page</SelectItem>
                        <SelectItem value="dashboard">Dashboard</SelectItem>
                        <SelectItem value="ecommerce">E-commerce</SelectItem>
                        <SelectItem value="blog">Blog</SelectItem>
                        <SelectItem value="portfolio">Portfolio</SelectItem>
                        <SelectItem value="saas">SaaS</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex gap-3">
                    <Button onClick={handleSaveTemplate} disabled={!templateName.trim()} className="flex-1">
                      <Save className="w-4 h-4 mr-2" />
                      Save Template
                    </Button>
                    <Button variant="outline" onClick={() => setIsOpen(false)}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}

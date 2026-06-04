"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Search, Replace, Code2, Copy, Plus, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

interface AdvancedEditorProps {
  code: string
  setCode: (code: string) => void
  codeType: "react" | "html"
  onPreview: () => void
}

export function AdvancedEditor({ code, setCode, codeType, onPreview }: AdvancedEditorProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [replaceTerm, setReplaceTerm] = useState("")
  const [showLineNumbers, setShowLineNumbers] = useState(true)
  const [wordWrap, setWordWrap] = useState(true)
  const [fontSize, setFontSize] = useState(14)
  const [selectedText, setSelectedText] = useState("")
  const [cursorPosition, setCursorPosition] = useState({ line: 1, column: 1 })

  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSearch = () => {
    if (!searchTerm || !textareaRef.current) return

    const textarea = textareaRef.current
    const text = textarea.value
    const index = text.indexOf(searchTerm)

    if (index !== -1) {
      textarea.focus()
      textarea.setSelectionRange(index, index + searchTerm.length)
    }
  }

  const handleReplace = () => {
    if (!searchTerm || !textareaRef.current) return

    const newCode = code.replace(new RegExp(searchTerm, "g"), replaceTerm)
    setCode(newCode)
  }

  const handleFormatCode = () => {
    // Simple code formatting
    const formatted = code
      .replace(/\s*{\s*/g, " {\n  ")
      .replace(/;\s*/g, ";\n  ")
      .replace(/}\s*/g, "\n}\n")
      .replace(/\n\s*\n/g, "\n")

    setCode(formatted)
  }

  const getLineNumbers = () => {
    const lines = code.split("\n")
    return lines.map((_, index) => index + 1)
  }

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCode(e.target.value)

    // Update cursor position
    const textarea = e.target
    const text = textarea.value.substring(0, textarea.selectionStart)
    const lines = text.split("\n")
    setCursorPosition({
      line: lines.length,
      column: lines[lines.length - 1].length + 1,
    })
  }

  const handleTextSelection = () => {
    if (textareaRef.current) {
      const start = textareaRef.current.selectionStart
      const end = textareaRef.current.selectionEnd
      setSelectedText(code.substring(start, end))
    }
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Editor Header */}
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div>
              <h2 className="text-lg font-semibold">Code Editor</h2>
              <p className="text-sm text-muted-foreground">
                Line {cursorPosition.line}, Column {cursorPosition.column}
                {selectedText && ` • ${selectedText.length} chars selected`}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant="secondary">{codeType.toUpperCase()}</Badge>
              <Badge variant="outline">{code.split("\n").length} lines</Badge>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={handleFormatCode}>
              <Code2 className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(code)}>
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Search and Replace */}
        <div className="flex items-center gap-2 mt-4">
          <div className="flex items-center gap-2 flex-1">
            <Search className="w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <Button variant="ghost" size="sm" onClick={handleSearch}>
              Find
            </Button>
          </div>

          <div className="flex items-center gap-2 flex-1">
            <Replace className="w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Replace..."
              value={replaceTerm}
              onChange={(e) => setReplaceTerm(e.target.value)}
              className="flex-1"
            />
            <Button variant="ghost" size="sm" onClick={handleReplace}>
              Replace All
            </Button>
          </div>
        </div>
      </div>

      {/* Editor Content */}
      <div className="flex-1 flex">
        {/* Main Editor */}
        <div className="flex-1 flex">
          {/* Line Numbers */}
          {showLineNumbers && (
            <div className="bg-muted/30 px-2 py-4 text-xs text-muted-foreground font-mono border-r">
              {getLineNumbers().map((num) => (
                <div key={num} className="h-5 leading-5">
                  {num}
                </div>
              ))}
            </div>
          )}

          {/* Code Editor */}
          <Textarea
            ref={textareaRef}
            value={code}
            onChange={handleTextareaChange}
            onSelect={handleTextSelection}
            className={cn(
              "flex-1 font-mono resize-none border-0 focus:ring-0 rounded-none",
              !wordWrap && "whitespace-nowrap overflow-x-auto",
            )}
            style={{ fontSize: `${fontSize}px`, lineHeight: "1.5" }}
            placeholder="Start typing your code..."
          />
        </div>

        {/* Editor Settings Panel */}
        <div className="w-64 border-l border-border p-4 space-y-4">
          <div className="space-y-4">
            <h3 className="font-medium">Editor Settings</h3>

            <div className="flex items-center justify-between">
              <Label>Line Numbers</Label>
              <Switch checked={showLineNumbers} onCheckedChange={setShowLineNumbers} />
            </div>

            <div className="flex items-center justify-between">
              <Label>Word Wrap</Label>
              <Switch checked={wordWrap} onCheckedChange={setWordWrap} />
            </div>

            <div className="space-y-2">
              <Label>Font Size: {fontSize}px</Label>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => setFontSize(Math.max(10, fontSize - 1))}>
                  <Minus className="w-3 h-3" />
                </Button>
                <span className="flex-1 text-center text-sm">{fontSize}</span>
                <Button variant="outline" size="sm" onClick={() => setFontSize(Math.min(24, fontSize + 1))}>
                  <Plus className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-sm border-t pt-4">
            <div className="flex justify-between">
              <span>Lines:</span>
              <span>{code.split("\n").length}</span>
            </div>
            <div className="flex justify-between">
              <span>Characters:</span>
              <span>{code.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Size:</span>
              <span>{(new Blob([code]).size / 1024).toFixed(1)} KB</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

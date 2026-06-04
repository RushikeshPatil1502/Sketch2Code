"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Trash2, Copy, GripVertical, X } from "lucide-react"

interface ElementEditorToolbarProps {
    element: {
        id: string
        type: string
        label: string
        x: number
        y: number
        width: number
        height: number
    } | null
    onTypeChange: (elementId: string, newType: string) => void
    onLabelChange: (elementId: string, newLabel: string) => void
    onDelete: (elementId: string) => void
    onDuplicate?: (elementId: string) => void
}

const ELEMENT_TYPES = [
    { value: 'header', label: '📌 Header' },
    { value: 'navbar', label: '🧭 Navbar' },
    { value: 'navigation', label: '🔗 Navigation' },
    { value: 'hero', label: '🦸 Hero Section' },
    { value: 'section', label: '📦 Section' },
    { value: 'footer', label: '📋 Footer' },
    { value: 'button', label: '🔘 Button' },
    { value: 'input', label: '✏️ Input Field' },
    { value: 'text', label: '📝 Text' },
    { value: 'heading', label: '🔤 Heading' },
    { value: 'paragraph', label: '📄 Paragraph' },
    { value: 'image', label: '🖼️ Image' },
    { value: 'container', label: '📦 Container' },
    { value: 'card', label: '🃏 Card' },
    { value: 'form', label: '📋 Form' },
    { value: 'icon', label: '⭐ Icon' },
    { value: 'checkbox', label: '☑️ Checkbox' },
    { value: 'radio', label: '🔘 Radio Button' },
    { value: 'select', label: '📋 Select/Dropdown' },
    { value: 'textarea', label: '📝 Text Area' },
    { value: 'link', label: '🔗 Link' },
    { value: 'logo', label: '🏷️ Logo' },
]

export function ElementEditorToolbar({
    element,
    onTypeChange,
    onLabelChange,
    onDelete,
    onDuplicate,
}: ElementEditorToolbarProps) {
    if (!element) return null

    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-4 duration-300">
            <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 rounded-2xl shadow-2xl shadow-black/10 p-4 flex items-center gap-4">
                {/* Drag Handle */}
                <div className="cursor-grab active:cursor-grabbing p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                    <GripVertical className="w-4 h-4 text-gray-400" />
                </div>

                {/* Element Info */}
                <div className="flex items-center gap-2 pr-4 border-r border-gray-200 dark:border-gray-700">
                    <Badge
                        variant="secondary"
                        className="font-mono text-[10px] bg-gradient-to-r from-primary/10 to-purple-500/10 text-primary border-primary/20"
                    >
                        {element.id.substring(0, 8)}
                    </Badge>
                    <span className="text-xs text-gray-500 tabular-nums">
                        {Math.round(element.width)} × {Math.round(element.height)}
                    </span>
                </div>

                {/* Type Selector */}
                <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Type</span>
                    <Select
                        value={element.type}
                        onValueChange={(value) => onTypeChange(element.id, value)}
                    >
                        <SelectTrigger className="w-[160px] h-9 text-sm bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-primary">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="max-h-[300px]">
                            {ELEMENT_TYPES.map((type) => (
                                <SelectItem key={type.value} value={type.value} className="text-sm">
                                    {type.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Label Input */}
                <div className="flex items-center gap-2 pl-4 border-l border-gray-200 dark:border-gray-700">
                    <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Label</span>
                    <input
                        type="text"
                        value={element.label}
                        onChange={(e) => onLabelChange(element.id, e.target.value)}
                        className="h-9 w-36 px-3 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        placeholder="Element label..."
                    />
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 pl-4 border-l border-gray-200 dark:border-gray-700">
                    {onDuplicate && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onDuplicate(element.id)}
                            className="h-9 px-3 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/20 transition-colors"
                            title="Duplicate element"
                        >
                            <Copy className="w-4 h-4" />
                        </Button>
                    )}
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete(element.id)}
                        className="h-9 px-3 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        title="Delete element"
                    >
                        <Trash2 className="w-4 h-4" />
                    </Button>
                </div>

                {/* Close Button (deselect) */}
                <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                    title="Deselect"
                >
                    <X className="w-4 h-4 text-gray-400" />
                </Button>
            </div>

            {/* Keyboard hint */}
            <div className="text-center mt-2">
                <span className="text-[10px] text-gray-400">
                    Press <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-gray-600 dark:text-gray-400 font-mono">Delete</kbd> to remove
                </span>
            </div>
        </div>
    )
}

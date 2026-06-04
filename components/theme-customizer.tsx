"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Bot, Send, Loader2, Trash2, Copy, Check } from "lucide-react"
import { callWithFallback } from "@/lib/api-fallback"

interface ThemeCustomizerProps {
  generatedCode: string
  setGeneratedCode: (code: string) => void
  codeType: "react" | "html"
}

interface Message {
  role: "user" | "assistant"
  content: string
}

export function ThemeCustomizer({ generatedCode, setGeneratedCode, codeType }: ThemeCustomizerProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm your AI Code Assistant. Tell me what you'd like to change in your code. For example:\n\n• \"Make the buttons rounded\"\n• \"Change primary color to purple\"\n• \"Add a dark mode toggle\"\n• \"Make the layout 2 columns instead of 3\"\n\nJust describe what you want!"
    }
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const apiKey = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY || ""

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput("")

    setMessages(prev => [...prev, { role: "user", content: userMessage }])
    setIsLoading(true)

    try {
      const systemPrompt = `You are an expert Frontend Developer and code modification assistant. 
The user has generated ${codeType === "react" ? "React" : "HTML"} code and wants to modify it.

## CURRENT CODE:
\`\`\`${codeType === "react" ? "tsx" : "html"}
${generatedCode}
\`\`\`

## YOUR CAPABILITIES:
You can do ANYTHING the user asks, including:

### STYLING CHANGES:
- Colors: "make buttons green" → change bg-blue-600 to bg-green-600
- Layout: "2 columns" → change grid-cols-3 to grid-cols-2
- Typography: "bigger text" → change text-xl to text-2xl
- Spacing: "more padding" → change p-4 to p-8
- Borders: "rounded corners" → add rounded-lg

### CONTENT ADDITIONS:
- "Add books to Fiction section" → Add new book cards/items under Fiction
- "Add more menu items" → Add new menu items with names and prices
- "Add a new section for Reviews" → Create entire new section
- "Add testimonials" → Create testimonial cards with quotes

### INTERACTIVITY:
- "Make the Fiction button show fiction books" → Add onClick state management
- "Add a search bar that filters" → Add filter functionality
- "Add tab switching" → Add useState and conditional rendering

### STRUCTURE CHANGES:
- "Add a sidebar" → Create sidebar component
- "Add footer links" → Add footer with link columns
- "Add a contact form" → Create form with inputs

## RULES:
1. UNDERSTAND the user's intent, even if grammar isn't perfect
2. EXECUTE the change completely - don't just explain
3. Return the COMPLETE modified code in a code block
4. ALWAYS USE \`export default function GeneratedComponent () {\` as the main export.
5. NEVER use placeholders like "... rest of code ..."
6. Keep all existing functionality unless asked to remove
7. Use Tailwind CSS for styling and maintain a high-fidelity, premium aesthetic.
8. If the user asks for new content, generate realistic placeholder data matching their niche.

## RESPONSE FORMAT:
Return ONLY the complete transformed code wrapped in:
\`\`\`${codeType === "react" ? "tsx" : "html"}
// complete code here
\`\`\``

      const result = await callWithFallback({
        messages: [
          { role: "system", content: systemPrompt },
          ...messages.slice(1),
          { role: "user", content: userMessage }
        ],
        maxTokens: 8000,
        temperature: 0.3,
        apiKey,
        preferredModel: "google/gemini-2.5-flash"
      })

      const aiResponse = result.content

      // Extract code from response
      const codeMatch = aiResponse.match(/```(?:tsx|html|typescript|javascript)?\n([\s\S]*?)\n```/)

      if (codeMatch && codeMatch[1]) {
        const newCode = codeMatch[1].trim()
        setGeneratedCode(newCode)
        setMessages(prev => [...prev, {
          role: "assistant",
          content: "✅ Code updated! Check the Code Editor tab to see the changes."
        }])
      } else {
        setMessages(prev => [...prev, {
          role: "assistant",
          content: aiResponse
        }])
      }
    } catch (error) {
      console.error("AI Assistant error:", error)
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "Sorry, I couldn't process that request."
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        content: "Chat cleared! What would you like to change in your code?"
      }
    ])
  }

  const copyCode = async () => {
    await navigator.clipboard.writeText(generatedCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="w-full h-full flex flex-col">
      <CardHeader className="flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Bot className="w-5 h-5" />
            AI Code Assistant
          </CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={copyCode}>
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </Button>
            <Button variant="outline" size="sm" onClick={clearChat}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          Describe how you want to modify your code
        </p>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-4 gap-4 min-h-0 overflow-hidden">
        <div className="flex-1 overflow-y-auto pr-4" ref={scrollRef}>
          <div className="space-y-4 pb-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-4 py-2 ${message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted"
                    }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-muted rounded-lg px-4 py-2 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <p className="text-sm">Thinking...</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex-shrink-0 flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="E.g., 'Make buttons purple' or 'Change to 2 columns'"
            disabled={isLoading}
          />
          <Button onClick={handleSend} disabled={isLoading || !input.trim()}>
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </Button>
        </div>

        {!apiKey && (
          <div className="text-xs text-destructive bg-destructive/10 p-2 rounded">
            ⚠️ No API key found. Add NEXT_PUBLIC_OPENROUTER_API_KEY to your .env.local
          </div>
        )}
      </CardContent>
    </Card>
  )
}
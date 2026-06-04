"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Moon, Sun, Sparkles, Github, Rocket } from "lucide-react"
import { useState, useEffect } from "react"
import { GitHubUploadDialog, VercelDeployDialog } from "./deploy-options"

export function Header() {
    const [isDark, setIsDark] = useState(false)

    useEffect(() => {
        const isDarkMode = document.documentElement.classList.contains("dark")
        setIsDark(isDarkMode)
    }, [])

    const toggleTheme = () => {
        document.documentElement.classList.toggle("dark")
        setIsDark(!isDark)
    }

    return (
        <header className="h-16 border-b border-border/40 bg-gradient-to-r from-background via-background to-background/95 backdrop-blur-xl sticky top-0 z-50">
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 via-transparent to-cyan-500/5 pointer-events-none" />

            <div className="relative flex items-center justify-between h-full px-6">
                {/* Logo Section */}
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3 group cursor-pointer">
                        {/* App Name */}
                        <div className="flex flex-col">
                            <h1 className="text-xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                                Sketch2Code
                            </h1>
                            <span className="text-[10px] text-muted-foreground -mt-1">AI-Powered Design Tool</span>
                        </div>
                    </div>

                    {/* AI Badge
                    <Badge
                        variant="secondary"
                        className="bg-teal-50 border border-teal-200 text-teal-600 hover:bg-teal-500 hover:text-white transition-all cursor-default"
                    >
                        <Sparkles className="w-3 h-3 mr-1" />
                        AI-Powered
                    </Badge> */}
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-3">
                    {/* Theme Toggle */}
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleTheme}
                        className="relative overflow-hidden group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-teal-500/0 group-hover:from-yellow-400/10 group-hover:to-teal-500/10 transition-all rounded-md" />
                        {isDark ? (
                            <Sun className="w-4 h-4 text-yellow-500 transition-transform group-hover:rotate-45" />
                        ) : (
                            <Moon className="w-4 h-4 text-teal-500 transition-transform group-hover:-rotate-12" />
                        )}
                    </Button>

                    {/* Upload on GitHub Button */}
                    <GitHubUploadDialog
                        code=""
                        codeType="react"
                        trigger={
                            <Button
                                variant="outline"
                                className="border-gray-700 hover:bg-gray-800 hover:text-white transition-all duration-200"
                            >
                                <Github className="w-4 h-4 mr-2" />
                                Upload on GitHub
                            </Button>
                        }
                    />

                    {/* Deploy on Vercel Button */}
                    <VercelDeployDialog
                        code=""
                        codeType="react"
                        trigger={
                            <Button
                                className="bg-gradient-to-r from-black to-gray-800 hover:from-gray-900 hover:to-black text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
                            >
                                <Rocket className="w-4 h-4 mr-2" />
                                Deploy on Vercel
                            </Button>
                        }
                    />
                </div>
            </div>
        </header>
    )
}

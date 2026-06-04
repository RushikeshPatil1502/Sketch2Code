"use client"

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
import {
    Github,
    ExternalLink,
    Download,
    Copy,
    Check,
    Rocket,
    FolderGit2,
    ArrowRight,
    Terminal,
    Loader2,
} from "lucide-react"
import { exportSystem } from "@/lib/export-system"

interface DeployDialogProps {
    code: string
    codeType: "react" | "html"
    trigger: React.ReactNode
}

// GitHub Upload Dialog Component
export function GitHubUploadDialog({ code, codeType, trigger }: DeployDialogProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [repoName, setRepoName] = useState("sketch2code-project")
    const [isDownloading, setIsDownloading] = useState(false)
    const [copied, setCopied] = useState<string | null>(null)

    const handleDownloadForGitHub = async () => {
        setIsDownloading(true)
        try {
            const blob = await exportSystem.exportProject(code, {
                format: "react-project",
                includeAssets: true,
                includeTests: false,
                includeDocs: true,
                minify: false,
                typescript: true,
                styling: "tailwind",
                componentLibrary: "shadcn",
            })

            const url = URL.createObjectURL(blob)
            const a = document.createElement("a")
            a.href = url
            a.download = `${repoName}.zip`
            document.body.appendChild(a)
            a.click()
            document.body.removeChild(a)
            URL.revokeObjectURL(url)
        } catch (error) {
            console.error("Download failed:", error)
        } finally {
            setIsDownloading(false)
        }
    }

    const openGitHubNewRepo = () => {
        const url = `https://github.com/new?name=${encodeURIComponent(repoName)}&description=${encodeURIComponent("Created with Sketch2Code AI")}&visibility=public`
        window.open(url, "_blank")
    }

    const copyToClipboard = async (text: string, id: string) => {
        await navigator.clipboard.writeText(text)
        setCopied(id)
        setTimeout(() => setCopied(null), 2000)
    }

    const gitCommands = [
        "git init",
        "git add .",
        'git commit -m "Initial commit from Sketch2Code"',
        `git remote add origin https://github.com/YOUR_USERNAME/${repoName}.git`,
        "git branch -M main",
        "git push -u origin main",
    ]

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>

            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Github className="w-5 h-5" />
                        Upload to GitHub
                    </DialogTitle>
                    <DialogDescription>
                        Download your project and push it to a new GitHub repository
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 mt-4">
                    {/* Step 1: Repository Name */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm flex items-center gap-2">
                                <Badge variant="outline" className="rounded-full w-6 h-6 flex items-center justify-center">1</Badge>
                                Name Your Repository
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <Label htmlFor="repo-name">Repository Name</Label>
                                <Input
                                    id="repo-name"
                                    value={repoName}
                                    onChange={(e) => setRepoName(e.target.value.replace(/\s+/g, "-").toLowerCase())}
                                    placeholder="my-awesome-project"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Step 2: Download Project */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm flex items-center gap-2">
                                <Badge variant="outline" className="rounded-full w-6 h-6 flex items-center justify-center">2</Badge>
                                Download Project Files
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                Download your complete project with all dependencies and configuration files.
                            </p>
                            <Button onClick={handleDownloadForGitHub} disabled={isDownloading} className="w-full">
                                {isDownloading ? (
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                ) : (
                                    <Download className="w-4 h-4 mr-2" />
                                )}
                                {isDownloading ? "Preparing Download..." : "Download Project ZIP"}
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Step 3: Create GitHub Repo */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm flex items-center gap-2">
                                <Badge variant="outline" className="rounded-full w-6 h-6 flex items-center justify-center">3</Badge>
                                Create GitHub Repository
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                Create a new repository on GitHub to host your project.
                            </p>
                            <Button onClick={openGitHubNewRepo} variant="outline" className="w-full">
                                <FolderGit2 className="w-4 h-4 mr-2" />
                                Create New Repository on GitHub
                                <ExternalLink className="w-4 h-4 ml-2" />
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Step 4: Git Commands */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm flex items-center gap-2">
                                <Badge variant="outline" className="rounded-full w-6 h-6 flex items-center justify-center">4</Badge>
                                Push to GitHub
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                Unzip the downloaded file and run these commands in your terminal:
                            </p>
                            <div className="bg-muted rounded-lg p-4 space-y-2">
                                {gitCommands.map((cmd, index) => (
                                    <div key={index} className="flex items-center justify-between gap-2 font-mono text-sm">
                                        <code className="flex-1 text-xs sm:text-sm">{cmd}</code>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 shrink-0"
                                            onClick={() => copyToClipboard(cmd, `cmd-${index}`)}
                                        >
                                            {copied === `cmd-${index}` ? (
                                                <Check className="w-4 h-4 text-green-500" />
                                            ) : (
                                                <Copy className="w-4 h-4" />
                                            )}
                                        </Button>
                                    </div>
                                ))}
                            </div>
                            <Button
                                variant="secondary"
                                className="w-full mt-4"
                                onClick={() => copyToClipboard(gitCommands.join("\n"), "all-cmds")}
                            >
                                {copied === "all-cmds" ? (
                                    <Check className="w-4 h-4 mr-2 text-green-500" />
                                ) : (
                                    <Terminal className="w-4 h-4 mr-2" />
                                )}
                                Copy All Commands
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </DialogContent>
        </Dialog>
    )
}

// Vercel Deploy Dialog Component
export function VercelDeployDialog({ code, codeType, trigger }: DeployDialogProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [projectName, setProjectName] = useState("sketch2code-app")
    const [isDownloading, setIsDownloading] = useState(false)

    const handleDownloadForVercel = async () => {
        setIsDownloading(true)
        try {
            const blob = await exportSystem.exportProject(code, {
                format: "next-app",
                includeAssets: true,
                includeTests: false,
                includeDocs: true,
                minify: false,
                typescript: true,
                styling: "tailwind",
                componentLibrary: "shadcn",
            })

            const url = URL.createObjectURL(blob)
            const a = document.createElement("a")
            a.href = url
            a.download = `${projectName}-vercel.zip`
            document.body.appendChild(a)
            a.click()
            document.body.removeChild(a)
            URL.revokeObjectURL(url)
        } catch (error) {
            console.error("Download failed:", error)
        } finally {
            setIsDownloading(false)
        }
    }

    const openVercelImport = () => {
        // Opens Vercel's import page - user can connect their GitHub and import the repo
        const url = "https://vercel.com/new"
        window.open(url, "_blank")
    }

    const openVercelFromGitHub = () => {
        // Direct link to import from GitHub
        const url = "https://vercel.com/import/git"
        window.open(url, "_blank")
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>

            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Rocket className="w-5 h-5" />
                        Deploy to Vercel
                    </DialogTitle>
                    <DialogDescription>
                        Deploy your project to Vercel for instant hosting
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 mt-4">
                    {/* Option 1: Deploy via GitHub */}
                    <Card className="border-2 border-primary/20 bg-primary/5">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm flex items-center gap-2">
                                <Badge className="bg-primary">Recommended</Badge>
                                Deploy from GitHub
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                The easiest way to deploy. First push to GitHub, then connect to Vercel for automatic deployments.
                            </p>
                            <div className="flex gap-2">
                                <Button onClick={openVercelFromGitHub} className="flex-1">
                                    <Github className="w-4 h-4 mr-2" />
                                    Import from GitHub
                                    <ExternalLink className="w-4 h-4 ml-2" />
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground mt-3">
                                ✓ Automatic deployments on push • ✓ Preview deployments for PRs • ✓ Rollback support
                            </p>
                        </CardContent>
                    </Card>

                    {/* Divider */}
                    <div className="flex items-center gap-4">
                        <div className="flex-1 h-px bg-border" />
                        <span className="text-sm text-muted-foreground">or</span>
                        <div className="flex-1 h-px bg-border" />
                    </div>

                    {/* Option 2: Manual Deploy */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm flex items-center gap-2">
                                <Download className="w-4 h-4" />
                                Manual Deploy
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                Download as a Next.js project and deploy manually using Vercel CLI.
                            </p>

                            <div className="space-y-3">
                                <div>
                                    <Label htmlFor="project-name">Project Name</Label>
                                    <Input
                                        id="project-name"
                                        value={projectName}
                                        onChange={(e) => setProjectName(e.target.value.replace(/\s+/g, "-").toLowerCase())}
                                        placeholder="my-vercel-app"
                                        className="mt-1"
                                    />
                                </div>

                                <Button onClick={handleDownloadForVercel} disabled={isDownloading} variant="outline" className="w-full">
                                    {isDownloading ? (
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    ) : (
                                        <Download className="w-4 h-4 mr-2" />
                                    )}
                                    {isDownloading ? "Preparing..." : "Download Next.js Project"}
                                </Button>
                            </div>

                            <div className="mt-4 p-3 bg-muted rounded-lg">
                                <p className="text-xs text-muted-foreground mb-2">Then run in terminal:</p>
                                <code className="text-xs font-mono">npm i -g vercel && vercel</code>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quick Deploy */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm flex items-center gap-2">
                                <Rocket className="w-4 h-4" />
                                Start New Project on Vercel
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">
                                Create a new project directly on Vercel and connect your repository.
                            </p>
                            <Button onClick={openVercelImport} variant="secondary" className="w-full">
                                <ArrowRight className="w-4 h-4 mr-2" />
                                Go to Vercel Dashboard
                                <ExternalLink className="w-4 h-4 ml-2" />
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </DialogContent>
        </Dialog>
    )
}

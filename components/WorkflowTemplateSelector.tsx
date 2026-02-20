"use client"

import { useState } from "react"
import { workflowTemplates, templateCategories, type WorkflowTemplate } from "@/lib/workflow-templates"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Zap, Target, X } from "lucide-react"

interface WorkflowTemplateSelectorProps {
    onSelectTemplate: (template: WorkflowTemplate) => void
    onClose: () => void
}

export function WorkflowTemplateSelector({ onSelectTemplate, onClose }: WorkflowTemplateSelectorProps) {
    const [selectedCategory, setSelectedCategory] = useState<string>("all")

    const filteredTemplates =
        selectedCategory === "all" ? workflowTemplates : workflowTemplates.filter((t) => t.category === selectedCategory)

    return (
        <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 overflow-y-auto">
            <div className="max-w-6xl mx-auto px-6 py-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-bold mb-1">Choose a Workflow Template</h2>
                        <p className="text-muted-foreground">Pre-configured workflows optimized for common GTM scenarios</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={onClose}>
                        <X className="w-5 h-5" />
                    </Button>
                </div>

                {/* Category filters */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {templateCategories.map((cat) => (
                        <Button
                            key={cat.id}
                            variant={selectedCategory === cat.id ? "default" : "outline"}
                            size="sm"
                            onClick={() => setSelectedCategory(cat.id)}
                            className="gap-2"
                        >
                            <span>{cat.icon}</span>
                            {cat.label}
                        </Button>
                    ))}
                </div>

                {/* Template grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredTemplates.map((template) => (
                        <Card
                            key={template.id}
                            className="border-border hover:border-primary/50 transition-all cursor-pointer group"
                            onClick={() => onSelectTemplate(template)}
                        >
                            <CardHeader>
                                <div className="flex items-start justify-between mb-2">
                                    <span className="text-3xl">{template.icon}</span>
                                    <Badge variant="outline" className="text-xs">
                                        {template.totalCredits} credits
                                    </Badge>
                                </div>
                                <CardTitle className="text-lg group-hover:text-primary transition-colors">{template.name}</CardTitle>
                                <CardDescription className="text-sm">{template.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {/* Metadata */}
                                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <Clock className="w-3 h-3" />
                                        {template.estimatedTime}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Zap className="w-3 h-3" />
                                        {template.nodes.length} steps
                                    </div>
                                </div>

                                {/* Outcomes */}
                                <div>
                                    <div className="flex items-center gap-1 mb-2">
                                        <Target className="w-3 h-3 text-primary" />
                                        <span className="text-xs font-medium text-muted-foreground">Key Outcomes</span>
                                    </div>
                                    <div className="flex flex-wrap gap-1">
                                        {template.outcomes.map((outcome) => (
                                            <Badge key={outcome} variant="secondary" className="text-[10px] px-2 py-0">
                                                {outcome}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>

                                <Button
                                    className="w-full bg-transparent group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                                    size="sm"
                                    variant="outline"
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        onSelectTemplate(template)
                                    }}
                                >
                                    Use Template
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Custom workflow option */}
                <Card
                    className="mt-6 border-dashed border-2 hover:border-primary/50 transition-all cursor-pointer"
                    onClick={onClose}
                >
                    <CardHeader>
                        <CardTitle className="text-base">Start from Scratch</CardTitle>
                        <CardDescription className="text-sm">
                            Build a custom workflow by toggling individual nodes and configuring parameters
                        </CardDescription>
                    </CardHeader>
                </Card>
            </div>
        </div>
    )
}

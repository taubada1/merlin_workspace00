"use client"

import { useState } from "react"
import { WorkflowTemplateSelector } from "@/components/WorkflowTemplateSelector"
import { Button } from "@/components/ui/button"
import { type WorkflowTemplate } from "@/lib/workflow-templates"

export default function Home() {
  const [showSelector, setShowSelector] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState<WorkflowTemplate | null>(null)

  const handleSelectTemplate = (template: WorkflowTemplate) => {
    setSelectedTemplate(template)
    setShowSelector(false)
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <div className="text-center w-full">
          <h1 className="text-4xl font-bold mb-8">Workflow Builder Prototype</h1>

          {!selectedTemplate ? (
            <div className="space-y-4">
              <p className="mb-4">No template selected.</p>
              <Button onClick={() => setShowSelector(true)}>
                Select Workflow Template
              </Button>
            </div>
          ) : (
            <div className="space-y-4 border p-8 rounded-lg bg-card">
              <h2 className="text-2xl font-bold">Selected Template: {selectedTemplate.name}</h2>
              <p>{selectedTemplate.description}</p>
              <div className="flex gap-2 justify-center">
                <Button variant="outline" onClick={() => setShowSelector(true)}>Change Template</Button>
                <Button variant="destructive" onClick={() => setSelectedTemplate(null)}>Clear</Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {showSelector && (
        <WorkflowTemplateSelector
          onSelectTemplate={handleSelectTemplate}
          onClose={() => setShowSelector(false)}
        />
      )}
    </main>
  )
}

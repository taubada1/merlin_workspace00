export interface WorkflowTemplate {
    id: string
    category: string
    icon: string
    name: string
    description: string
    totalCredits: number
    estimatedTime: string
    nodes: string[]
    outcomes: string[]
}

export const templateCategories = [
    { id: "all", label: "All Templates", icon: "📋" },
    { id: "marketing", label: "Marketing", icon: "📢" },
    { id: "sales", label: "Sales", icon: "💼" },
    { id: "support", label: "Support", icon: "🎧" },
]

export const workflowTemplates: WorkflowTemplate[] = [
    {
        id: "1",
        category: "marketing",
        icon: "📧",
        name: "Email Campaign Automation",
        description: "Automate your email marketing campaigns with ease.",
        totalCredits: 50,
        estimatedTime: "5 mins",
        nodes: ["Trigger", "Email", "Delay", "Condition", "Email"],
        outcomes: ["Increased Engagement", "Higher Open Rates"],
    },
    {
        id: "2",
        category: "sales",
        icon: "🤝",
        name: "Lead Qualification",
        description: "Automatically qualify leads based on their behavior.",
        totalCredits: 30,
        estimatedTime: "3 mins",
        nodes: ["Form Submit", "Enrichment", "Score", "CRM Update"],
        outcomes: ["Better Leads", "Time Saved"],
    },
    {
        id: "3",
        category: "support",
        icon: "🎫",
        name: "Ticket Routing",
        description: "Route support tickets to the right team members.",
        totalCredits: 20,
        estimatedTime: "2 mins",
        nodes: ["Ticket Created", "Analyze", "Assign"],
        outcomes: ["Faster Resolution", "Happy Customers"],
    },
    {
        id: "4",
        category: "marketing",
        icon: "📱",
        name: "Social Media Scheduler",
        description: "Schedule and publish content across platforms.",
        totalCredits: 40,
        estimatedTime: "10 mins",
        nodes: ["Content Created", "Approval", "Schedule", "Publish"],
        outcomes: ["Consistent Presence", "Growth"],
    },
]

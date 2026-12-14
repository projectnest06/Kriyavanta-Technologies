import { Bot, ChartNoAxesCombined, CodeXml, Globe2, LifeBuoy, Workflow, type LucideIcon } from "lucide-react";

type Service = {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  examples: readonly string[];
};

export const services: readonly Service[] = [
  { id: "websites", name: "Website Development", icon: Globe2,
    description: "Give customers an easy place to find your business, see what you offer and get in touch.",
    examples: ["Business websites", "Restaurant and hotel websites", "E-commerce websites", "Responsive landing pages"] },
  { id: "custom-software", name: "Custom Software Development", icon: CodeXml,
    description: "Run your daily operations in one place with software built around the way your business works.",
    examples: ["Business management systems", "Internal software tools", "Order and inventory management", "Customer and employee portals"] },
  { id: "automation", name: "Business Automation", icon: Workflow,
    description: "Spend less time on repeated work by connecting the tools you already use and automating routine steps.",
    examples: ["Workflow automation", "Digital record management", "Automated notifications", "Third-party integrations"] },
  { id: "ai", name: "AI Solutions", icon: Bot,
    description: "Turn messages and documents into usable information, or build an assistant for a specific task.",
    examples: ["Intelligent document and message extraction", "AI-powered business assistants", "Custom AI integrations", "Data processing automation"] },
  { id: "dashboards", name: "Management Dashboards", icon: ChartNoAxesCombined,
    description: "See revenue, expenses and daily activity together so you know what needs attention.",
    examples: ["Revenue and expense tracking", "Business analytics", "Operational monitoring", "Real-time dashboards"] },
  { id: "support", name: "Maintenance & Support", icon: LifeBuoy,
    description: "Keep your website or application running with help launching, updating and fixing it.",
    examples: ["Deployment", "Software updates", "Bug fixes", "Ongoing technical support"] },
];

export const enquiryServices = [
  "Website development", "Custom software", "Restaurant management system", "E-commerce platform",
  "Business automation", "AI integration", "Maintenance and support", "Other",
] as const;

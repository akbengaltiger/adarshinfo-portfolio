export interface Project {
  id: number;
  title: string;
  description: string;
  image?: string;
  tech: string[];
  github: string;
  demo: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Managed IT Support",
    description:
      "Business-focused IT support covering endpoint troubleshooting, user assistance, device setup, maintenance and day-to-day technology operations.",
    tech: ["Desktop Support", "Laptop Support", "IT Operations", "Remote Assistance"],
    github: "",
    demo: "#contact",
    featured: true,
  },
  {
    id: 2,
    title: "Network & Wi-Fi Management",
    description:
      "Network planning and support for business connectivity, Wi-Fi coverage, network devices, troubleshooting and infrastructure reliability.",
    tech: ["LAN", "Wi-Fi", "Routing", "Switching", "Troubleshooting"],
    github: "",
    demo: "#contact",
  },
  {
    id: 3,
    title: "Server & Microsoft 365 Administration",
    description:
      "Administration support for business servers, user accounts, directory services, Microsoft 365 and essential infrastructure operations.",
    tech: ["Windows Server", "Active Directory", "Microsoft 365", "Administration"],
    github: "",
    demo: "#contact",
  },
  {
    id: 4,
    title: "Cybersecurity & Endpoint Protection",
    description:
      "Practical security support covering endpoint protection, security configuration, monitoring, access controls and remediation coordination.",
    tech: ["Endpoint Security", "Monitoring", "Access Control", "Security"],
    github: "",
    demo: "#contact",
  },
  {
    id: 5,
    title: "IT AMC & Preventive Maintenance",
    description:
      "Planned IT maintenance, asset checks, system health reviews and recurring support intended to reduce avoidable business downtime.",
    tech: ["IT AMC", "Preventive Maintenance", "Asset Management", "Documentation"],
    github: "",
    demo: "#contact",
  },
  {
    id: 6,
    title: "Backup & Business Continuity",
    description:
      "Backup planning and operational support to help businesses protect important data and prepare for common technology disruptions.",
    tech: ["Data Backup", "Recovery Planning", "Storage", "Continuity"],
    github: "",
    demo: "#contact",
  },
];
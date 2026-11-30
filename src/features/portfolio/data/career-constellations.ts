import { experience, moreProjects } from "./portfolio-content";

interface CareerConstellation {
  name: string;
  projectTitle: string;
  epoch: string;
  period: string;
  role: string;
  facts: string[];
  points: string[];
  stack: string[];
  x: number;
  y: number;
  patent?: string;
}

const milestones = [
  { name: "QaiDora", projectTitle: "QaiDora Mask Ads Defender", epoch: "2024", x: 11, y: 60 },
  { name: "Query Vision", projectTitle: "Query Vision", epoch: "2024", x: 25, y: 26, patent: "https://eureka.patsnap.com/patent/US20260189519A1" },
  { name: "Chat Assistant", projectTitle: "Chat Assistant", epoch: "Dec 2024", x: 39, y: 53 },
  { name: "AI Buddy", projectTitle: "AI Buddy", epoch: "Feb 2025", x: 51, y: 23 },
  { name: "BP Risk Agent", projectTitle: "BP Risk Search Agent", epoch: "2025", x: 64, y: 50 },
  { name: "Agent Platform", projectTitle: "Agent Platform", epoch: "Jul 2025", x: 77, y: 31 },
  { name: "Agent Harness", projectTitle: "Agent Harness", epoch: "May 2026", x: 88, y: 65 },
];

// Keep the map consistent with the project cards and existing experience.
export const careerConstellations: CareerConstellation[] = milestones.map(milestone => {
  const project = moreProjects.find(item => item.title === milestone.projectTitle)!;
  const job = experience.find(item => item.org === milestone.name);
  return {
    ...milestone,
    period: job?.period ?? `${project.date} · Project milestone`,
    role: job?.role ?? project.context,
    facts: job ? job.meta.split("·").map(fact => fact.trim()) : [project.title, project.context],
    points: job?.points ?? [project.desc],
    stack: project.stack,
  };
});

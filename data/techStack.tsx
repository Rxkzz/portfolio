import type { ReactNode } from "react";
import {
  Code,
  Braces,
  Atom,
  Wind,
  Server,
  Database,
  Layers,
  Sparkles,
  FileCode2,
} from "lucide-react";

export interface Tech {
  name: string;
  level: string;
  icon: ReactNode;
}

export const techStack: Tech[] = [
  {
    name: "Next.js",
    level: "Beginner",
    icon: <Code className="w-7 h-7" />,
  },
  {
    name: "TypeScript",
    level: "Beginner",
    icon: <Braces className="w-7 h-7 text-blue-500" />,
  },
  {
    name: "JavaScript",
    level: "Intermediate",
    icon: <FileCode2 className="w-7 h-7 text-yellow-400" />,
  },
  {
    name: "React",
    level: "Beginner",
    icon: <Atom className="w-7 h-7 text-cyan-400" />,
  },
  {
    name: "Tailwind CSS",
    level: "Intermediate",
    icon: <Wind className="w-7 h-7 text-teal-400" />,
  },
  {
    name: "Node.js",
    level: "Intermediate",
    icon: <Server className="w-7 h-7 text-green-500" />,
  },
  {
    name: "PHP",
    level: "Intermediate",
    icon: <Database className="w-7 h-7 text-indigo-400" />,
  },

  // DATABASE
  {
    name: "MySQL",
    level: "Advanced",
    icon: <Database className="w-7 h-7 text-orange-500" />,
  },
  {
    name: "PostgreSQL",
    level: "Intermediate",
    icon: <Database className="w-7 h-7 text-sky-500" />,
  },

  // BACKEND
  {
    name: "Laravel",
    level: "Advanced",
    icon: <Layers className="w-7 h-7 text-red-500" />,
  },
  {
    name: "Filament",
    level: "Advanced",
    icon: <Sparkles className="w-7 h-7 text-purple-500" />,
  },
];

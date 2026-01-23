export interface Project { id: string; title: string; description: string; tech: string[]; link?: string; github?: string; }
  
  export const projectsData = [
    {
      id: "1",
      title: "Lorem ipsum dolor.",
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque sem..",
      tech: ["Next.js", "TypeScript", "Tailwind", "Chart.js"],
      link: "#",
      github: "#",
    },
    {
      id: "2",
      title: "Lorem ipsum dolor.",
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque sem.",
      tech: ["React", "Node.js", "MongoDB"],
      link: "#",
      github: "#",
    },
    {
      id: "3",
      title: "Lorem ipsum dolor.",
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque sem.",
      tech: ["React Native", "Firebase", "Redux"],
      link: "#",
      github: "#",
    }
  ];
  
  
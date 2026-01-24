import { Mail, Phone, Globe } from "lucide-react";
import type { ReactNode } from "react";

export interface ContactLink {
  icon: ReactNode;
  label: string;
  value: string;
  link: string;
}

export const contactLinks: ContactLink[] = [
  {
    icon: <Mail />,
    label: "Email Me",
    value: "rizkialhabsi6@gmail.com",
    link: "mailto:rizkialhabsi6@gmail.com",
  },
  {
    icon: <Globe />,
    label: "Availability",
    value: "Open for Remote & Full-Time Roles",
    link: "#",
  },
];

export interface ExperienceItem {
  id: string;
  themeLabel: string;
  number: string;
  title: string;
  icon: "message" | "presentation" | "share" | "globe" | string;
  variant: "white" | "yellow";
  points: string[];
}

export interface EventTheme {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: "building" | "cloud" | "cpu" | "recycle" | "trend" | "droplet" | "grad" | "wind" | string;
  variant?: "blue" | "yellow";
}

export interface EventPillar {
  id: string;
  title: string;
  icon: "message" | "users" | "book" | "bulb" | string;
  variant: "blue" | "yellow";
}

export type YogaClass = {
  id: string;
  title: string;
  instructor: string;
  date: string;
  time: string;
  duration: number;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  spots: number;
  description: string;
  style: string;
};

export const CLASSES: YogaClass[] = [
  {
    id: "1",
    title: "Yoga with Lauren",
    instructor: "Lauren Cartwright",
    date: "2026-04-15",
    time: "6:15 PM",
    duration: 60,
    level: "All Levels",
    spots: 17,
    description:
      "Join Lauren for a welcoming all-levels class every Wednesday evening. A balanced practice combining breathwork, flowing movement, and relaxation — perfect for winding down mid-week.",
    style: "Yoga",
  },
];

export function getUpcoming(): YogaClass[] {
  return [...CLASSES];
}

export function formatClassDate(date: string): string {
  const d = new Date(date + "T00:00:00");
  return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
}

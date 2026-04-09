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

const BASE_DATE = new Date("2026-04-09");

function dateStr(daysFromNow: number): string {
  const d = new Date(BASE_DATE);
  d.setDate(d.getDate() + daysFromNow);
  return d.toISOString().split("T")[0];
}

export const CLASSES: YogaClass[] = [
  {
    id: "1",
    title: "Morning Flow",
    instructor: "Maya Chen",
    date: dateStr(0),
    time: "7:00 AM",
    duration: 60,
    level: "All Levels",
    spots: 12,
    description:
      "Start your day with a grounding vinyasa flow. This class combines breathwork with fluid movement to energize your body and quiet your mind. Perfect for practitioners of all levels.",
    style: "Vinyasa",
  },
  {
    id: "2",
    title: "Yin & Restore",
    instructor: "Lena Park",
    date: dateStr(0),
    time: "6:00 PM",
    duration: 75,
    level: "All Levels",
    spots: 8,
    description:
      "A deep, meditative practice targeting connective tissue and fascia. Long-held poses (3–5 minutes each) release tension and invite stillness. Bring your own blanket for extra comfort.",
    style: "Yin",
  },
  {
    id: "3",
    title: "Power Vinyasa",
    instructor: "James Okafor",
    date: dateStr(1),
    time: "6:30 AM",
    duration: 60,
    level: "Intermediate",
    spots: 14,
    description:
      "A heat-building, strength-focused flow linking breath to movement at a dynamic pace. Expect sun salutations, standing sequences, and challenging transitions.",
    style: "Vinyasa",
  },
  {
    id: "4",
    title: "Gentle Hatha",
    instructor: "Sara Williams",
    date: dateStr(1),
    time: "10:00 AM",
    duration: 60,
    level: "Beginner",
    spots: 10,
    description:
      "A slow, accessible class ideal for those new to yoga or returning after a break. Each posture is held longer and explained with care. Props provided.",
    style: "Hatha",
  },
  {
    id: "5",
    title: "Aerial Yoga",
    instructor: "Maya Chen",
    date: dateStr(2),
    time: "11:00 AM",
    duration: 90,
    level: "All Levels",
    spots: 6,
    description:
      "Explore traditional yoga poses supported by a silk hammock suspended from the ceiling. A playful, decompressing practice that improves flexibility and balance. No prior experience needed.",
    style: "Aerial",
  },
  {
    id: "6",
    title: "Advanced Inversions",
    instructor: "James Okafor",
    date: dateStr(2),
    time: "5:00 PM",
    duration: 75,
    level: "Advanced",
    spots: 8,
    description:
      "A focused workshop on headstands, handstands, and forearm balances. Learn proper alignment, spotting techniques, and drills to safely build confidence in inversions.",
    style: "Hatha",
  },
  {
    id: "7",
    title: "Breathwork & Meditation",
    instructor: "Lena Park",
    date: dateStr(3),
    time: "8:00 AM",
    duration: 45,
    level: "All Levels",
    spots: 20,
    description:
      "Pranayama techniques and guided meditation to reduce stress, sharpen focus, and deepen mind-body connection. A gentle seated practice accessible to everyone.",
    style: "Pranayama",
  },
  {
    id: "8",
    title: "Hot Yoga",
    instructor: "Sara Williams",
    date: dateStr(3),
    time: "7:00 PM",
    duration: 60,
    level: "Intermediate",
    spots: 16,
    description:
      "A classic Bikram-inspired sequence of 26 postures practiced in a heated room (38°C). Promotes detoxification, flexibility, and cardiovascular endurance. Bring water and a towel.",
    style: "Hot Yoga",
  },
];

export function getUpcoming(): YogaClass[] {
  return [...CLASSES].sort((a, b) => {
    const dateA = new Date(`${a.date} ${a.time}`);
    const dateB = new Date(`${b.date} ${b.time}`);
    return dateA.getTime() - dateB.getTime();
  });
}

export function formatClassDate(date: string): string {
  const d = new Date(date + "T00:00:00");
  const today = new Date(BASE_DATE);
  const tomorrow = new Date(BASE_DATE);
  tomorrow.setDate(tomorrow.getDate() + 1);

  if (d.toDateString() === today.toDateString()) return "Today";
  if (d.toDateString() === tomorrow.toDateString()) return "Tomorrow";
  return d.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
}

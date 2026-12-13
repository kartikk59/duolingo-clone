import type { CoursePayload, StatePayload } from "./api";

/** Shown when the FastAPI backend is not running yet. */
export const fallbackState: StatePayload = {
  user: {
    id: 1,
    name: "Learner",
    email: null,
    course: "Spanish",
    xp: 0,
    gems: 500,
    hearts: 5,
    streak: 0,
    dailyXp: 0,
    dailyGoal: 10,
    level: null,
    startPath: null,
    onboarded: false,
    lessonsCompleted: 0,
    isGuest: true,
    super: false,
    joinedAt: new Date().toISOString(),
    league: "Bronze League",
    top3Finishes: 0,
  },
  settings: {
    maxHearts: 5,
    heartRegenHours: 4,
    refillCost: 100,
    gemsPerPurchase: 100,
    gemPriceInr: 20,
  },
};

const unitTitles: { title: string; color: string; lessons: string[] }[] = [
  {
    title: "Order at a café",
    color: "#58cc02",
    lessons: [
      "Order food and drinks",
      "Pay for your meal",
      "Talk about the café",
      "Café review",
    ],
  },
  {
    title: "Get around town",
    color: "#1cb0f6",
    lessons: [
      "Ask for directions",
      "Take the bus",
      "Talk about the weather",
      "Town review",
    ],
  },
  {
    title: "Talk about family",
    color: "#ce82ff",
    lessons: [
      "Introduce your family",
      "Describe people",
      "Talk about ages",
      "Family review",
    ],
  },
];

let nextId = 1;

export const fallbackCourse: CoursePayload = {
  units: unitTitles.map((unit, unitIndex) => ({
    id: unitIndex + 1,
    title: unit.title,
    section: 1,
    unitNumber: unitIndex + 1,
    color: unit.color,
    lessons: unit.lessons.map((title, lessonIndex) => ({
      id: nextId++,
      unitId: unitIndex + 1,
      title,
      icon: lessonIndex === unit.lessons.length - 1 ? "trophy" : "star",
      xpReward: 10,
      completed: false,
    })),
  })),
};

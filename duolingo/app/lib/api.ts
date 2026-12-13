export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

const TOKEN_KEY = "duolingo_token";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(TOKEN_KEY);
}

function authHeaders(): Record<string, string> {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export type User = {
  id: number;
  name: string;
  email: string | null;
  course: string;
  xp: number;
  gems: number;
  hearts: number;
  streak: number;
  dailyXp: number;
  dailyGoal: number;
  level: number | null;
  startPath: string | null;
  onboarded: boolean;
  lessonsCompleted: number;
  isGuest: boolean;
  super: boolean;
  joinedAt: string;
  league: string;
  top3Finishes: number;
};

export type Settings = {
  maxHearts: number;
  heartRegenHours: number;
  refillCost: number;
  gemsPerPurchase: number;
  gemPriceInr: number;
};

export type StatePayload = {
  user: User;
  settings: Settings;
  earnedXp?: number;
  completedAt?: string;
};

export type Lesson = {
  id: number;
  unitId: number;
  title: string;
  icon: string;
  xpReward: number;
  completed: boolean;
};

export type Unit = {
  id: number;
  title: string;
  section: number;
  unitNumber: number;
  color: string;
  lessons: Lesson[];
};

export type CoursePayload = {
  units: Unit[];
};

export type MatchPair = { left: string; right: string };

export type Exercise = {
  id: number;
  type: "choice" | "translate" | "fill" | "wordbank" | "match";
  prompt: string;
  question: string;
  options: string[] | MatchPair[];
  answer: string;
  hint: string;
};

export type AuthResponse = {
  token: string;
  state: StatePayload;
};

export type LeaderboardEntry = {
  rank: number;
  id: number;
  name: string;
  xp: number;
  streak: number;
  isCurrent: boolean;
  isDemo: boolean;
};

export type LeaderboardPayload = {
  league: string;
  entries: LeaderboardEntry[];
  rank: number | null;
  totalPlayers: number;
};

export type LessonPayload = {
  id: number;
  title: string;
  unitTitle: string;
  unitNumber: number;
  xpReward: number;
  exercises: Exercise[];
};

export async function apiGet<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    cache: "no-store",
    headers: authHeaders(),
  });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.json() as Promise<T>;
}

export async function apiPost<T>(
  path: string,
  body?: unknown,
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const data = (await response.json()) as { detail?: string };
      if (data.detail) message = data.detail;
    } catch {
      // ignore malformed error bodies
    }
    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

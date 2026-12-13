import type { FlagCode } from "../components/Flag";

export type Language = {
  code: FlagCode;
  name: string;
  learners?: string;
  available: boolean;
};

export const learnLanguages: Language[] = [
  {
    code: "es",
    name: "Spanish",
    learners: "41.8M learners",
    available: true,
  },
  {
    code: "it",
    name: "Italian",
    available: false,
  },
  {
    code: "ru",
    name: "Russian",
    available: false,
  },
  {
    code: "de",
    name: "German",
    available: false,
  },
];

import type { Exercise } from "../../../lib/api";

export type Status = "idle" | "correct" | "wrong";

export function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[¿?¡!.,;:]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function isCorrectAnswer(given: string, answer: string) {
  const alternatives = answer.split("|").map(normalize);
  return alternatives.includes(normalize(given));
}

export function isWordExercise(
  exercise: Exercise,
): exercise is Exercise & { options: string[] } {
  return exercise.type !== "match";
}

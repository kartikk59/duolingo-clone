import type { Metadata } from "next";
import { LevelPicker } from "../components/LevelPicker";

export const metadata: Metadata = {
  title: "How much Spanish do you know?",
};

export default function OnboardingPage() {
  return <LevelPicker />;
}

"use client";

import { useEffect, useState } from "react";
import {
  apiGet,
  apiPost,
  type CoursePayload,
  type StatePayload,
} from "../../lib/api";
import { fallbackCourse, fallbackState } from "../../lib/fallback";
import { LoadingScreen } from "../LoadingScreen";
import { LearningPath } from "./LearningPath";
import { RightRail } from "./RightRail";
import { Sidebar } from "./Sidebar";
import { TopStats } from "./TopStats";

export function LearnApp() {
  const [state, setState] = useState<StatePayload>(fallbackState);
  const [course, setCourse] = useState<CoursePayload>(fallbackCourse);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const [nextState, nextCourse] = await Promise.all([
          apiGet<StatePayload>("/api/state"),
          apiGet<CoursePayload>("/api/course"),
        ]);
        if (!active) return;
        setState(nextState);
        setCourse(nextCourse);
        setOffline(false);
      } catch {
        if (!active) return;
        setState(fallbackState);
        setCourse(fallbackCourse);
        setOffline(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();

    return () => {
      active = false;
    };
  }, []);

  async function handleReset() {
    if (!window.confirm("Reset XP, hearts, streak and lesson progress?")) {
      return;
    }

    try {
      const [nextState, nextCourse] = await Promise.all([
        apiPost<StatePayload>("/api/reset"),
        apiGet<CoursePayload>("/api/course"),
      ]);
      setState(nextState);
      setCourse(nextCourse);
      setOffline(false);
    } catch {
      setState(fallbackState);
      setCourse(fallbackCourse);
      setOffline(true);
    }
  }

  const completedCount = course.units
    .flatMap((unit) => unit.lessons)
    .filter((lesson) => lesson.completed).length;

  return (
    <div className="flex min-h-screen bg-white text-[#3c3c3c]">
      <Sidebar />

      <div className="min-w-0 flex-1">
        <TopStats user={state.user} />

        {offline ? (
          <div className="mx-4 mb-2 rounded-xl border-2 border-[#ffd98a] bg-[#fff8e6] px-4 py-3 text-sm font-bold text-[#a26a00] sm:mx-6 lg:mx-8">
            Preview mode — start the FastAPI backend (port 8000) to save your
            XP, hearts and progress.
          </div>
        ) : null}

        <div className="mx-auto flex w-full max-w-6xl items-start gap-8 px-4 pb-16 pt-2 sm:px-6 lg:px-8">
          <main className="mx-auto min-w-0 w-full max-w-[600px] lg:mx-0">
            {loading ? (
              <LoadingScreen />
            ) : (
              <LearningPath units={course.units} />
            )}
          </main>

          <aside className="hidden w-[330px] shrink-0 xl:block">
            <RightRail
              user={state.user}
              completedCount={completedCount}
              onReset={handleReset}
            />
          </aside>
        </div>
      </div>
    </div>
  );
}

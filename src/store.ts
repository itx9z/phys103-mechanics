import { createContext, useContext, useEffect, useState } from "react";
import { lessons, questions } from "./data";
import { course } from "./data/course";

type Profile = {
  light: boolean;
  last: string;
  done: string[];
  attempts: { id: string; pick: number; time: number }[];
  scores: { title: string; score: number; total: number; time: number }[];
};
const initial: Profile = {
  light: false,
  last: lessons[0].id,
  done: [],
  attempts: [],
  scores: [],
};
function read(): Profile {
  try {
    return (
      JSON.parse(localStorage.getItem(course.storage) || "null") || initial
    );
  } catch {
    return initial;
  }
}
export function useProfile() {
  const [data, set] = useState(read);
  const [warning, setWarning] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(course.storage, JSON.stringify(data));
    } catch {
      setWarning(true);
    }
  }, [data]);
  function patch(value: Partial<Profile>) {
    set((prev) => ({ ...prev, ...value }));
  }
  function answer(id: string, pick: number) {
    set((prev) => ({
      ...prev,
      attempts: [...prev.attempts, { id, pick, time: Date.now() }],
    }));
  }
  const latest = new Map(data.attempts.map((a) => [a.id, a.pick]));
  const missed = questions.filter(
    (q) => latest.has(q.id) && latest.get(q.id) !== 0,
  );
  const last = lessons.find((l) => l.id === data.last) ?? lessons[0];
  const current = data.done.includes(last.id)
    ? (lessons
        .slice(lessons.indexOf(last) + 1)
        .find((l) => !data.done.includes(l.id)) ??
      lessons.find((l) => !data.done.includes(l.id)) ??
      last)
    : last;
  return { ...data, current, last, patch, answer, missed, warning };
}
export const ProfileContext = createContext<ReturnType<typeof useProfile>>(
  null!,
);
export const useStudent = () => useContext(ProfileContext);
export function useRoute() {
  const hash = () => location.hash.slice(1) || "home";
  const [route, set] = useState(hash);
  useEffect(() => {
    const change = () => set(hash());
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    const main = document.querySelector("main");
    main?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    document.title =
      (main?.querySelector("h1")?.textContent || course.name) +
      " | " +
      course.code +
      " · " +
      course.brand;
  }, [route]);
  return route;
}

import { parse } from "./parse";
import { chapters } from "./course";
import content from "./lessons.txt?raw";
export const lessons = parse(content);
export const units = chapters.map(([title, hours, summary], i) => ({
  num: i + 1,
  title,
  hours,
  summary,
  lessons: lessons.filter((l) => l.unit === i + 1),
}));
export const questions = lessons.flatMap((l) => l.questions);

import katex from "katex";
import { type ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import type { Lesson } from "./data/parse";
import { units } from "./data";
const html = (s: string, displayMode = false) => ({
  __html: katex.renderToString(s, {
    displayMode,
    throwOnError: false,
    trust: false,
  }),
});
export function Formula({ value }: { value: string }) {
  return (
    <div
      className="formula"
      tabIndex={0}
      dir="ltr"
      dangerouslySetInnerHTML={html(value, true)}
    />
  );
}
export function Text({ s }: { s: string }) {
  return (
    <>
      {s.split("$").map((t, i) =>
        i % 2 ? (
          <bdi key={i} dir="ltr" dangerouslySetInnerHTML={html(t)} />
        ) : (
          t.split(/(−?\d+(?:\.\d+)?°?)/g).map((x, j) =>
            j % 2 ? (
              <bdi key={j} dir="ltr">
                {x}
              </bdi>
            ) : (
              x
            ),
          )
        ),
      )}
    </>
  );
}
export function Crumb({
  to = "home",
  label = "الرئيسية",
  children,
}: {
  to?: string;
  label?: string;
  children: ReactNode;
}) {
  return (
    <div className="crumb">
      <a href={"#" + to}>{label}</a>
      <ChevronLeft size={16} />
      {children}
    </div>
  );
}
export const pad = (n: number) => String(n).padStart(2, "0");
export const count = (n: number) =>
  n === 1
    ? "درس واحد"
    : n === 2
      ? "درسان"
      : n <= 10 && n > 0
        ? n + " دروس"
        : n + " درسًا";
export function normalize(t: string) {
  return t
    .toLowerCase()
    .replace(/[ًٌٍَُِّْـ]/g, "")
    .replace(/[آإأ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();
}
export function match(l: Lesson, t: string) {
  const all = normalize(
    [
      l.sections,
      l.title,
      l.english,
      l.summary,
      l.body,
      l.formula,
      units[l.unit - 1].title,
    ].join(" "),
  );
  return normalize(t)
    .split(/\s+/)
    .every((word) => all.includes(word));
}

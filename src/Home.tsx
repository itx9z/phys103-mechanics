import { useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Layers3,
  Clock3,
  ChevronLeft,
  ChevronDown,
  Play,
  CircleCheck,
  Files,
  ClipboardCheck,
  Route,
  ChartNoAxesColumn,
  Calculator,
  Copy,
  RotateCcw,
  GraduationCap,
  Ruler,
  MoveHorizontal,
  MoveUpRight,
  Spline,
  Box,
  Orbit,
  Zap,
  Mountain,
  UnfoldHorizontal,
  RefreshCw,
  ListChevronsUpDown,
} from "lucide-react";
import { course } from "./data/course";
import { lessons, units } from "./data";
import { count, pad } from "./Common";
import { useStudent } from "./store";
import Pendulum from "./Pendulum";

export function UnitIcon({ n }: { n: number }) {
  const Icon = [
    Ruler,
    MoveHorizontal,
    MoveUpRight,
    Spline,
    Box,
    Orbit,
    Zap,
    Mountain,
    UnfoldHorizontal,
    RefreshCw,
  ][n - 1];
  return (
    <span className={"unitIcon tone" + (n % 4)}>
      <Icon size={24} />
    </span>
  );
}
function Hero() {
  const { current } = useStudent();
  return (
    <div className="hero">
      <div className="wrap heroIn">
        <div className="heroText">
          <div className="eyebrow">
            <span />
            {course.code}
          </div>
          <h1>
            {course.name}
            <i />
          </h1>
          <div className="meta">
            <span>
              <Layers3 />
              {units.length} وحدات
            </span>
            <i />
            <span>
              <BookOpen />
              {count(lessons.length)}
            </span>
            <i />
            <span>
              <Clock3 />
              {units.reduce((a, u) => a + u.hours, 0)} ساعة
            </span>
          </div>
          <div className="cta">
            <a className="primary" href={"#lesson/" + current.id}>
              أكمل المذاكرة <ArrowLeft size={21} />
            </a>
            <a className="resume" href={"#lesson/" + current.id}>
              <small>الدرس الحالي</small>
              <strong>{current.title}</strong>
            </a>
          </div>
        </div>
        <Pendulum />
      </div>
    </div>
  );
}
export function Progress() {
  const { done, attempts, missed, last } = useStudent();
  const pct = Math.round((done.length * 100) / lessons.length);
  return (
    <aside>
      <div className="panel progress">
        <h3>
          <ChartNoAxesColumn />
          تقدّمك في المقرر
        </h3>
        <div className="progressRow">
          <div
            className="ring"
            style={{
              background:
                "conic-gradient(var(--mint) " + pct + "%, var(--track) 0)",
            }}
          >
            <strong dir="ltr">
              {pct}
              <small>%</small>
            </strong>
          </div>
          <div>
            <div className="total">
              <b>{done.length}</b> من {lessons.length} درسًا
            </div>
            <span className="muted">
              {
                units.filter((u) => u.lessons.every((l) => done.includes(l.id)))
                  .length
              }{" "}
              من {units.length} وحدات مكتملة
            </span>
          </div>
        </div>
        <div className="last">
          <BookOpen size={18} />
          <div>
            <small>آخر درس</small>
            <a href={"#lesson/" + last.id}>{last.title}</a>
          </div>
          <ChevronLeft size={16} />
        </div>
      </div>
      <div className="panel quick">
        <h3>
          <Zap />
          وصول سريع
        </h3>
        {[
          ["review/laws", "ملخّص القوانين", Calculator],
          ["review/cards", "بطاقات المراجعة", Copy],
          ["quiz/missed", "مراجعة الأخطاء", RotateCcw],
          ["quiz/final", "الاختبار الشامل", GraduationCap],
        ].map(([link, title, Icon], i) => (
          <a key={i} href={"#" + link}>
            <Icon size={19} />
            {String(title)}
            {i === 2 && <small>{missed.length}</small>}
            <ChevronLeft size={16} />
          </a>
        ))}
      </div>
      {attempts.length > 0 && (
        <a href="#practice" className="muted center">
          سجل المحاولات <ChevronLeft size={15} />
        </a>
      )}
    </aside>
  );
}
export function Home({ index = false }: { index?: boolean }) {
  const { current, done } = useStudent();
  const [open, set] = useState([current.unit]);
  const all = open.length === units.length;
  const H = index ? "h1" : "h2";
  return (
    <>
      {!index && <Hero />}
      <div className="wrap studyGrid">
        <section>
          <div className="bar">
            <H>
              <Route />
              {index ? "فهرس الدروس" : "مسار المذاكرة"}
            </H>
            <button onClick={() => set(all ? [] : units.map((u) => u.num))}>
              <ListChevronsUpDown size={18} />
              {all ? "طي الكل" : "توسيع الكل"}
            </button>
          </div>
          <div className="units">
            {units.map((u) => {
              const expanded = open.includes(u.num);
              const finished = u.lessons.filter((l) =>
                done.includes(l.id),
              ).length;
              return (
                <section
                  className={"panel unit " + (expanded ? "expanded" : "")}
                  key={u.num}
                >
                  <button
                    className="unitHead"
                    aria-expanded={expanded}
                    onClick={() =>
                      set(
                        expanded
                          ? open.filter((n) => n !== u.num)
                          : [...open, u.num],
                      )
                    }
                  >
                    <UnitIcon n={u.num} />
                    <span className="unitName">
                      <small>الوحدة {pad(u.num)}</small>
                      <strong>{u.title}</strong>
                    </span>
                    <span className="uScore">
                      <span>
                        {finished} / {u.lessons.length}
                      </span>
                      <span className="track">
                        <i
                          style={{
                            width: (finished / u.lessons.length) * 100 + "%",
                          }}
                        />
                      </span>
                    </span>
                    <ChevronDown size={19} className="chev" />
                  </button>
                  {expanded && (
                    <div className="list">
                      {u.lessons.map((l) => {
                        const now = l === current,
                          checked = done.includes(l.id);
                        return (
                          <a
                            key={l.id}
                            href={"#lesson/" + l.id}
                            className={
                              "row " +
                              (now ? "now " : "") +
                              (checked ? "checked" : "")
                            }
                          >
                            <span className="dot">
                              {checked ? (
                                <CircleCheck size={20} />
                              ) : now ? (
                                <Play size={11} fill="currentColor" />
                              ) : null}
                            </span>
                            <bdi>{l.id}</bdi>
                            <span>{l.title}</span>
                            {now && <small>الدرس الحالي</small>}
                            <ChevronLeft size={17} />
                          </a>
                        );
                      })}
                      <div className="unitActions">
                        <a href={"#review/summary/" + u.num}>
                          <Files size={17} />
                          مراجعة الوحدة
                        </a>
                        <a href={"#quiz/unit/" + u.num}>
                          <ClipboardCheck size={17} />
                          اختبار الوحدة
                        </a>
                      </div>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </section>
        <Progress />
      </div>
    </>
  );
}

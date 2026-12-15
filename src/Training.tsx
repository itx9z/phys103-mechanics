import { useState, useEffect, useRef } from "react";
import {
  Check,
  CircleCheck,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  BookOpen,
  X,
  PenLine,
  GraduationCap,
  History,
  ChevronLeft,
  ClipboardList,
  AlertCircle,
} from "lucide-react";
import { Crumb, Text, pad } from "./Common";
import { UnitIcon } from "./Home";
import { units, lessons, questions } from "./data";
import { course } from "./data/course";
import { suggested } from "./data/sources";
import { useStudent } from "./store";
import type { Question } from "./data/parse";

export function QuestionPanel({
  q,
  inline = false,
  onCheck,
}: {
  q: Question;
  inline?: boolean;
  onCheck?: (correct: boolean) => void;
}) {
  const { answer } = useStudent();
  const [pick, select] = useState(-1);
  const [graded, grade] = useState(false);
  const [options] = useState(() => {
    const list = [0, 1, 2];
    for (let i = 2; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  });
  const ok = pick === 0;
  function submit() {
    if (pick < 0 || graded) return;
    grade(true);
    answer(q.id, pick);
    onCheck?.(ok);
  }
  return (
    <div className="question">
      <fieldset>
        <legend>
          <Text s={q.prompt} />
        </legend>
        {options.map((n, i) => (
          <label
            className={
              "option " +
              (graded
                ? n === 0
                  ? "good"
                  : n === pick
                    ? "bad"
                    : ""
                : pick === n
                  ? "chosen"
                  : "")
            }
            key={n}
          >
            <input
              type="radio"
              name={q.id}
              checked={pick === n}
              disabled={graded}
              onChange={() => select(n)}
            />
            <span className="letter">{"أبج"[i]}</span>
            <span>
              <Text s={q.choices[n]} />
            </span>
            {graded && n === 0 ? (
              <Check size={21} />
            ) : graded && n === pick ? (
              <X size={21} />
            ) : (
              <i />
            )}
          </label>
        ))}
      </fieldset>
      {graded ? (
        <div role="status" className={"feedback " + (ok ? "good" : "bad")}>
          <strong>
            {ok ? <CircleCheck size={21} /> : <AlertCircle size={21} />}
            {ok ? "إجابة صحيحة" : "إجابة غير صحيحة"}
          </strong>
          {!ok && (
            <p>
              الإجابة الصحيحة هي{" "}
              <b>
                <Text s={q.choices[0]} />
              </b>
            </p>
          )}
          <p>
            <Text s={q.reason} />
          </p>
          {!inline && (
            <a href={"#lesson/" + q.lesson}>
              <BookOpen size={17} />
              راجع درس {lessons.find((l) => l.id === q.lesson)?.title}
              <ChevronLeft size={16} />
            </a>
          )}
          {inline && !ok && (
            <button
              onClick={() => {
                grade(false);
                select(-1);
              }}
            >
              <RotateCcw size={16} />
              حاول مرة أخرى
            </button>
          )}
        </div>
      ) : (
        <button className="primary verify" disabled={pick < 0} onClick={submit}>
          <Check size={20} />
          تحقّق من الإجابة
        </button>
      )}
    </div>
  );
}

const unitQs = (n: number) =>
  units[n - 1]?.lessons.flatMap((l) =>
    l.questions.filter((q) => q.level === 3 || q.level > 4),
  ) ?? [];
const final = questions.filter((q) => q.level === 4);
const drills = (id: string) =>
  questions.filter((q) => q.lesson === id && [1, 2].includes(q.level));
function amount(n: number) {
  return n === 1
    ? "سؤال واحد"
    : n === 2
      ? "سؤالان"
      : n >= 3 && n <= 10
        ? n + " أسئلة"
        : n + " سؤالًا";
}

export function Practice() {
  const { scores, attempts, missed, current } = useStudent();
  const [unit, choose] = useState(current.unit);
  const u = units[unit - 1];
  return (
    <div className="wrap page">
      <Crumb>التدريب</Crumb>
      <h1>التدريب والاختبارات</h1>
      <div className="practiceGrid">
        <div>
          <section className="banner blueprint">
            <GraduationCap size={43} />
            <div>
              <h2>الاختبار الشامل</h2>
              <p>{amount(final.length)} تغطّي الوحدات العشر</p>
            </div>
            <a className="primary" href="#quiz/final">
              ابدأ الاختبار
              <ArrowLeft size={19} />
            </a>
          </section>
          <h2>
            <PenLine />
            تدرّب حسب الوحدة
          </h2>
          <select
            aria-label="اختر وحدة التدريب"
            value={unit}
            onChange={(e) => choose(+e.target.value)}
          >
            {units.map((v) => (
              <option key={v.num} value={v.num}>
                {pad(v.num)} · {v.title}
              </option>
            ))}
          </select>
          <section className="panel drills">
            {u.lessons.map((l) => (
              <a href={"#quiz/drill/" + l.id} key={l.id}>
                <bdi>{l.id}</bdi>
                {l.title}
                <small>{amount(drills(l.id).length)}</small>
                <ChevronLeft size={18} />
              </a>
            ))}
            <a className="gold" href={"#quiz/unit/" + unit}>
              <ClipboardList size={21} />
              اختبار الوحدة<small>{amount(unitQs(unit).length)}</small>
              <ArrowLeft size={18} />
            </a>
          </section>
          <section className="banner blueprint sabrBanner">
            <ClipboardList size={33} />
            <div>
              <h2>جميع أسئلة سبر</h2>
              <p>تصفّح الأسئلة والرسوم حسب الفصل والقسم.</p>
            </div>
            <a className="secondary" href={`#sabr/${unit}`}>
              افتح بنك سبر <ArrowLeft size={18} />
            </a>
          </section>
          <details className="suggested">
            <summary>مسائل الكتاب المقترحة للفصل {unit}</summary>
            <p dir="ltr">{suggested[unit - 1].join(", ")}</p>
            <a className="muted ref" href="#sources">
              مرجع الكتاب والتوصيف <ChevronLeft size={15} />
            </a>
          </details>
        </div>
        <aside>
          <section className="panel">
            <h3>
              <RotateCcw />
              مراجعة الأخطاء
            </h3>
            <p className="muted">
              {missed.length
                ? amount(missed.length) + " بانتظار المراجعة"
                : "ستظهر هنا الأسئلة التي تخطئ فيها."}
            </p>
            {missed.length > 0 && (
              <a className="secondary" href="#quiz/missed">
                أعد المحاولة
                <ArrowLeft size={17} />
              </a>
            )}
          </section>
          <section className="panel record">
            <h3>
              <History />
              سجل المحاولات
            </h3>
            <p className="muted">
              أجبت عن {amount(new Set(attempts.map((a) => a.id)).size)} من أصل{" "}
              {questions.length}.
            </p>
            {scores
              .slice()
              .reverse()
              .map((s, i) => (
                <div key={i}>
                  <span>
                    {s.title}
                    <small>
                      {new Date(s.time).toLocaleDateString("ar-EG")}
                    </small>
                  </span>
                  <bdi dir="ltr">
                    {s.score} / {s.total}
                  </bdi>
                </div>
              ))}
            {attempts.length > 0 && (
              <details>
                <summary>آخر الإجابات</summary>
                {attempts
                  .slice(-10)
                  .reverse()
                  .map((a, i) => {
                    const q = questions.find((q) => q.id === a.id);
                    return (
                      q && (
                        <div key={i} className="recent">
                          <a href={"#lesson/" + q.lesson}>
                            <Text s={q.prompt} />
                          </a>
                          <small
                            className={a.pick === 0 ? "correct" : "incorrect"}
                          >
                            <Text s={q.choices[a.pick]} />
                            {a.pick === 0 ? " ✓" : " ×"}
                          </small>
                        </div>
                      )
                    );
                  })}
              </details>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}

type Session = { ids: string[]; pos: number; wrong: string[]; graded: boolean };
export function Quiz({ mode, id }: { mode: string; id: string }) {
  const { missed, patch, scores } = useStudent();
  const lesson = lessons.find((l) => l.id === id);
  const unit = units[Number(id) - 1];
  const title =
    mode === "final"
      ? "الاختبار الشامل"
      : mode === "missed"
        ? "مراجعة الأخطاء"
        : mode === "unit"
          ? "اختبار الوحدة " + id + " · " + unit?.title
          : "تدريب · " + lesson?.title;
  const sessionKey = course.storage + ".quiz." + mode + "." + id;
  const original =
    mode === "final"
      ? final
      : mode === "unit"
        ? unitQs(+id)
        : mode === "missed"
          ? missed
          : drills(id);
  function start(list: Question[]): Session {
    return { ids: list.map((q) => q.id), pos: 0, wrong: [], graded: false };
  }
  const [state, set] = useState<Session>(() => {
    try {
      const saved = sessionStorage.getItem(sessionKey);
      if (saved && mode !== "missed") {
        const data = JSON.parse(saved) as Session;
        if (data.ids.every((id) => questions.some((q) => q.id === id)))
          return data.graded
            ? { ...data, pos: data.pos + 1, graded: false }
            : data;
      }
    } catch {}
    return start(original);
  });
  const { ids, pos, wrong, graded } = state;
  const q = questions.find((q) => q.id === ids[pos]);
  const top = useRef<HTMLDivElement>(null);
  const total = ids.length,
    score = total - wrong.length;
  useEffect(() => {
    try {
      if (pos >= total || mode === "missed")
        sessionStorage.removeItem(sessionKey);
      else sessionStorage.setItem(sessionKey, JSON.stringify(state));
    } catch {}
  }, [state]);
  useEffect(() => {
    if (top.current) {
      top.current.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [pos]);
  function checked(ok: boolean) {
    const errors = ok ? wrong : [...wrong, q!.id];
    set({ ...state, graded: true, wrong: errors });
    if (pos + 1 === total)
      patch({
        scores: [
          ...scores,
          { title, score: total - errors.length, total, time: Date.now() },
        ],
      });
  }
  return (
    <div className="narrow page" ref={top} tabIndex={-1}>
      <Crumb to="practice" label="التدريب">
        {mode === "drill" ? "تمارين الدرس" : "الاختبارات"}
      </Crumb>
      <h1 className="quizTitle">{title}</h1>
      {q ? (
        <section className="panel board">
          <div className="quizMeta">
            <UnitIcon n={parseInt(q.lesson)} />
            <div>
              السؤال {pos + 1} من {total}
              <small>
                {mode === "drill"
                  ? q.level === 1
                    ? "تطبيق مباشر"
                    : "تطبيق متقدّم"
                  : units[parseInt(q.lesson) - 1].title}
              </small>
            </div>
            <span className="track">
              <i
                style={{ width: ((pos + Number(graded)) * 100) / total + "%" }}
              />
            </span>
          </div>
          <QuestionPanel q={q} key={q.id} onCheck={checked} />
          {graded && (
            <button
              className="primary next"
              onClick={() => set({ ...state, pos: pos + 1, graded: false })}
            >
              {pos + 1 === total ? "عرض النتيجة" : "السؤال التالي"}
              <ArrowLeft size={19} />
            </button>
          )}
        </section>
      ) : (
        <section className="panel result">
          <CircleCheck size={46} />
          <h2>
            {!total
              ? "لا توجد أسئلة للمراجعة"
              : wrong.length
                ? "أكملت المحاولة"
                : "أحسنت، كل الإجابات صحيحة"}
          </h2>
          {total > 0 && (
            <>
              <strong dir="ltr">
                {score} / {total}
              </strong>
              {wrong.length > 0 && (
                <button
                  className="primary"
                  onClick={() =>
                    set({ ids: wrong, wrong: [], pos: 0, graded: false })
                  }
                >
                  <RotateCcw size={18} />
                  إعادة الأسئلة الخاطئة
                </button>
              )}
              {mode !== "missed" && (
                <button
                  className="secondary"
                  onClick={() => set(start(original))}
                >
                  محاولة جديدة
                </button>
              )}
            </>
          )}
          <a href="#practice">
            <ArrowRight size={17} />
            العودة للتدريب
          </a>
        </section>
      )}
      {lesson && (
        <a href={"#lesson/" + lesson.id} className="center muted ref">
          <BookOpen size={16} />
          العودة إلى الدرس
        </a>
      )}
    </div>
  );
}

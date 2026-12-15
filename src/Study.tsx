import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  FileText,
  Files,
  PenLine,
  Search,
  TriangleAlert,
  RotateCcw,
  Lightbulb,
  ExternalLink,
  Calculator,
  Layers,
  Copy,
  Target,
  ClipboardCheck,
} from "lucide-react";
import { Crumb, Text, Formula, pad, match } from "./Common";
import { units, lessons } from "./data";
import { slides, syllabus, training } from "./data/sources";
import { course } from "./data/course";
import { useStudent } from "./store";
import type { Lesson } from "./data/parse";
import { QuestionPanel } from "./Training";
import Diagram from "./Diagram";

export function Reading({ lesson: l }: { lesson: Lesson }) {
  const { patch, done } = useStudent();
  const u = units[l.unit - 1];
  const completed = done.includes(l.id);
  useEffect(() => {
    patch({ last: l.id });
  }, [l.id]);
  const next = lessons[lessons.indexOf(l) + 1];
  return (
    <div className="wrap page">
      <Crumb to="lessons" label="الدروس">
        {u.title}
      </Crumb>
      <div className="readingGrid">
        <article>
          <div className="eyebrow">
            <bdi>{l.sections}</bdi>
            <bdi lang="en">{l.english}</bdi>
          </div>
          <h1>{l.title}</h1>
          <div className="goal">
            <Target size={23} />
            <span>بعد هذا الدرس ستعرف كيف {l.goal}</span>
          </div>
          <h2>الفكرة الأساسية</h2>
          <p>
            <Text s={l.summary} />
          </p>
          <p>
            <Text s={l.body.split("¶")[0]} />
          </p>
          <Formula value={l.formula} />
          <p>
            <Text s={l.body.split("¶")[1]} />
          </p>
          <Diagram id={l.id} />
          <h2>
            <Lightbulb />
            أمثلة محلولة
          </h2>
          {l.examples.map((ex, i) => (
            <section className="example panel" key={i}>
              <small>
                مثال {pad(i + 1)} · {i ? "تطبيق متقدّم" : "تطبيق مباشر"}
              </small>
              <h3>
                <Text s={ex.prompt} />
              </h3>
              <p>
                <Text s={ex.method} />
              </p>
              <Formula value={ex.formula} />
              <p>
                <Text s={ex.result} />
              </p>
            </section>
          ))}
          <section className="warn">
            <h3>
              <TriangleAlert />
              خطأ شائع
            </h3>
            <p>
              <Text s={l.mistake} />
            </p>
          </section>
          <h2>
            <ClipboardCheck />
            تحقّق من فهمك
          </h2>
          <div className="panel board">
            <QuestionPanel inline q={l.questions[0]} />
          </div>
          <div className="finish">
            <button
              className={completed ? "secondary correct" : "primary"}
              aria-pressed={completed}
              onClick={() =>
                patch({
                  done: completed
                    ? done.filter((x) => x !== l.id)
                    : [...done, l.id],
                })
              }
            >
              <Check size={19} />
              {completed ? "اكتمل الدرس" : "أنهيت الدرس"}
            </button>
            <a className="secondary" href={"#quiz/drill/" + l.id}>
              <PenLine size={17} />
              تدرّب الآن
            </a>
          </div>
          <a
            className="nextLesson"
            href={next ? "#lesson/" + next.id : "#quiz/final"}
          >
            <span>
              <small>{next ? "الدرس التالي" : "أكملت المسار"}</small>
              {next?.title || "الاختبار الشامل"}
            </span>
            <ArrowLeft />
          </a>
          <a className="muted ref" href="#sources">
            <FileText size={17} />
            مصادر الدرس · الفصل {u.num} · <bdi>{l.sections}</bdi>
          </a>
        </article>
        <aside>
          <div className="panel sideLinks">
            <small>الوحدة {pad(u.num)}</small>
            <h3>{u.title}</h3>
            {u.lessons.map((s) => (
              <a
                key={s.id}
                href={"#lesson/" + s.id}
                className={l === s ? "here" : ""}
              >
                <bdi>{s.id}</bdi>
                {s.title}
                {done.includes(s.id) && <Check className="correct" size={15} />}
              </a>
            ))}
            <a href={"#review/summary/" + u.num}>
              <Files size={18} />
              مراجعة الوحدة
            </a>
            <a href={"#quiz/unit/" + u.num}>
              <ClipboardCheck size={18} />
              اختبار الوحدة
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
function Cards({ list }: { list: Lesson[] }) {
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const l = list[i];
  function change(i: number) {
    setI(i);
    setFlip(false);
  }
  return (
    <div className="flash">
      <button
        className="panel blueprint"
        onClick={() => setFlip(!flip)}
        aria-expanded={flip}
      >
        <small>
          {l.title} · <bdi>{l.id}</bdi>
        </small>
        {flip ? (
          <span>
            <Text s={l.summary} />
          </span>
        ) : (
          <strong>{l.flash}</strong>
        )}
        <span className="center gold">
          <RotateCcw size={18} />
          {flip ? "أظهر السؤال" : "أظهر الإجابة"}
        </span>
      </button>
      <div className="bar">
        <button disabled={i === 0} onClick={() => change(i - 1)}>
          <ArrowRight size={19} />
          السابقة
        </button>
        <bdi>
          {i + 1} / {list.length}
        </bdi>
        <button onClick={() => change((i + 1) % list.length)}>
          {i === list.length - 1 ? "من البداية" : "التالية"}
          <ArrowLeft size={19} />
        </button>
      </div>
    </div>
  );
}
const tabs = [
  ["summary", "الملخّصات", FileText],
  ["laws", "القوانين", Calculator],
  ["cards", "البطاقات", Copy],
] as const;

export function Review({
  tab = "summary",
  filter,
}: {
  tab?: string;
  filter: number;
}) {
  const [query, set] = useState("");
  const list = lessons.filter(
    (l) => (!filter || filter === l.unit) && match(l, query),
  );
  const u = units[filter - 1];
  return (
    <div className="narrow page">
      <Crumb>المراجعة</Crumb>
      <h1>مراجعة سريعة</h1>
      <div className="tabs">
        {tabs.map(([key, name, Icon]) => (
          <a
            key={key}
            href={"#review/" + key + "/" + filter}
            aria-current={tab === key ? "page" : undefined}
          >
            <Icon size={18} />
            {name}
          </a>
        ))}
      </div>
      <div className="filters">
        <select
          aria-label="تصفية حسب الوحدة"
          value={filter}
          onChange={(e) =>
            (location.hash = "review/" + tab + "/" + e.target.value)
          }
        >
          <option value={0}>كل الوحدات</option>
          {units.map((u) => (
            <option value={u.num} key={u.num}>
              {pad(u.num)} · {u.title}
            </option>
          ))}
        </select>
        <label className="field">
          <Search size={19} />
          <input
            aria-label="بحث في الملخصات"
            placeholder="بحث في الملخّصات…"
            value={query}
            onChange={(e) => set(e.target.value)}
          />
        </label>
      </div>
      {u && (
        <section className="overview">
          <h2>{u.title}</h2>
          <p>{u.summary}</p>
          <a href={"#quiz/unit/" + filter}>
            اختبار الوحدة
            <ChevronLeft size={17} />
          </a>
        </section>
      )}
      {!list.length ? (
        <p>لا توجد نتائج مطابقة.</p>
      ) : tab === "cards" ? (
        <Cards list={list} key={query} />
      ) : (
        list.map((l) => (
          <section className="reviewItem" key={l.id}>
            <h3>
              <a href={"#lesson/" + l.id}>
                <bdi>{l.sections}</bdi>
                {l.title}
                <ChevronLeft size={18} />
              </a>
            </h3>
            {tab !== "laws" && (
              <p>
                <Text s={l.summary} />
              </p>
            )}
            <Formula value={l.formula} />
          </section>
        ))
      )}
    </div>
  );
}

export function Sources() {
  return (
    <div className="narrow page sources">
      <Crumb>المصادر</Crumb>
      <h1>مصادر المقرر</h1>
      <h2>
        <BookOpen />
        المنهج والشرح
      </h2>
      <p>
        يتبع ترتيب {course.code} جدول الصفحة الأولى من{" "}
        <a href={syllabus}>توصيف المقرر</a>، ومرجعه{" "}
        <bdi>Serway, Physics for Scientists and Engineers, 6th ed.</bdi> جُمعت
        الأقسام المتصلة في دروس، وأرقامها بجوار العناوين. الساعات نظرية بحسب
        الجدول. لا يشمل الموقع تجارب المختبر.
      </p>
      <p>
        استند الشرح إلى عروض المقرر التالية. قد يحتاج فتح الملفات إلى صلاحية في
        Google Drive.
      </p>
      <section className="panel sideLinks">
        {units.map((u) => (
          <a
            key={u.num}
            href={slides[u.num - 1].url}
            target="_blank"
            rel="noreferrer"
          >
            <span>
              {pad(u.num)} · {u.title}
              <small dir="ltr">
                {u.lessons.map((l) => l.sections).join(", ")}
              </small>
            </span>
            <bdi>{slides[u.num - 1].title}</bdi>
            <ExternalLink size={15} />
          </a>
        ))}
      </section>
      <p>
        ورد تعريف الكيلوغرام التاريخي في العرض الأول. التعريف الحديث وفق{" "}
        <a href="https://www.bipm.org/en/measurement-units/si-base-units">
          المكتب الدولي للأوزان والمقاييس
        </a>
        .
      </p>
      <h2>
        <Layers />
        التدريب والحلول
      </h2>
      <p>
        استلهمنا أنماط المسائل من <a href={training}>مجلد سبر لمقرر الفيزياء</a>
        ، من ملفات الأقسام في الفصول 1 إلى 5، وملف <bdi>CH6-10</bdi> للفصول
        الباقية. أعدنا صياغة الأمثلة والأسئلة وحسبنا الحلول للمعطيات المعروضة.
        هذه أسئلة تدريبية مستقلة وليست نسخة من الاختبارات أو مفتاح إجابة رسميًا.
      </p>
      <p>
        لا يحتوي ملفّا 1.1 و3.2 على أسئلة، فأضفنا تطبيقات من مفاهيم العرضين.
        أدرجنا التصادمات في بُعدين وفق القسم 9.4 في التوصيف وتمارين الفصل التاسع
        في سبر، إذ لم يظهر شرحها في النص المتاح من عرض الفصل. راجع أيضًا مسائل
        الكتاب المقترحة في التوصيف.
      </p>
    </div>
  );
}

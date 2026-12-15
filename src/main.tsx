import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Search,
  Sun,
  Moon,
  House,
  BookOpen,
  Layers,
  PenLine,
  ChevronLeft,
  X,
  LibraryBig,
} from "lucide-react";
import { course } from "./data/course";
import { lessons, units } from "./data";
import { match, normalize } from "./Common";
import { Home } from "./Home";
import { ProfileContext, useRoute, useProfile, useStudent } from "./store";
import { Reading, Review, Sources } from "./Study";
import { Practice, Quiz } from "./Training";
import { SabrLibrary } from "./Sabr";
import "katex/dist/katex.min.css";
import "./theme.css";
import "./style.css";
import "./pages.css";
const links = [
  ["home", "الرئيسية", House],
  ["lessons", "الدروس", BookOpen],
  ["practice", "التدريب", PenLine],
  ["review", "المراجعة", Layers],
] as const;

function Header({ page }: { page: string }) {
  const { light, patch } = useStudent();
  const search = useRef<HTMLDialogElement>(null);
  const [query, set] = useState("");
  const hits = lessons
    .filter((l) => match(l, query))
    .sort(
      (a, b) =>
        Number(normalize(b.title).includes(normalize(query))) -
        Number(normalize(a.title).includes(normalize(query))),
    );
  function open() {
    set("");
    search.current?.showModal();
  }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(
          (e.target as HTMLElement).tagName,
        )
      ) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <header>
      <div className="wrap nav">
        <a className="logo" href="#home">
          <img src="./mark.svg" alt="" />
          {course.brand}
        </a>
        <nav>
          {links.map(([k, title, Icon]) => (
            <a
              key={k}
              href={"#" + k}
              aria-current={page === k ? "page" : undefined}
            >
              <Icon size={18} />
              {title}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button onClick={open} className="search" aria-label="بحث">
            <Search size={18} />
            <span>بحث في المقرر</span>
            <kbd>/</kbd>
          </button>
          <button
            onClick={() => patch({ light: !light })}
            className="theme"
            aria-label={light ? "الوضع الداكن" : "الوضع الفاتح"}
          >
            {light ? <Moon size={20} /> : <Sun size={21} />}
          </button>
        </div>
      </div>
      <dialog
        ref={search}
        aria-label="البحث في المقرر"
        onClick={(e) => {
          if (e.target === search.current) search.current.close();
        }}
      >
        <div>
          <label className="field">
            <Search />
            <input
              autoFocus
              aria-label="بحث في المقرر"
              value={query}
              onChange={(e) => set(e.target.value)}
              placeholder="ابحث عن درس أو قانون…"
              onKeyDown={(e) => {
                if (e.key === "Enter" && hits.length) {
                  location.hash = "lesson/" + hits[0].id;
                  search.current?.close();
                }
              }}
            />
            <button aria-label="إغلاق" onClick={() => search.current?.close()}>
              <X />
            </button>
          </label>
          <div className="hits">
            {hits.length ? (
              hits.map((l) => (
                <a
                  key={l.id}
                  onClick={() => search.current?.close()}
                  href={"#lesson/" + l.id}
                >
                  <bdi>{l.id}</bdi>
                  <div>
                    {l.title}
                    <small>{units[l.unit - 1].title}</small>
                  </div>
                  <ChevronLeft size={17} />
                </a>
              ))
            ) : (
              <p>لا توجد نتائج. جرّب كلمة أقصر.</p>
            )}
          </div>
        </div>
      </dialog>
    </header>
  );
}
function App() {
  const profile = useProfile();
  const route = useRoute();
  const [page, key, arg] = route.split("/");
  const lesson = lessons.find((l) => l.id === key);
  return (
    <ProfileContext.Provider value={profile}>
      <div className={"app " + (profile.light ? "light" : "")}>
        <a
          className="skip"
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector("main")?.focus();
          }}
        >
          انتقل إلى المحتوى
        </a>
        <Header
          page={
            page === "lesson" ? "lessons" : page === "quiz" || page === "sabr" ? "practice" : page
          }
        />
        {profile.warning && (
          <div role="alert">
            تعذّر الحفظ على هذا الجهاز. سيبقى التقدّم حتى تحديث الصفحة فقط.
          </div>
        )}
        <main tabIndex={-1} key={route}>
          {page === "lesson" && lesson ? (
            <Reading lesson={lesson} />
          ) : page === "review" ? (
            <Review tab={key} filter={Number(arg) || 0} />
          ) : page === "practice" ? (
            <Practice />
          ) : page === "sabr" ? (
            <SabrLibrary unit={Number(key)} section={arg} />
          ) : page === "quiz" ? (
            <Quiz mode={key} id={arg} />
          ) : page === "sources" ? (
            <Sources />
          ) : (
            <Home index={page === "lessons"} />
          )}
        </main>
        <footer className="wrap">
          <span>
            {course.brand} · {course.code}
          </span>
          <a href="#sources">
            <LibraryBig size={17} />
            مصادر المقرر
          </a>
        </footer>
      </div>
    </ProfileContext.Provider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);

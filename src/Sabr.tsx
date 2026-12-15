import { ArrowLeft, ClipboardList, ExternalLink } from "lucide-react";
import { Crumb, pad } from "./Common";
import { units } from "./data";
import { sabrByUnit, sabrDocumentUrl } from "./data/sabr";
import { training } from "./data/sources";

export function SabrLibrary({ unit, section }: { unit: number; section?: string }) {
  const current = units[unit - 1] ?? units[0];
  const documents = sabrByUnit[current.num - 1];
  const selected = documents.find((document) => document.section === section) ?? documents[0];
  const view = sabrDocumentUrl(selected.id, "view");

  return (
    <div className="wrap page">
      <Crumb to="practice" label="التدريب">سبر</Crumb>
      <h1>جميع أسئلة سبر</h1>
      <div className="sabrLayout">
        <div>
          <section className="panel sabrIndex" aria-label="فهرس أسئلة سبر">
            <label htmlFor="sabr-unit">اختر فصل سبر</label>
            <select id="sabr-unit" value={current.num}
              onChange={(event) => { location.hash = "sabr/" + event.target.value; }}>
              {units.map((entry) => (
                <option key={entry.num} value={entry.num}>{pad(entry.num)} · {entry.title}</option>
              ))}
            </select>
            {documents.length > 1 && (
              <nav aria-label="أقسام سبر في الفصل">
                {documents.map((document) => (
                  <a key={document.section}
                    href={"#sabr/" + current.num + "/" + document.section}
                    aria-current={selected === document ? "page" : undefined}>
                    <bdi>{document.section}</bdi>
                    <span>{document.title}</span>
                    <ArrowLeft size={15} />
                  </a>
                ))}
              </nav>
            )}
          </section>
          <a className="muted ref" href={training} target="_blank" rel="noreferrer">
            <ExternalLink size={16} /> مجلد سبر الكامل
          </a>
        </div>
        <section className="panel sabrViewer" aria-label="عارض ملف أسئلة سبر">
          <div className="sabrViewerHead">
            <div>
              <h2><ClipboardList size={20} /> {selected.title}</h2>
              {selected.pages ? (
                <p>هذا الفصل في الصفحات <bdi>{selected.pages.join("–")}</bdi> من ملف الفصول <bdi>6–10</bdi>.</p>
              ) : (
                <p>أسئلة سبر للقسم <bdi>{selected.section}</bdi></p>
              )}
            </div>
            <a className="secondary" href={view} target="_blank" rel="noreferrer">
              <ExternalLink size={17} /> فتح الملف الأصلي
            </a>
          </div>
          <iframe title={"أسئلة سبر · " + selected.title} src={sabrDocumentUrl(selected.id, "preview")} />
          <p className="sabrViewerNote">إذا تعذّر العرض هنا، افتح الملف الأصلي في Google Drive.</p>
        </section>
      </div>
    </div>
  );
}

# مَدار — فيز 103 (فيزياء عامة: ميكانيكا)

موقع مذاكرة عربي (React + TypeScript + Vite) يضم: مراجعة وبطاقات، 24 درسًا مشروحًا بأمثلة ومحاكاة تفاعلية، تدريبًا واختبارات، وبنك سبر الكامل.

## الخطوط (مستضافة محليًا عبر @fontsource، ترخيص OFL)
- Readex Pro للعناوين
- IBM Plex Sans Arabic للنصوص

## البنية
- `src/config/courseConfig.ts` — اسم المقرر ورمزه والألوان والمصادر في مكان واحد
- `src/data/` — الوحدات والدروس والأسئلة (منفصلة عن الواجهة)، و`sabrBank.ts` بنك سبر
- `src/pages`, `src/components` — الواجهة
- `scripts/` — سكربتات استخراج بنك سبر من ملفات PDF (الملفات الأصلية غير منشورة)

## إعادة الاستخدام لمادة أخرى
عدّل `courseConfig.ts` وملفات `src/data/` ثم أعد تصميم الهوية في `src/index.css`.

## التشغيل
```
npm ci && npm run dev
npm run build
```
النشر تلقائي إلى GitHub Pages عبر `.github/workflows/deploy.yml`.

## المصادر
- توصيف المقرر الرسمي (Syllabus) وشرائح CH1–CH10 للمقرر؛ الكتاب: Serway, Physics for Scientists and Engineers, 6th ed.
- أسئلة التدريب: ملفات «سبر – فيز 103» (اختبارات جامعة الملك سعود السابقة)، وتُعرض مع رابط المصدر ورقم الصفحة.

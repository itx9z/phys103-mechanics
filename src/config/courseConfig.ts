import type { ArcId } from '../types/course';

/**
 * Single centralized configuration for the entire course identity, metadata,
 * typography, color tokens, and official curriculum sources.
 * To reuse this platform for another course, update this configuration file
 * and replace the data modules in `src/data/`.
 */
export const COURSE_CONFIG = {
  platformName: 'مَدار',
  code: 'فيز 103',
  codeEn: 'PHYS 103',
  name: 'الفيزياء العامة — الميكانيكا',
  shortName: 'الميكانيكا الكلاسيكية',
  institution: 'جامعة الملك سعود — قسم الفيزياء والفلك',
  textbook: 'Physics for Scientists and Engineers (6th Edition) — Raymond A. Serway',
  totalHours: 41,
  storageKey: 'madar_phys103_progress_v1',
  defaultFirstLessonId: 'ch1-standards',

  heroTagline:
    'مسار مذاكرة عربي مصمّم لقراءة هادئة وفهم عميق لقوانين الحركة والقوى والطاقة والدوران، مع مختبرات متجهات تفاعلية وتدريبات اختبارات سابقة مصحّحة خطوة بخطوة.',

  arcs: [
    {
      id: 'kinematics' as ArcId,
      label: 'المسار الأول · وصف الحركة والمتجهات',
      chaptersRange: 'الوحدات 1 – 4',
      description: 'كيف نقيس الكميات الفيزيائية ونصف موضع الجسيم وسرعته وتسارعه في بُعد واحد وفي المستوى دون البحث بعد في مسبّب الحركة.',
    },
    {
      id: 'dynamics' as ArcId,
      label: 'المسار الثاني · مسببات الحركة وقوانين نيوتن',
      chaptersRange: 'الوحدتان 5 – 6',
      description: 'الربط بين القوى المؤثرة على الجسم وتسارعه الخطي أو المركزي عبر مخطط الجسم الحر وقوى الاحتكاك والمنعطفات.',
    },
    {
      id: 'conservation-rotation' as ArcId,
      label: 'المسار الثالث · الطاقة والزخم ودوران الأجسام الجاسئة',
      chaptersRange: 'الوحدات 7 – 10',
      description: 'قوانين الحفظ الكبرى (الطاقة الميكانيكية والزخم الخطي) وتعميم الميكانيكا على الأجسام الممتدة التي تدور حول محور ثابت.',
    },
  ],

  typography: {
    headingFamily: '"Readex Pro", "IBM Plex Sans Arabic", system-ui, -apple-system, sans-serif',
    bodyFamily: '"IBM Plex Sans Arabic", system-ui, -apple-system, "Segoe UI", sans-serif',
    mathFamily: 'KaTeX_Main, "Times New Roman", serif',
    hostedLocally: true,
    license: 'SIL Open Font License 1.1 (Self-hosted WOFF2)',
    readingColumnMaxCh: 68,
  },

  palette: {
    light: {
      bgCanvas: '#F7F4EC',
      bgSurface: '#FFFDF8',
      bgSubtle: '#EFECE2',
      inkPrimary: '#172026',
      inkSecondary: '#47545E',
      primaryAccent: '#0F4C5C',
      vectorForceAccent: '#C84B31',
      stateSuccess: '#1D7A52',
      stateError: '#B83227',
      stateProgress: '#B4690E',
    },
    dark: {
      bgCanvas: '#10151A',
      bgSurface: '#171F26',
      bgSubtle: '#1E2831',
      inkPrimary: '#ECEAE3',
      inkSecondary: '#A8B3BC',
      primaryAccent: '#52B7CC',
      vectorForceAccent: '#E76F51',
      stateSuccess: '#38B27E',
      stateError: '#E56358',
      stateProgress: '#E09F3E',
    },
  },

  sources: {
    syllabusTitle: 'التوصيف الرسمي لمقرر 103 فيز (103Phys Course Outline — Serway 6th Ed.)',
    syllabusUrl: 'https://drive.google.com/file/d/1yo5fVXUkangL5g9NOjCzYniZZayuTWdT/view',
    trainingFolderTitle: 'بنك أسئلة الاختبارات السابقة — مبادرة سبر (فيز 103)',
    trainingFolderUrl: 'https://drive.google.com/drive/folders/14r5vye_P8sz9y0m8ric2FwuBNhvjQ_CR',
    slidesAuthorNote: 'عروض الشرح المعتمدة للمقرر (CH1_MA إلى CH10_MA_All — د. مشعل الحربي، مبنية على مرجع Serway الطبعة السادسة)',
    verificationNotes: [
      'طوبق نطاق المقرر وترتيب الوحدات العشر والأقسام المقررة بالكامل مع ملف التوصيف الرسمي (103Phys course outline.pdf) وسلايدات CH1_MA حتى CH10_MA_All.',
      'الأقسام المحذوفة رسميًا في التوصيف (مثل 1.2، 1.3، 1.6، 2.4، 3.5، 4.6، 6.2–6.5، 7.1، 7.9، 9.5–9.7، 10.9) استُبعدت التزامًا بخطة المقرر المعتمدة.',
      'في ملفات «سبر - فيز 103» لا توجد أسئلة اختبارات سابقة مفردة للقسمين التمهيديين 1.1 (معايير القياس) و3.2 (الكميات القياسية والمتجهة) كما نصّ الملفان صراحة؛ لذا صيغت تمارينهما من أمثلة سلايدات CH1_MA وCH3_MA وأسئلة التحقق في مرجع Serway.',
    ],
  },
} as const;

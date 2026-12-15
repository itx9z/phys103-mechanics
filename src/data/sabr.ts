export type SabrDocument = {
  section: string;
  title: string;
  id: string;
  pages?: readonly [number, number];
};

const combined = "13UKDMyFKxiUwxTw1QOpEd43C0KOI0y9Z";

export const sabrByUnit: readonly (readonly SabrDocument[])[] = [
  [
    { section: "1.1", title: "معايير الطول والكتلة والزمن", id: "1RdJ7EAOgp128W96S38Dj0ogSprEmMEw3" },
    { section: "1.4", title: "التحليل البُعدي", id: "1nrVbx97c9bTGaklbVLakvDhImQURJyKy" },
    { section: "1.5", title: "تحويل الوحدات", id: "1YljYb82gE-GBeziisilLwj0Y7Bx4Cs_D" },
  ],
  [
    { section: "2.1", title: "الموقع والسرعة", id: "1XnIhzkxxlIpPQFHEzOLzJxX4GqGwSvAF" },
    { section: "2.2", title: "السرعة اللحظية", id: "1BzNc6ymbufb1vFD5cZyJsDASwYyDWMH5" },
    { section: "2.3", title: "التسارع", id: "1W-Ps86Gk_PtPtNOSrmtvpInJ2cfsYJKy" },
    { section: "2.5", title: "الحركة بتسارع ثابت", id: "1S2faCfZiSHjKppRk5-Y0GsKAD1VmliVP" },
    { section: "2.6", title: "السقوط الحر", id: "1xZJPA_i-l1rc4cFq-5jVRoov5GODV7xm" },
  ],
  [
    { section: "3.1", title: "أنظمة الإحداثيات", id: "1sQKbuJdbRxQ7j52tf3CB9n99_bxgA4fy" },
    { section: "3.2", title: "الكميات القياسية والمتجهة", id: "1qdR95Dfb4DpiPmh5KBpj9ej0DNk3GktS" },
    { section: "3.3", title: "خصائص المتجهات", id: "1y7BN9u1wMfV8j6x1hbrK3ljspEyxadxY" },
    { section: "3.4", title: "مركّبات المتجه ومتجهات الوحدة", id: "145LS_y25d-u-kXevT4ZevNy8WPq9-7mI" },
  ],
  [
    { section: "4.1", title: "متجهات الموقع والسرعة والتسارع", id: "1I66TnB3EsmBlzjiq82PG4UPsiE2g665h" },
    { section: "4.2", title: "الحركة في بُعدين بتسارع ثابت", id: "1BP6Zml7zhPj-UamkyIWoiQOXHsVZqxFx" },
    { section: "4.3", title: "حركة المقذوفات", id: "1gavEPcGOH1e6XdtW3b1aDAMU2zqKO5dA" },
    { section: "4.4", title: "الحركة الدائرية المنتظمة", id: "1qNU2lT9feIiYrTkHhopLt2c61ND5omm-" },
    { section: "4.5", title: "التسارع المماسي والمركزي", id: "1GdxTZ574QDgbCPv0S2KziN5vJxzZkZBN" },
  ],
  [
    { section: "5.1–5.6", title: "مفهوم القوة وقوانين نيوتن", id: "1b1Mgzhb18khqqrpFgJHVEb5a2mcSzPBE" },
    { section: "5.7", title: "تطبيقات قوانين نيوتن", id: "1U_9gk7Czfdj0PL7Z-ltNR-NZeoGnAiby" },
    { section: "5.8", title: "قوى الاحتكاك", id: "16qStMDdIFLezJXC6RdnVsS49EvUbx3Ac" },
  ],
  [{ section: "6", title: "الحركة الدائرية", id: combined, pages: [1, 16] }],
  [{ section: "7", title: "الطاقة وانتقالها", id: combined, pages: [17, 48] }],
  [{ section: "8", title: "طاقة الوضع", id: combined, pages: [49, 73] }],
  [{ section: "9", title: "الزخم والتصادمات", id: combined, pages: [74, 90] }],
  [{ section: "10", title: "الحركة الدورانية", id: combined, pages: [91, 104] }],
];

export const sabrDocumentUrl = (id: string, mode: "view" | "preview") =>
  `https://drive.google.com/file/d/${id}/${mode}`;

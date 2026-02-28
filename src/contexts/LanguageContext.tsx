import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "ar" | "en";

const translations = {
  ar: {
    navFeatures: "المميزات",
    navPricing: "الأسعار",
    navCta: "ابدأ مجاناً",
    heroAiBadge: "مدعوم بالذكاء الاصطناعي",
    heroTitle1: "مكتبك (لاموأخذة) الخلفي",
    heroTitle2: "كلّو في مكان واحد",
    heroDesc: "بتاع كلو هو مساعدك الذكي اللي بيدير HR، المحاسبة، المالية، والقانون - بكلام عربي بسيط وبدون تعقيد. مصمّم خصيصاً للشركات الصغيرة والمتوسطة في الشرق الأوسط.",
    heroCta: "ابدأ مجاناً",
    heroDemo: "جرّب الديمو 👇",
    perk1: "تكلّم بالعربي وهو يفهمك",
    perk2: "بياناتك محمية ومشفّرة",
    perk3: "يخلّص شغل ساعات في دقايق",
    perk4: "متوافق مع قوانين المنطقة",
    featuresTitle: "أربع أقسام، مساعد واحد",
    featuresDesc: "كل اللي محتاجه عشان تدير شركتك باحترافية",
    featureHr: "موارد بشرية",
    featureFinance: "محاسبة ومالية",
    featureLegal: "شؤون قانونية",
    featureReports: "تقارير ذكية",
    featureHrDesc: "توظيف، عقود، رواتب، وإجازات - كلو بأمر واحد",
    featureFinanceDesc: "فواتير، مصروفات، تقارير مالية، وضرائب",
    featureLegalDesc: "عقود، مراجعات قانونية، وامتثال",
    featureReportsDesc: "تحليلات وتقارير شاملة بضغطة زر",
    demoLabel: "جرّبه بنفسك",
    demoTitle: "شوف بتاع كلو وهو شغّال",
    demoDesc: "اكتب أي سؤال عن HR أو المالية وشوف الذكاء الاصطناعي وهو شغّال",
    ctaTitle: "جاهز تبدأ؟",
    ctaDesc: "ابدأ مجاناً وخلّي بتاع كلو يدير لك الشغل الممل 😎",
    ctaBtn: "ابدأ مجاناً - ٣٠ يوم تجربة",
    footerMade: "مصمّم بـ ❤️ للشركات الصغيرة والمتوسطة في الشرق الأوسط",
  },
  en: {
    navFeatures: "Features",
    navPricing: "Pricing",
    navCta: "Start Free",
    heroAiBadge: "AI-Powered",
    heroTitle1: "Your Back Office",
    heroTitle2: "All in One Place",
    heroDesc: "Bta' Kolo is your smart assistant that manages HR, Accounting, Finance, and Legal — in simple language, no complexity. Designed for SMBs in the Middle East.",
    heroCta: "Start Free",
    heroDemo: "Try the Demo 👇",
    perk1: "Speaks your language naturally",
    perk2: "Your data is encrypted & secure",
    perk3: "Hours of work done in minutes",
    perk4: "Compliant with regional laws",
    featuresTitle: "Four Departments, One Assistant",
    featuresDesc: "Everything you need to run your business like a pro",
    featureHr: "Human Resources",
    featureFinance: "Finance & Accounting",
    featureLegal: "Legal Affairs",
    featureReports: "Smart Reports",
    featureHrDesc: "Hiring, contracts, payroll & leaves — one command",
    featureFinanceDesc: "Invoices, expenses, financial reports & taxes",
    featureLegalDesc: "Contracts, legal reviews & compliance",
    featureReportsDesc: "Analytics & comprehensive reports at a click",
    demoLabel: "Try it yourself",
    demoTitle: "See Bta' Kolo in Action",
    demoDesc: "Ask any HR or Finance question and watch the AI work",
    ctaTitle: "Ready to Start?",
    ctaDesc: "Start free and let Bta' Kolo handle the boring stuff 😎",
    ctaBtn: "Start Free — 30 Day Trial",
    footerMade: "Made with ❤️ for SMBs in the Middle East",
  },
};

type Translations = typeof translations.ar & typeof translations.en;

type LanguageContextType = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
  dir: "rtl" | "ltr";
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("ar");
  const t = translations[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};

"use client";

import React from "react";
import Link from "next/link";
import { softwares, getLocalizedSoftware } from "../../data/softwares";
import { useLanguage } from "../../context/LanguageContext";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Languages,
  Terminal,
} from "lucide-react";

const WHATSAPP_NUMBER = "212658204441";

const COMPARE_UI = {
  fr: {
    brandSub: "STUDIO",
    backHome: "Accueil",
    title: "Comparatif des solutions logicielles",
    subtitle:
      "Comparez nos logiciels métiers selon votre activité, votre besoin hors-ligne et vos priorités quotidiennes.",
    colSoftware: "Logiciel",
    colCategory: "Secteur",
    colPrice: "Licence / Formule",
    colHighlights: "Points clés",
    colActions: "Actions",
    viewSheet: "Voir détail",
    askWhatsapp: "Demander sur WhatsApp",
  },
  ar: {
    brandSub: "ستوديو",
    backHome: "الرئيسية",
    title: "مقارنة الحلول البرمجية",
    subtitle:
      "قارن بين برامجنا المهنية حسب مجال نشاطك وحاجتك للعمل بدون إنترنت وأولوياتك اليومية.",
    colSoftware: "البرنامج",
    colCategory: "المجال",
    colPrice: "الترخيص / الصيغة",
    colHighlights: "أبرز المزايا",
    colActions: "الإجراءات",
    viewSheet: "عرض التفاصيل",
    askWhatsapp: "طلب عبر واتساب",
  },
} as const;

export default function ComparatifPage() {
  const { lang, setLang, isRtl } = useLanguage();
  const t = COMPARE_UI[lang];
  const localizedList = softwares.map((s) => getLocalizedSoftware(s, lang));

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className={`min-h-screen bg-white text-slate-900 ${
        isRtl ? "text-right" : "text-left"
      }`}
    >
      <header className="sticky top-4 z-50 px-4">
        <nav className="max-w-6xl mx-auto h-14 px-4 sm:px-5 rounded-full bg-white/85 backdrop-blur-xl border border-slate-200/80 shadow-sm flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:text-violet-600 transition"
            >
              <ArrowLeft className={`w-4 h-4 ${isRtl ? "rotate-180" : ""}`} />
              <span>{t.backHome}</span>
            </Link>
            <span className="text-slate-300">|</span>
            <Link href="/" className="flex items-center gap-1.5">
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-600 to-violet-600 flex items-center justify-center">
                <Terminal className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-bold text-sm text-slate-900">
                DEV<span className="text-violet-600">{t.brandSub}</span>
              </span>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setLang(lang === "fr" ? "ar" : "fr")}
            className="text-xs font-bold px-3 py-2 rounded-full bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-slate-800 transition flex items-center gap-1.5"
          >
            <Languages className="w-3.5 h-3.5 text-violet-600" />
            <span>{lang === "fr" ? "العربية" : "FR"}</span>
          </button>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-14 pb-24">
        <div className="max-w-3xl mb-10">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-3">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                <th className="p-4 font-bold text-start">{t.colSoftware}</th>
                <th className="p-4 font-bold text-start">{t.colCategory}</th>
                <th className="p-4 font-bold text-start">{t.colPrice}</th>
                <th className="p-4 font-bold text-start">{t.colHighlights}</th>
                <th className="p-4 font-bold text-start">{t.colActions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {localizedList.map((soft) => {
                const phone = soft.whatsappPhone || WHATSAPP_NUMBER;
                const waText =
                  lang === "ar"
                    ? `السلام عليكم، أرغب في الحصول على معلومات حول برنامج ${soft.name}`
                    : `Bonjour, je souhaite des informations sur ${soft.name}`;
                return (
                  <tr key={soft.id} className="align-top hover:bg-slate-50/50">
                    <td className="p-4 font-bold text-slate-900 min-w-[180px]">
                      <div>{soft.name}</div>
                      {soft.badge && (
                        <span className="inline-block mt-1 text-[11px] font-semibold px-2 py-0.5 rounded-md bg-violet-50 text-violet-700 border border-violet-200">
                          {soft.badge}
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-slate-700 whitespace-nowrap">
                      {soft.category}
                    </td>
                    <td className="p-4 font-semibold text-violet-700 whitespace-nowrap">
                      {soft.price}
                    </td>
                    <td className="p-4 min-w-[280px]">
                      <ul className="space-y-1.5">
                        {soft.features.slice(0, 4).map((feat, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                          >
                            <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="p-4 min-w-[180px]">
                      <div className="flex flex-col gap-2">
                        <Link
                          href={`/logiciel/${soft.id}`}
                          className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold text-center hover:bg-slate-800 transition"
                        >
                          {t.viewSheet}
                        </Link>
                        <a
                          href={`https://wa.me/${phone}?text=${encodeURIComponent(waText)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-xs font-semibold text-center inline-flex items-center justify-center gap-1 hover:opacity-95 transition"
                        >
                          <span>{t.askWhatsapp}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
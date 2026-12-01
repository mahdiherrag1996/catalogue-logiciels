"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { softwares, getLocalizedSoftware } from "../data/softwares";
import { useLanguage } from "../context/LanguageContext";
import { MessageCircle, LayoutGrid, GitCompare, X } from "lucide-react";

const WHATSAPP_NUMBER = "212658204441";

const FLOAT_UI = {
  fr: {
    mobileCatalog: "Catalogue",
    mobileCompare: "Comparatif",
    mobileWhatsapp: "WhatsApp",
    desktopCta: "WhatsApp",
    closeTip: "Masquer l'info-bulle",
    tipDefault: "Une question sur nos logiciels ou un projet sur-mesure ?",
    tipCompare: "Besoin d'aide pour comparer et choisir la bonne solution ?",
    tipSoftware: (name: string) => `Une démo ou un devis pour ${name} ?`,
    msgDefault: "Bonjour, je souhaite obtenir des informations sur vos logiciels.",
    msgCompare:
      "Bonjour, j'ai consulté le comparatif et je souhaite des conseils pour choisir un logiciel.",
    msgSoftware: (name: string) =>
      `Bonjour, je souhaite une démonstration ou un devis pour : ${name}.`,
  },
  ar: {
    mobileCatalog: "الكتالوج",
    mobileCompare: "مقارنة",
    mobileWhatsapp: "واتساب",
    desktopCta: "واتساب",
    closeTip: "إخفاء التنبيه",
    tipDefault: "لديك سؤال حول البرامج أو إنجاز برنامج حسب الطلب؟",
    tipCompare: "تحتاج مساعدة لاختيار البرنامج الأنسب لنشاطك؟",
    tipSoftware: (name: string) => `تريد عرضاً تجريبياً أو تسعيراً لـ ${name}؟`,
    msgDefault: "السلام عليكم، أرغب في الحصول على معلومات حول برامجكم.",
    msgCompare:
      "السلام عليكم، اطلعت على صفحة المقارنة وأحتاج مساعدة لاختيار البرنامج المناسب.",
    msgSoftware: (name: string) =>
      `السلام عليكم، أرغب في طلب عرض تجريبي أو تسعير لبرنامج : ${name}.`,
  },
} as const;

function WhatsAppFloatingBarContent() {
  const pathname = usePathname() || "/";
  const { lang, isRtl } = useLanguage();
  const [showTip, setShowTip] = useState(true);
  const t = FLOAT_UI[lang];

  const softwareMatch = pathname.match(/^\/logiciel\/([^/]+)/);
  const softwareId = softwareMatch ? softwareMatch[1] : null;
  const rawSoftware = softwareId
    ? softwares.find((s) => s.id === softwareId)
    : null;
  const localizedSoftware = rawSoftware
    ? getLocalizedSoftware(rawSoftware, lang)
    : null;

  const phone = rawSoftware?.whatsappPhone || WHATSAPP_NUMBER;

  let tipText: string = t.tipDefault;
  let waMessage: string = t.msgDefault;

  if (localizedSoftware) {
    tipText = t.tipSoftware(localizedSoftware.name);
    waMessage = t.msgSoftware(localizedSoftware.name);
  } else if (pathname.startsWith("/comparatif")) {
    tipText = t.tipCompare;
    waMessage = t.msgCompare;
  }

  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(waMessage)}`;

  return (
    <>
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className={`hidden md:flex fixed bottom-6 z-40 flex-col gap-2.5 ${
          isRtl ? "left-6 items-start" : "right-6 items-end"
        }`}
      >
        {showTip && (
          <div className="max-w-xs rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-lg px-4 py-3 text-xs text-slate-700 flex items-start gap-2.5">
            <p className="leading-relaxed font-medium">{tipText}</p>
            <button
              type="button"
              onClick={() => setShowTip(false)}
              aria-label={t.closeTip}
              className="p-0.5 text-slate-400 hover:text-slate-700 shrink-0 transition"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="px-5 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-[0_12px_30px_-6px_rgba(5,150,105,0.5)] inline-flex items-center gap-2.5 transition hover:scale-[1.02]"
        >
          <MessageCircle className="w-5 h-5" />
          <span>{t.desktopCta}</span>
        </a>
      </div>

      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-xl border-t border-slate-200/90 px-3 py-2.5 shadow-[0_-8px_25px_rgba(15,23,42,0.08)]"
      >
        <div className="max-w-md mx-auto grid grid-cols-3 gap-2">
          <Link
            href="/"
            className="py-2 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
          >
            <LayoutGrid className="w-4 h-4 text-violet-600 shrink-0" />
            <span className="truncate">{t.mobileCatalog}</span>
          </Link>

          <Link
            href="/comparatif"
            className="py-2 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
          >
            <GitCompare className="w-4 h-4 text-blue-600 shrink-0" />
            <span className="truncate">{t.mobileCompare}</span>
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="py-2 px-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span className="truncate">{t.mobileWhatsapp}</span>
          </a>
        </div>
      </div>
    </>
  );
}

export function WhatsAppFloatingBar() {
  return (
    <Suspense fallback={null}>
      <WhatsAppFloatingBarContent />
    </Suspense>
  );
}
"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { softwares, getLocalizedSoftware } from "../../../data/softwares";
import { useLanguage } from "../../../context/LanguageContext";
import {
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  ExternalLink,
  Sparkles,
  X,
  ZoomIn,
  ChevronDown,
  Languages,
  Copy,
  Check,
  Terminal,
} from "lucide-react";

const WHATSAPP_NUMBER = "212658204441";

const DETAIL_UI = {
  fr: {
    brandSub: "STUDIO",
    backHome: "Catalogue",
    navCompare: "Comparatif",
    navFeatures: "Fonctionnalités",
    navModules: "Modules",
    navPricing: "Tarifs",
    navFaq: "FAQ",
    requestDemo: "Demander une démo",
    notFoundTitle: "Logiciel introuvable",
    notFoundDesc: "Ce logiciel n'existe pas ou a été déplacé.",
    backToCatalog: "Retour au catalogue",
    liveDemo: "Tester la démo en ligne",
    whatsappDemo: "Discuter sur WhatsApp",
    copyPitch: "Copier le pitch",
    pitchCopied: "Pitch copié !",
    galleryTitle: "Aperçus de l'interface",
    zoomHint: "Cliquer pour agrandir",
    closeLabel: "Fermer l'image",
    highlightsTitle: "Points clés inclus",
    pillarsTitle: "Pourquoi choisir cette solution ?",
    modulesTitle: "Modules & fonctionnalités détaillés",
    modulesSubtitle: "Une architecture pensée pour gagner du temps au quotidien.",
    pricingTitle: "Formules & licences",
    pricingSubtitle: "Recevez une proposition adaptée à votre activité sur WhatsApp.",
    faqTitle: "Questions fréquentes",
    defaultCtaTitle: "Prêt à démarrer avec cette solution ?",
    defaultCtaSubtitle: "Échangez directement sur WhatsApp pour une démo ou un devis.",
    defaultPrimaryCta: "Demander une démonstration",
    defaultSecondaryCta: "Contacter sur WhatsApp",
  },
  ar: {
    brandSub: "ستوديو",
    backHome: "الكتالوج",
    navCompare: "مقارنة",
    navFeatures: "المزايا",
    navModules: "الوحدات",
    navPricing: "الباقات",
    navFaq: "الأسئلة",
    requestDemo: "طلب عرض تجريبي",
    notFoundTitle: "البرنامج غير موجود",
    notFoundDesc: "هذا البرنامج غير متوفر أو تم نقله.",
    backToCatalog: "العودة إلى الكتالوج",
    liveDemo: "تجربة العرض المباشر",
    whatsappDemo: "تواصل عبر واتساب",
    copyPitch: "نسخ نص التعريف",
    pitchCopied: "تم النسخ!",
    galleryTitle: "صور من واجهة البرنامج",
    zoomHint: "اضغط للتكبير",
    closeLabel: "إغلاق الصورة",
    highlightsTitle: "أبرز المزايا المتوفرة",
    pillarsTitle: "لماذا تختار هذا الحل؟",
    modulesTitle: "الوحدات والوظائف التفصيلية",
    modulesSubtitle: "تصميم عملي لتسريع العمل اليومي وتقليل الأخطاء.",
    pricingTitle: "الصيغ والتراخيص",
    pricingSubtitle: "تواصل معنا عبر واتساب للحصول على العرض المناسب لنشاطك.",
    faqTitle: "الأسئلة الشائعة",
    defaultCtaTitle: "هل أنت مستعد للبدء بهذا البرنامج؟",
    defaultCtaSubtitle: "تواصل مباشرة عبر واتساب لطلب عرض تجريبي أو تسعير.",
    defaultPrimaryCta: "طلب عرض تجريبي",
    defaultSecondaryCta: "تواصل عبر واتساب",
  },
} as const;

function SoftwareDetailContent() {
  const params = useParams<{ id: string }>();
  const id = params?.id || "";
  const { lang, setLang, isRtl } = useLanguage();
  const t = DETAIL_UI[lang];

  const rawSoftware =
    softwares.find((s) => s.id === id) || softwares[0] || null;
  const soft = rawSoftware ? getLocalizedSoftware(rawSoftware, lang) : null;

  const [zoomedImg, setZoomedImg] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!zoomedImg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomedImg(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomedImg]);

  if (!rawSoftware || !soft || rawSoftware.id !== id) {
    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center"
      >
        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          {t.notFoundTitle}
        </h1>
        <p className="text-slate-600 mb-6">{t.notFoundDesc}</p>
        <Link
          href="/"
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold text-sm"
        >
          {t.backToCatalog}
        </Link>
      </div>
    );
  }

  const phone = soft.whatsappPhone || WHATSAPP_NUMBER;
  const images =
    soft.gallery && soft.gallery.length > 0
      ? soft.gallery
      : soft.image
      ? [soft.image]
      : [];

  const defaultWaMessage =
    lang === "ar"
      ? `السلام عليكم، أرغب في طلب عرض تجريبي أو معلومات حول برنامج : ${soft.name}`
      : `Bonjour, je souhaite obtenir une démo ou des informations sur : ${soft.name}`;

  const handleCopyPitch = async () => {
    const textToCopy = soft.pitchCopy || `${soft.name} — ${soft.tagline}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const modulesHeading = soft.modulesSectionTitle || t.modulesTitle;
  const modulesSub = soft.modulesSectionSubtitle || t.modulesSubtitle;
  const ctaTitle = soft.ctaFinal?.title || t.defaultCtaTitle;
  const ctaSubtitle = soft.ctaFinal?.subtitle || t.defaultCtaSubtitle;
  const primaryCtaText = soft.ctaFinal?.primaryLabel || t.defaultPrimaryCta;
  const secondaryCtaText =
    soft.ctaFinal?.secondaryLabel || t.defaultSecondaryCta;

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className={`min-h-screen bg-white text-slate-900 ${
        isRtl ? "text-right" : "text-left"
      }`}
    >
      {zoomedImg && (
        <div
          onClick={() => setZoomedImg(null)}
          className="fixed inset-0 z-[100] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full rounded-2xl bg-slate-900 border border-slate-700 overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
              <span className="text-sm font-medium text-slate-200">
                {soft.name}
              </span>
              <button
                type="button"
                onClick={() => setZoomedImg(null)}
                aria-label={t.closeLabel}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-slate-950 flex items-center justify-center max-h-[82vh]">
              <img
                src={zoomedImg}
                alt={soft.name}
                className="max-w-full max-h-[75vh] object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}

      <header className="sticky top-4 z-50 px-4">
        <nav className="max-w-5xl mx-auto h-14 px-4 sm:px-5 rounded-full bg-white/85 backdrop-blur-xl border border-slate-200/80 shadow-sm flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 shrink-0">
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

          <div className="hidden md:flex items-center gap-5 text-xs sm:text-sm font-medium text-slate-600">
            <a href="#fonctionnalites" className="hover:text-violet-600">
              {t.navFeatures}
            </a>
            {soft.modules && soft.modules.length > 0 && (
              <a href="#modules" className="hover:text-violet-600">
                {t.navModules}
              </a>
            )}
            {soft.pricingSection && (
              <a href="#tarifs" className="hover:text-violet-600">
                {t.navPricing}
              </a>
            )}
            {soft.faqs && soft.faqs.length > 0 && (
              <a href="#faq" className="hover:text-violet-600">
                {t.navFaq}
              </a>
            )}
            <Link href="/comparatif" className="hover:text-violet-600">
              {t.navCompare}
            </Link>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLang(lang === "fr" ? "ar" : "fr")}
              className="text-xs font-bold px-3 py-2 rounded-full bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-slate-800 transition flex items-center gap-1.5"
            >
              <Languages className="w-3.5 h-3.5 text-violet-600" />
              <span>{lang === "fr" ? "العربية" : "FR"}</span>
            </button>

            <a
              href={`https://wa.me/${phone}?text=${encodeURIComponent(defaultWaMessage)}`}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold bg-gradient-to-r from-blue-600 to-violet-600 text-white px-3.5 py-2 rounded-full hover:opacity-95 transition"
            >
              {t.requestDemo}
            </a>
          </div>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-6 pt-12 pb-24 space-y-20">
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              {soft.category}
            </span>
            {soft.badge && (
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-violet-50 text-violet-700 border border-violet-200">
                ★ {soft.badge}
              </span>
            )}
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
              {soft.price}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {soft.name}
          </h1>

          <p className="text-lg font-semibold text-violet-700">
            {soft.description}
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl">
            {soft.tagline}
          </p>

          {soft.summaryHighlight && (
            <div className="rounded-2xl bg-violet-50/70 border border-violet-200/80 p-4 text-sm text-slate-700 leading-relaxed">
              {soft.summaryHighlight}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={`https://wa.me/${phone}?text=${encodeURIComponent(defaultWaMessage)}`}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold text-sm inline-flex items-center gap-2 shadow-md shadow-violet-500/20 hover:opacity-95 transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.whatsappDemo}</span>
            </a>

            {soft.demoUrl && (
              <a
                href={soft.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-xl bg-slate-900 text-white font-semibold text-sm inline-flex items-center gap-2 hover:bg-slate-800 transition"
              >
                <ExternalLink className="w-4 h-4" />
                <span>{t.liveDemo}</span>
              </a>
            )}

            {soft.pitchCopy && (
              <button
                type="button"
                onClick={handleCopyPitch}
                className="px-4 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>{t.pitchCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-violet-600" />
                    <span>{t.copyPitch}</span>
                  </>
                )}
              </button>
            )}
          </div>
        </section>

        {images.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              {t.galleryTitle}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {images.map((imgSrc, i) => (
                <div
                  key={i}
                  onClick={() => setZoomedImg(imgSrc)}
                  className="group relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 h-52 cursor-zoom-in shadow-xs"
                >
                  <img
                    src={imgSrc}
                    alt={`${soft.name} ${i + 1}`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute bottom-2.5 end-2.5 px-2.5 py-1 rounded-lg bg-slate-900/75 text-white text-xs inline-flex items-center gap-1">
                    <ZoomIn className="w-3.5 h-3.5" /> {t.zoomHint}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        <section id="fonctionnalites" className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            {t.highlightsTitle}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {soft.features.map((feat, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80"
              >
                <CheckCircle2 className="w-5 h-5 text-violet-600 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-700 leading-relaxed">
                  {feat}
                </span>
              </div>
            ))}
          </div>
        </section>

        {soft.pillars && soft.pillars.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              {t.pillarsTitle}
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {soft.pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs"
                >
                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {soft.modules && soft.modules.length > 0 && (
          <section id="modules" className="space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {modulesHeading}
              </h2>
              <p className="text-sm text-slate-500 mt-1">{modulesSub}</p>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {soft.modules.map((mod, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">{mod.icon}</span>
                    <h3 className="text-base font-bold text-slate-900">
                      {mod.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {mod.description}
                  </p>
                  {mod.benefit && (
                    <p className="text-xs font-semibold text-violet-700 pt-1">
                      • {mod.benefit}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {soft.pricingSection && soft.pricingSection.tiers.length > 0 && (
          <section id="tarifs" className="space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {soft.pricingSection.title}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                {soft.pricingSection.subtitle}
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {soft.pricingSection.tiers.map((tier, idx) => {
                const tierMsg =
                  lang === "ar"
                    ? `السلام عليكم، أرغب في طلب معلومات حول (${tier.name}) لبرنامج ${soft.name}`
                    : `Bonjour, je souhaite des informations sur la formule "${tier.name}" pour ${soft.name}`;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl p-6 border flex flex-col justify-between ${
                      tier.highlighted
                        ? "bg-violet-50/50 border-violet-400 shadow-md"
                        : "bg-white border-slate-200"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h3 className="text-lg font-bold text-slate-900">
                          {tier.name}
                        </h3>
                        {tier.badge && (
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-violet-600 text-white">
                            {tier.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mb-4">
                        {tier.subtitle}
                      </p>
                      <ul className="space-y-2 mb-6">
                        {tier.features.map((f, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                          >
                            <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={`https://wa.me/${phone}?text=${encodeURIComponent(tierMsg)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold text-xs sm:text-sm text-center hover:opacity-95 transition"
                    >
                      {tier.ctaLabel}
                    </a>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {soft.faqs && soft.faqs.length > 0 && (
          <section id="faq" className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              {t.faqTitle}
            </h2>
            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {soft.faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-start font-bold text-sm sm:text-base text-slate-900"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                          isOpen ? "rotate-180 text-violet-600" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed pe-8">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <section className="rounded-3xl bg-gradient-to-r from-blue-600 to-violet-600 text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" /> {soft.name}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">{ctaTitle}</h2>
            <p className="text-sm text-white/90 leading-relaxed">{ctaSubtitle}</p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={`https://wa.me/${phone}?text=${encodeURIComponent(defaultWaMessage)}`}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-xl bg-white text-slate-900 font-bold text-sm hover:bg-slate-100 transition"
            >
              {primaryCtaText}
            </a>
            <a
              href={`https://wa.me/${phone}`}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-xl bg-white/15 border border-white/30 text-white font-semibold text-sm hover:bg-white/20 transition"
            >
              {secondaryCtaText}
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default function SoftwareDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center text-sm font-semibold text-slate-500">
          Chargement / جاري التحميل...
        </div>
      }
    >
      <SoftwareDetailContent />
    </Suspense>
  );
}
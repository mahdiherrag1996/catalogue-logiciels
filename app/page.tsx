"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  softwares,
  getLocalizedSoftware,
  Software,
} from "../data/softwares";
import { useLanguage, Lang } from "../context/LanguageContext";
import {
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Play,
  Layers,
  Cpu,
  ShieldCheck,
  Terminal,
  Zap,
  Globe,
  X,
  ZoomIn,
  Eye,
  ArrowRight,
  PhoneCall,
  MapPin,
  Clock,
  Send,
  Building2,
  Wand2,
  WifiOff,
  MonitorCheck,
  Wrench,
  BadgeCheck,
  ChevronDown,
  HelpCircle,
  Languages,
} from "lucide-react";

const WHATSAPP_NUMBER = "212658204441";

const QUICK_CUSTOM_FEATURES_BY_LANG: Record<
  Lang,
  { value: string; label: string }[]
> = {
  fr: [
    { value: "Mode hors-ligne", label: "Mode hors-ligne" },
    { value: "Facturation / Devis / BL", label: "Facturation / Devis / BL" },
    {
      value: "Alertes & relances WhatsApp",
      label: "Alertes & relances WhatsApp",
    },
    {
      value: "Gestion stock / multi-utilisateurs",
      label: "Gestion stock / multi-utilisateurs",
    },
    {
      value: "Tableau de bord & rapports",
      label: "Tableau de bord & rapports",
    },
  ],
  ar: [
    { value: "Mode hors-ligne", label: "العمل بدون إنترنت" },
    { value: "Facturation / Devis / BL", label: "الفوترة والطلبات والتوصيل" },
    {
      value: "Alertes & relances WhatsApp",
      label: "تنبيهات وتذكيرات واتساب",
    },
    {
      value: "Gestion stock / multi-utilisateurs",
      label: "إدارة المخزون وتعدد المستخدمين",
    },
    {
      value: "Tableau de bord & rapports",
      label: "لوحة القيادة والتقارير",
    },
  ],
};

const GENERAL_FAQS_BY_LANG: Record<
  Lang,
  { question: string; answer: string }[]
> = {
  fr: [
    {
      question:
        "Quels sont les délais pour installer et démarrer un logiciel du catalogue ?",
      answer:
        "L'installation et la configuration initiale (logo, coordonnées, mentions légales, imprimante tickets 80 mm ou A4) prennent généralement moins d'une heure. Votre magasin ou agence est opérationnel le jour même.",
    },
    {
      question: "Est-ce que mes ordinateurs actuels sont compatibles ?",
      answer:
        "Oui. Nos applications desktop sont légères et conçues pour tourner de manière fluide sur la majorité des PC Windows déjà en place dans votre bureau ou au comptoir, sans nécessiter d'investir dans du matériel coûteux.",
    },
    {
      question: "Comment se passe la formation de mon équipe ?",
      answer:
        "Nous assurons une prise en main guidée (à distance ou sur site selon votre ville) adaptée à chaque profil : gérant, caissier ou agent. Les interfaces sont claires pour qu'un employé soit autonome dès la première journée.",
    },
    {
      question: "Comment sont sauvegardées mes données en cas de panne de PC ?",
      answer:
        "Vos données sont stockées localement pour fonctionner même sans internet, et intègrent un système de sauvegarde simple (export local / clé USB / disque externe) ainsi qu'une synchronisation cloud optionnelle selon le logiciel choisi.",
    },
    {
      question: "Y a-t-il un abonnement mensuel obligatoire ?",
      answer:
        "Les modalités de licence dépendent de la solution et des options choisies (poste local, synchronisation cloud ou multi-agences). Contactez-nous sur WhatsApp pour recevoir l'offre adaptée à votre structure.",
    },
    {
      question: "Combien de temps faut-il pour créer un logiciel sur-mesure ?",
      answer:
        "Tout dépend du nombre de modules et des écrans souhaités. Après échange sur WhatsApp et validation de votre maquette/cahier des besoins, nous vous présentons un premier prototype fonctionnel en quelques jours seulement.",
    },
  ],
  ar: [
    {
      question: "ما هي مدة تثبيت وتشغيل برنامج جاهز من الكتالوج؟",
      answer:
        "يستغرق التثبيت والإعداد الأولي (الشعار، المعطيات، طابعة الوصول الحرارية أو A4) أقل من ساعة في الغالب، ليصبح محلك أو وكالتك جاهزة للعمل في نفس اليوم.",
    },
    {
      question: "هل حواسيبي الحالية متوافقة مع البرامج؟",
      answer:
        "نعم، تطبيقات سطح المكتب خفيفة ومصممة لتعمل بسلاسة على أغلب حواسيب Windows الموجودة في المكتب أو نقطة البيع دون الحاجة لاقتناء معدات باهظة.",
    },
    {
      question: "كيف يتم تكوين وتدريب فريق العمل؟",
      answer:
        "نقدم شرحاً ومواكبة عملية (عن بُعد أو في عين المكان حسب المدينة) تناسب كل دور: المسير، الصندوق أو الموظف، بواجهة واضحة تتيح الاستقلالية منذ اليوم الأول.",
    },
    {
      question: "كيف يتم حفظ البيانات في حال تعطل الحاسوب؟",
      answer:
        "تُحفظ البيانات محلياً لضمان العمل حتى بدون إنترنت، مع إمكانية النسخ الاحتياطي بسهولة (ملف محلي / قرص خارجي) أو المزامنة السحابية حسب الحل المختار.",
    },
    {
      question: "هل يوجد اشتراك شهري إجباري؟",
      answer:
        "تختلف شروط الترخيص حسب البرنامج والخيارات المختارة (جهاز محلي، مزامنة سحابية أو تعدد الفروع). تواصل معنا عبر واتساب للحصول على العرض المناسب لنشاطك.",
    },
    {
      question: "كم يستغرق إنجاز برنامج مخصص حسب الطلب؟",
      answer:
        "يعتمد ذلك على عدد الوحدات والواجهات المطلوبة؛ بعد النقاش عبر واتساب وتحديد المتطلبات، نقدم نموذجاً عملياً أولياً خلال أيام معدودة.",
    },
  ],
};

const UI_TEXT = {
  fr: {
    brandSub: "STUDIO",
    navSoftwares: "Logiciels",
    navCompare: "Comparatif",
    navTrust: "Garanties & FAQ",
    navAbout: "À propos & Contact",
    directContact: "Contact Direct",
    topBadge: "Suite logicielle professionnelle • Nouvelle génération",
    heroTitleStart: "Des logiciels taillés pour la",
    heroTitleHighlight: "performance pure.",
    heroSubtitle:
      "Automatisez votre gestion quotidienne avec des applications rapides, intuitives et conçues sur mesure pour les professionnels exigeants.",
    exploreBtn: "Explorer les logiciels",
    compareBtn: "Comparer les solutions",
    customBtn: "Logiciel sur-mesure",
    allCategory: "Tous",
    catalogTitle: "Catalogue des solutions",
    catalogSubtitle:
      "Sélectionnez un logiciel pour voir ses capacités ou lancer un essai.",
    zoomLabel: "Agrandir",
    previewInterface: "Interface",
    clickForDetails: "Cliquer pour voir la fiche complète →",
    viewDetails: "Voir détail",
    getSoftware: "Obtenir le logiciel",
    sheetAndDemo: "Fiche & Démo",
    adv1Title: "Exécution Ultra-Rapide",
    adv1Desc:
      "Architecture optimisée sans latence. Vos données restent accessibles instantanément, même sans connexion Internet.",
    adv2Title: "Déploiement Immédiat",
    adv2Desc:
      "Installation en un clic sur Windows, Mac ou Mobile avec configuration assistée et prise en main rapide.",
    adv3Title: "Support & Mises à jour",
    adv3Desc:
      "Assistance directe sur WhatsApp et évolutions régulières incluses pour accompagner votre croissance.",
    trustBadge: "Engagements & Fiabilité Terrain",
    trustTitle: "Pourquoi nous faire confiance ?",
    trustSubtitle:
      "Chaque logiciel est pensé pour le rythme réel des commerces, cabinets et agences au Maroc — avec une priorité claire sur la fiabilité, la simplicité et l'accompagnement.",
    trust1Title: "Fonctionnement 100 % hors-ligne / local",
    trust1Desc:
      "Votre caisse, vos dossiers et vos impressions continuent de fonctionner normalement même en cas de coupure internet.",
    trust2Title: "Compatible avec vos PC existants",
    trust2Desc:
      "Pas besoin de changer tout votre parc informatique : nos logiciels sont légers et compatibles avec vos postes et imprimantes actuels.",
    trust3Title: "Installation assistée & formation",
    trust3Desc:
      "Nous configurons vos modèles de tickets/factures avec votre logo et formons votre équipe pour un démarrage serein dès le 1er jour.",
    faqBadge: "Questions fréquentes (FAQ)",
    faqTitle: "Achat, installation, licence & sur-mesure",
    faqAskWhatsapp: "Une autre question ? Écrivez-nous sur WhatsApp",
    aboutBadge: "À propos & Contact",
    aboutTitle: "Des outils métiers conçus pour les professionnels au Maroc",
    aboutDesc:
      "Nous concevons et accompagnons des logiciels adaptés aux réalités du terrain — opticiens, agences de location de voitures, agences de visa et parapharmacies — avec une priorité claire : rapidité d'exécution, continuité même sans internet, et simplicité de prise en main pour vos équipes.",
    missingTitle: "Vous cherchez un logiciel qui n'est pas sur le site ?",
    missingDesc:
      "Il est tout à fait possible de créer un logiciel sur-mesure pour votre activité, selon les fonctionnalités de votre choix et le design que vous préférez. Utilisez l'onglet Logiciel sur-mesure ci-contre pour nous envoyer votre besoin.",
    waPhoneLabel: "WhatsApp & Téléphone",
    zoneLabel: "Zone & Support",
    zoneValue: "Maroc • Installation & assistance à distance ou sur site",
    demoSupportLabel: "Démonstration & Accompagnement",
    demoSupportValue:
      "Démonstration personnalisée de 15 minutes, configuration de vos documents/imprimantes et accompagnement de votre équipe.",
    tabCatalogue: "Démo / Devis catalogue",
    tabCustom: "Logiciel sur-mesure",
    catFormTitle: "Demander une démo ou un devis",
    catFormSubtitle:
      "Préparez votre message et ouvrez directement la discussion sur WhatsApp.",
    softwareLabel: "Logiciel souhaité",
    nameLabel: "Votre nom",
    namePlaceholder: "Ex. Yassine",
    cityLabel: "Ville / Établissement",
    cityPlaceholder: "Ex. Casablanca, Berkane...",
    noteLabel: "Votre besoin (optionnel)",
    notePlaceholder: "Démo en ligne, taille de flotte/stock, questions...",
    sendCatalogueWa: "Envoyer sur WhatsApp (+212 6 58 20 44 41)",
    customFormTitle: "Configurateur express — Logiciel sur-mesure",
    customFormSubtitle:
      "Cochez vos besoins principaux et précisez votre style : nous créons le logiciel selon votre choix et le design que vous souhaitez.",
    activityLabel: "Métier ou logiciel souhaité",
    activityPlaceholder: "Ex. Gestion clinique, salle de sport, transport, BTP...",
    quickFeaturesLabel: "Fonctions rapides à inclure",
    platformLabel: "Type d'application",
    platformWindows: "Application Windows / Bureau (hors-ligne)",
    platformWeb: "Application Web / Cloud",
    platformMobile: "Application Mobile + Bureau / Web",
    designLabel: "Style & design souhaité",
    designClear: "Moderne & clair (style catalogue)",
    designDark: "Sombre & élégant (dark mode)",
    designPos: "Sobre & rapide au comptoir (POS)",
    designBrand: "Couleurs & identité de ma marque",
    customDetailsLabel: "Détails supplémentaires (champ libre)",
    customDetailsPlaceholder:
      "Précisez vos écrans, règles métier, couleurs, imprimantes ou exemples...",
    sendCustomWa: "Envoyer ma demande sur-mesure sur WhatsApp",
    footerCertified: "Tous nos logiciels sont testés et certifiés.",
    footerRights: "© 2026 — Développement & Solutions Logicielles.",
    closeImage: "Fermer l'image",
    zoomTitle: "Cliquer pour agrandir",
  },
  ar: {
    brandSub: "ستوديو",
    navSoftwares: "البرامج",
    navCompare: "مقارنة",
    navTrust: "الضمانات والأسئلة",
    navAbout: "من نحن وتواصل",
    directContact: "تواصل مباشر",
    topBadge: "منظومة برامج مهنية • الجيل الجديد",
    heroTitleStart: "برامج مصممة لـ",
    heroTitleHighlight: "أداء فائق.",
    heroSubtitle:
      "نظم وأتمت تسيير نشاطك اليومي بتطبيقات سريعة وسهلة ومصممة خصيصاً لتلبية احتياجات المهنيين.",
    exploreBtn: "استكشاف البرامج",
    compareBtn: "مقارنة الحلول",
    customBtn: "برنامج حسب الطلب",
    allCategory: "الكل",
    catalogTitle: "كتالوج الحلول البرمجية",
    catalogSubtitle: "اختر برنامجاً للاطلاع على مزاياه أو طلب تجربة.",
    zoomLabel: "تكبير",
    previewInterface: "واجهة",
    clickForDetails: "اضغط لعرض التفاصيل الكاملة ←",
    viewDetails: "عرض التفاصيل",
    getSoftware: "طلب البرنامج",
    sheetAndDemo: "البطاقة والتجربة",
    adv1Title: "سرعة تنفيذ فائقة",
    adv1Desc:
      "بنية محسّنة بدون بطء؛ تظل بياناتك متاحة فوراً حتى في غياب اتصال الإنترنت.",
    adv2Title: "تشغيل وتثبيت سريع",
    adv2Desc:
      "تثبيت سهل على Windows أو Mac أو الهاتف مع إعداد مرفق وسهولة في الاستخدام.",
    adv3Title: "دعم وتحديثات مستمرة",
    adv3Desc:
      "متابعة ومساعدة مباشرة عبر واتساب وتحديثات تطور مع نمو نشاطك.",
    trustBadge: "التزامات وموثوقية ميدانية",
    trustTitle: "لماذا تختار خدماتنا؟",
    trustSubtitle:
      "كل برنامج صُمم ليتماشى مع واقع العمل اليومي في المحلات والمكاتب والوكالات في المغرب بوضوح وموثوقية.",
    trust1Title: "عمل محلي بدون إنترنت 100%",
    trust1Desc:
      "يستمر الصندوق والملفات والطباعة في العمل بسلاسة حتى عند انقطاع الإنترنت.",
    trust2Title: "متوافق مع حواسيبك الحالية",
    trust2Desc:
      "لا حاجة لتغيير أجهزتك؛ برامجنا خفيفة ومتوافقة مع أجهزة Windows والطابعات المتوفرة لديك.",
    trust3Title: "تثبيت مرفق وتكوين للفريق",
    trust3Desc:
      "نقوم بإعداد نماذج الوصول والفواتير بشعارك وتكوين فريقك ليبدأ العمل بثقة من اليوم الأول.",
    faqBadge: "الأسئلة الشائعة",
    faqTitle: "الاقتناء، التثبيت، الترخيص والبرمجة المخصصة",
    faqAskWhatsapp: "لديك سؤال آخر؟ راسلنا عبر واتساب",
    aboutBadge: "من نحن وتواصل",
    aboutTitle: "أدوات مهنية مصممة للمهنيين في المغرب",
    aboutDesc:
      "نصمم ونواكب برامج تناسب واقع العمل الميداني — للبصريين، وكالات كراء السيارات، وكالات الفيزا وشبه الصيدليات — مع التركيز على السرعة والاستمرارية بدون إنترنت وسهولة الاستخدام.",
    missingTitle: "هل تبحث عن برنامج غير موجود في الموقع؟",
    missingDesc:
      "يمكننا برمجة برنامج مخصص بالكامل لنشاطك حسب الميزات التي تختارها والتصميم الذي تفضله. استخدم تبويب برنامج حسب الطلب لإرسال تفاصيل مشروعك.",
    waPhoneLabel: "واتساب والهاتف",
    zoneLabel: "التغطية والدعم",
    zoneValue: "المغرب • تثبيت ومساعدة عن بُعد أو في عين المكان",
    demoSupportLabel: "عرض تجريبي ومواكبة",
    demoSupportValue:
      "عرض توضيحي مخصص لمدة 15 دقيقة، إعداد الوثائق والطابعات ومرافقة فريق العمل.",
    tabCatalogue: "عرض / تسعير الكتالوج",
    tabCustom: "برنامج حسب الطلب",
    catFormTitle: "طلب عرض تجريبي أو تسعير",
    catFormSubtitle: "جهّز رسالتك وافتح المحادثة مباشرة على واتساب.",
    softwareLabel: "البرنامج المطلوب",
    nameLabel: "الاسم الكامل",
    namePlaceholder: "مثال: ياسين",
    cityLabel: "المدينة / المؤسسة",
    cityPlaceholder: "مثال: الدار البيضاء، بركان...",
    noteLabel: "احتياجك (اختياري)",
    notePlaceholder: "عرض مباشر، حجم الأسطول أو المخزون، استفسارات...",
    sendCatalogueWa: "إرسال عبر واتساب (+212 6 58 20 44 41)",
    customFormTitle: "مُعدّ سريع — برنامج حسب الطلب",
    customFormSubtitle:
      "حدّد الوظائف الأساسية واختر نمط التصميم: ننجز البرنامج حسب اختيارك والتصميم الذي تريده.",
    activityLabel: "المجال أو البرنامج المطلوب",
    activityPlaceholder: "مثال: تسيير عيادة، قاعة رياضية، نقل، بناء...",
    quickFeaturesLabel: "ميزات سريعة للإضافة",
    platformLabel: "نوع التطبيق",
    platformWindows: "تطبيق سطح المكتب Windows (بدون إنترنت)",
    platformWeb: "تطبيق ويب / سحابي",
    platformMobile: "تطبيق هاتف + سطح المكتب / ويب",
    designLabel: "الأسلوب والتصميم المطلوب",
    designClear: "عصري وفاتح (نمط الكتالوج)",
    designDark: "داكن وأنيق (الوضع الليلي)",
    designPos: "عملي وسريع في نقطة البيع (POS)",
    designBrand: "ألوان وهوية علامتي التجارية",
    customDetailsLabel: "تفاصيل إضافية (حقل حر)",
    customDetailsPlaceholder:
      "اذكر الواجهات، قواعد العمل، الألوان، الطابعات أو أمثلة تعجبك...",
    sendCustomWa: "إرسال طلب البرنامج المخصص عبر واتساب",
    footerCertified: "جميع برامجنا مختبرة ومعتمدة.",
    footerRights: "© 2026 — تطوير وحلول برمجية.",
    closeImage: "إغلاق الصورة",
    zoomTitle: "اضغط للتكبير",
  },
} as const;

function ImageLightbox({
  src,
  alt,
  closeLabel,
  onClose,
}: {
  src: string | null;
  alt: string;
  closeLabel: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!src) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [src, onClose]);

  if (!src) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl w-full rounded-2xl bg-slate-900 border border-slate-700/80 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-4 py-3 bg-slate-900/95 border-b border-slate-800">
          <span className="text-xs md:text-sm font-medium text-slate-200 truncate">
            {alt}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-slate-950 flex items-center justify-center p-3 md:p-6 max-h-[82vh]">
          <img
            src={src}
            alt={alt}
            className="max-w-full max-h-[75vh] object-contain rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}

function SoftwarePreviewCard({
  soft,
  lang,
  onZoom,
}: {
  soft: Software;
  lang: Lang;
  onZoom: (src: string, alt: string) => void;
}) {
  const [imgError, setImgError] = useState(false);
  const t = UI_TEXT[lang];

  return (
    <div className="w-full h-56 md:h-64 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-inner overflow-hidden flex flex-col group-hover:scale-[1.01] transition-transform duration-300">
      <div className="h-9 bg-white border-b border-slate-200/80 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
        </div>
        <Link
          href={`/logiciel/${soft.id}`}
          className="text-[11px] font-mono text-slate-500 hover:text-violet-600 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200/70 transition"
        >
          {soft.id}.app
        </Link>
        <div className="w-8" />
      </div>

      <div className="flex-1 relative overflow-hidden bg-slate-100">
        {soft.image && !imgError ? (
          <div
            onClick={() =>
              onZoom(soft.image!, `${t.previewInterface} ${soft.name}`)
            }
            title={t.zoomTitle}
            className="w-full h-full relative cursor-zoom-in"
          >
            <img
              src={soft.image}
              alt={`${t.previewInterface} ${soft.name}`}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
            />
            <span className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-lg bg-slate-900/75 text-white text-[11px] font-medium flex items-center gap-1 backdrop-blur-sm">
              <ZoomIn className="w-3.5 h-3.5" /> {t.zoomLabel}
            </span>
          </div>
        ) : (
          <Link
            href={`/logiciel/${soft.id}`}
            className="h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-50/60 via-white to-violet-50/70"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600/10 to-violet-600/10 border border-violet-200 flex items-center justify-center mb-3 text-violet-600 shadow-sm">
              <Layers className="w-6 h-6" />
            </div>
            <p className="text-xs font-semibold text-slate-700">
              {t.previewInterface} {soft.name}
            </p>
            <p className="text-[11px] text-violet-600 font-medium mt-1">
              {t.clickForDetails}
            </p>
          </Link>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const { lang, setLang, isRtl } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("Tous");
  const [zoomedImage, setZoomedImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeRequestTab, setActiveRequestTab] = useState<
    "catalogue" | "custom"
  >("catalogue");
  const [selectedSoftwareId, setSelectedSoftwareId] = useState<string>(
    softwares[0]?.id || "optic-pro"
  );
  const [contactName, setContactName] = useState<string>("");
  const [contactCity, setContactCity] = useState<string>("");
  const [contactNote, setContactNote] = useState<string>("");

  const [customActivity, setCustomActivity] = useState<string>("");
  const [customDesignStyle, setCustomDesignStyle] = useState<string>(
    "Moderne & clair (style catalogue)"
  );
  const [customPlatform, setCustomPlatform] = useState<string>(
    "Application Windows / Bureau (hors-ligne)"
  );
  const [selectedQuickFeatures, setSelectedQuickFeatures] = useState<string[]>(
    []
  );
  const [customFeatures, setCustomFeatures] = useState<string>("");

  const t = UI_TEXT[lang];
  const faqs = GENERAL_FAQS_BY_LANG[lang];
  const quickFeatures = QUICK_CUSTOM_FEATURES_BY_LANG[lang];

  const localizedSoftwares = softwares.map((s) => getLocalizedSoftware(s, lang));

  const categoryMap = new Map<string, string>();
  softwares.forEach((raw) => {
    const loc = getLocalizedSoftware(raw, lang);
    if (!categoryMap.has(raw.category)) {
      categoryMap.set(raw.category, loc.category);
    }
  });
  const categories = ["Tous", ...Array.from(categoryMap.keys())];

  const filteredSoftwares =
    selectedCategory === "Tous"
      ? localizedSoftwares
      : localizedSoftwares.filter((_, idx) => softwares[idx].category === selectedCategory);

  const chosenSoftware =
    localizedSoftwares.find((s) => s.id === selectedSoftwareId) ||
    localizedSoftwares[0];

  const toggleQuickFeature = (featureValue: string) => {
    setSelectedQuickFeatures((prev) =>
      prev.includes(featureValue)
        ? prev.filter((item) => item !== featureValue)
        : [...prev, featureValue]
    );
  };

  const builtWhatsappUrl = () => {
    if (activeRequestTab === "custom") {
      const lines =
        lang === "ar"
          ? [
              "السلام عليكم، أبحث عن برنامج غير متوفر في الموقع وأرغب في إنجاز برنامج حسب الطلب.",
            ]
          : [
              "Bonjour, je cherche un logiciel qui n'est pas sur le site et je souhaite une création SUR-MESURE.",
            ];
      if (contactName.trim()) {
        lines.push(
          `${lang === "ar" ? "الاسم" : "Nom"} : ${contactName.trim()}`
        );
      }
      if (contactCity.trim()) {
        lines.push(
          `${lang === "ar" ? "المدينة / المؤسسة" : "Ville / Entreprise"} : ${contactCity.trim()}`
        );
      }
      if (customActivity.trim()) {
        lines.push(
          `${lang === "ar" ? "المجال / البرنامج المطلوب" : "Métier / Logiciel souhaité"} : ${customActivity.trim()}`
        );
      }
      lines.push(
        `${lang === "ar" ? "نوع التطبيق" : "Format / Plateforme"} : ${customPlatform}`
      );
      lines.push(
        `${lang === "ar" ? "الأسلوب والتصميم" : "Style / Design souhaité"} : ${customDesignStyle}`
      );
      if (selectedQuickFeatures.length > 0) {
        lines.push(
          `${lang === "ar" ? "ميزات محددة" : "Modules cochés"} : ${selectedQuickFeatures.join(", ")}`
        );
      }
      if (customFeatures.trim()) {
        lines.push(
          `${lang === "ar" ? "تفاصيل إضافية" : "Détails & besoins supplémentaires"} : ${customFeatures.trim()}`
        );
      }
      return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    }

    const lines =
      lang === "ar"
        ? [
            `السلام عليكم، أرغب في طلب عرض تجريبي أو تسعير لبرنامج : ${chosenSoftware.name}.`,
          ]
        : [
            `Bonjour, je souhaite demander une démonstration / un devis pour : ${chosenSoftware.name}.`,
          ];
    if (contactName.trim()) {
      lines.push(`${lang === "ar" ? "الاسم" : "Nom"} : ${contactName.trim()}`);
    }
    if (contactCity.trim()) {
      lines.push(
        `${lang === "ar" ? "المدينة / الوكالة" : "Ville / Agence"} : ${contactCity.trim()}`
      );
    }
    if (contactNote.trim()) {
      lines.push(
        `${lang === "ar" ? "الاحتياج" : "Besoin"} : ${contactNote.trim()}`
      );
    }
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className={`min-h-screen relative bg-white selection:bg-violet-500/20 selection:text-violet-900 ${
        isRtl ? "text-right" : "text-left"
      }`}
    >
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none z-0" />
      <div className="fixed top-[-15%] left-1/2 -translate-x-1/2 w-[950px] h-[520px] bg-gradient-to-tr from-blue-500/15 via-violet-500/20 to-fuchsia-400/15 blur-[130px] rounded-full pointer-events-none z-0" />
      <div className="fixed top-[20%] right-[-10%] w-[500px] h-[400px] bg-blue-400/10 blur-[120px] rounded-full pointer-events-none z-0" />

      <ImageLightbox
        src={zoomedImage?.src || null}
        alt={zoomedImage?.alt || ""}
        closeLabel={t.closeImage}
        onClose={() => setZoomedImage(null)}
      />

      <header className="sticky top-5 z-50 px-4">
        <nav className="max-w-4xl mx-auto h-14 px-4 sm:px-5 rounded-full bg-white/80 backdrop-blur-xl border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-violet-600 flex items-center justify-center shadow-md shadow-violet-500/25">
              <Terminal className="w-4 h-4 text-white stroke-[2.5]" />
            </div>
            <span className="font-bold tracking-tight text-slate-900 text-sm sm:text-base">
              DEV
              <span className="text-violet-600 font-semibold">
                {t.brandSub}
              </span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#catalogue" className="hover:text-violet-600 transition">
              {t.navSoftwares}
            </a>
            <Link href="/comparatif" className="hover:text-violet-600 transition">
              {t.navCompare}
            </Link>
            <a href="#confiance" className="hover:text-violet-600 transition">
              {t.navTrust}
            </a>
            <a
              href="#a-propos-contact"
              className="hover:text-violet-600 transition"
            >
              {t.navAbout}
            </a>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLang(lang === "fr" ? "ar" : "fr")}
              aria-label="Changer la langue FR / العربية"
              className="text-xs font-bold px-3 py-2 rounded-full bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-slate-800 transition flex items-center gap-1.5"
            >
              <Languages className="w-3.5 h-3.5 text-violet-600" />
              <span>{lang === "fr" ? "العربية" : "FR"}</span>
            </button>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold bg-gradient-to-r from-blue-600 to-violet-600 text-white px-3.5 sm:px-4 py-2 rounded-full hover:opacity-95 transition flex items-center gap-1.5 shadow-md shadow-blue-600/20"
            >
              <span>{t.directContact}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </nav>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-28">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-50 border border-violet-200/80 text-violet-700 text-xs font-semibold mb-8 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-600"></span>
            </span>
            {t.topBadge}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.12] mb-6">
            {t.heroTitleStart}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-violet-600 to-fuchsia-600">
              {t.heroTitleHighlight}
            </span>
          </h1>

          <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            {t.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#catalogue"
              className="px-7 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-semibold text-sm transition shadow-[0_12px_30px_-8px_rgba(124,58,237,0.45)] flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> {t.exploreBtn}
            </a>
            <Link
              href="/comparatif"
              className="px-7 py-4 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-semibold text-sm shadow-sm transition flex items-center gap-2"
            >
              {t.compareBtn}
            </Link>
            <a
              href="#a-propos-contact"
              onClick={() => setActiveRequestTab("custom")}
              className="px-7 py-4 rounded-2xl bg-white hover:bg-slate-50 border border-violet-200 text-violet-700 font-semibold text-sm shadow-sm transition flex items-center gap-2"
            >
              <Wand2 className="w-4 h-4" /> {t.customBtn}
            </a>
          </div>
        </div>

        <div
          id="catalogue"
          className="flex flex-wrap items-center justify-between gap-4 mb-10"
        >
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              {t.catalogTitle}
            </h2>
            <p className="text-sm text-slate-500">{t.catalogSubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-100/90 border border-slate-200/80">
            {categories.map((cat) => {
              const displayCat =
                cat === "Tous" ? t.allCategory : categoryMap.get(cat) || cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {displayCat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 mb-24">
          {filteredSoftwares.map((soft, index) => {
            const isFeatured = index === 0;
            const phone = soft.whatsappPhone || WHATSAPP_NUMBER;
            const waMsg =
              lang === "ar"
                ? `السلام عليكم، أرغب في الحصول على عرض تجريبي لبرنامج ${soft.name}`
                : `Bonjour, je souhaite obtenir une démo pour ${soft.name}`;

            return (
              <div
                key={soft.id}
                className={`${
                  isFeatured ? "md:col-span-12" : "md:col-span-6"
                } group relative rounded-3xl bg-white/90 border border-slate-200/90 hover:border-violet-400/70 shadow-[0_10px_40px_-15px_rgba(15,23,42,0.08)] hover:shadow-[0_20px_50px_-15px_rgba(124,58,237,0.18)] backdrop-blur-xl p-6 md:p-8 transition-all duration-300 overflow-hidden flex flex-col justify-between`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.03] via-transparent to-violet-500/[0.05] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div
                  className={`grid ${
                    isFeatured
                      ? "lg:grid-cols-12 gap-8 items-center"
                      : "grid-cols-1 gap-6"
                  }`}
                >
                  <div
                    className={`${
                      isFeatured
                        ? "lg:col-span-7 order-1 lg:order-2 flex flex-col gap-4"
                        : "flex flex-col gap-4"
                    }`}
                  >
                    <SoftwarePreviewCard
                      soft={soft}
                      lang={lang}
                      onZoom={(src, alt) => setZoomedImage({ src, alt })}
                    />

                    <Link
                      href={`/logiciel/${soft.id}`}
                      className="w-full py-4 px-6 rounded-2xl bg-slate-900 hover:bg-gradient-to-r hover:from-blue-600 hover:to-violet-600 text-white font-bold text-sm md:text-base transition-all duration-200 shadow-md flex items-center justify-center gap-2.5"
                    >
                      <Eye className="w-5 h-5" />
                      <span>{t.viewDetails}</span>
                      <ArrowRight
                        className={`w-4 h-4 ${isRtl ? "rotate-180" : ""}`}
                      />
                    </Link>
                  </div>

                  <div
                    className={`${
                      isFeatured ? "lg:col-span-5 order-2 lg:order-1" : ""
                    } flex flex-col justify-between`}
                  >
                    <div>
                      <div className="flex items-center gap-2.5 mb-3">
                        <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200/70">
                          {soft.category}
                        </span>
                        {soft.badge && (
                          <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-violet-50 text-violet-700 border border-violet-200/70">
                            ★ {soft.badge}
                          </span>
                        )}
                      </div>

                      <Link href={`/logiciel/${soft.id}`}>
                        <h3 className="text-2xl md:text-3xl font-bold text-slate-900 hover:text-violet-600 transition tracking-tight mb-3">
                          {soft.name}
                        </h3>
                      </Link>
                      <p className="text-slate-600 text-sm leading-relaxed mb-6">
                        {soft.tagline}
                      </p>

                      <ul className="space-y-2.5 mb-8">
                        {soft.features.map((feat, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-sm text-slate-700"
                          >
                            <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-3 pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-3">
                        <a
                          href={`https://wa.me/${phone}?text=${encodeURIComponent(waMsg)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-semibold text-xs md:text-sm text-center transition shadow-md shadow-violet-500/20 flex items-center justify-center gap-2"
                        >
                          <span>{t.getSoftware}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                        <Link
                          href={`/logiciel/${soft.id}`}
                          className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-slate-800 text-xs md:text-sm font-semibold flex items-center gap-2 transition"
                        >
                          <Play className="w-4 h-4 text-violet-600" />{" "}
                          {t.sheetAndDemo}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <section id="avantages" className="grid md:grid-cols-3 gap-6 mb-24">
          <div className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/80">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
              <Cpu className="w-5 h-5" />
            </div>
            <h4 className="text-slate-900 font-bold mb-2">{t.adv1Title}</h4>
            <p className="text-sm text-slate-600 leading-relaxed">{t.adv1Desc}</p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/80">
            <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <h4 className="text-slate-900 font-bold mb-2">{t.adv2Title}</h4>
            <p className="text-sm text-slate-600 leading-relaxed">{t.adv2Desc}</p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/80">
            <div className="w-10 h-10 rounded-xl bg-fuchsia-100 text-fuchsia-600 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="text-slate-900 font-bold mb-2">{t.adv3Title}</h4>
            <p className="text-sm text-slate-600 leading-relaxed">{t.adv3Desc}</p>
          </div>
        </section>

        <section id="confiance" className="mb-24 space-y-12">
          <div className="rounded-3xl border border-slate-200/90 bg-gradient-to-br from-slate-50/90 via-white to-violet-50/40 p-6 md:p-10 shadow-sm">
            <div className="max-w-3xl mb-8">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-bold mb-3">
                <BadgeCheck className="w-3.5 h-3.5" /> {t.trustBadge}
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
                {t.trustTitle}
              </h2>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                {t.trustSubtitle}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3.5">
                  <WifiOff className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1.5">
                  {t.trust1Title}
                </h3>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                  {t.trust1Desc}
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center mb-3.5">
                  <MonitorCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1.5">
                  {t.trust2Title}
                </h3>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                  {t.trust2Desc}
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3.5">
                  <Wrench className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1.5">
                  {t.trust3Title}
                </h3>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                  {t.trust3Desc}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200/90 bg-white/95 p-6 md:p-10 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-50 border border-violet-200/80 text-violet-700 text-xs font-bold mb-3">
                  <HelpCircle className="w-3.5 h-3.5" /> {t.faqBadge}
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">
                  {t.faqTitle}
                </h2>
              </div>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  lang === "ar"
                    ? "السلام عليكم، لدي سؤال بخصوص برامجكم أو التراخيص."
                    : "Bonjour, j'ai une question concernant vos logiciels / licences."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs md:text-sm font-semibold text-violet-700 hover:text-violet-800 inline-flex items-center gap-1.5"
              >
                <span>{t.faqAskWhatsapp}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
              {faqs.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-start py-1.5"
                    >
                      <span className="text-sm md:text-base font-bold text-slate-900">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-violet-600" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-xs md:text-sm text-slate-600 leading-relaxed pe-8">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="a-propos-contact"
          className="rounded-3xl border border-slate-200/90 bg-white/95 backdrop-blur-xl p-6 md:p-10 shadow-[0_10px_40px_-15px_rgba(15,23,42,0.08)]"
        >
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold">
                <Building2 className="w-3.5 h-3.5" /> {t.aboutBadge}
              </div>

              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                {t.aboutTitle}
              </h2>

              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                {t.aboutDesc}
              </p>

              <div className="rounded-2xl bg-gradient-to-r from-blue-50/90 to-violet-50/90 border border-violet-200/80 p-4">
                <p className="text-xs md:text-sm font-bold text-slate-900 mb-1 flex items-center gap-2">
                  <Wand2 className="w-4 h-4 text-violet-600 shrink-0" />
                  {t.missingTitle}
                </p>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                  {t.missingDesc}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-1">
                <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4">
                  <div className="flex items-center gap-2 text-slate-900 font-bold text-sm mb-1">
                    <PhoneCall className="w-4 h-4 text-emerald-600" />{" "}
                    {t.waPhoneLabel}
                  </div>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noreferrer"
                    dir="ltr"
                    className="inline-block text-sm font-semibold text-violet-600 hover:underline"
                  >
                    +212 6 58 20 44 41
                  </a>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4">
                  <div className="flex items-center gap-2 text-slate-900 font-bold text-sm mb-1">
                    <MapPin className="w-4 h-4 text-blue-600" /> {t.zoneLabel}
                  </div>
                  <p className="text-xs md:text-sm text-slate-600">
                    {t.zoneValue}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 sm:col-span-2">
                  <div className="flex items-center gap-2 text-slate-900 font-bold text-sm mb-1">
                    <Clock className="w-4 h-4 text-violet-600" />{" "}
                    {t.demoSupportLabel}
                  </div>
                  <p className="text-xs md:text-sm text-slate-600">
                    {t.demoSupportValue}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-slate-50/90 border border-slate-200/90 p-6 md:p-7">
              <div
                className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-200/70 mb-5"
                role="tablist"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeRequestTab === "catalogue"}
                  onClick={() => setActiveRequestTab("catalogue")}
                  className={`py-2.5 px-3 rounded-lg text-xs md:text-sm font-bold transition ${
                    activeRequestTab === "catalogue"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {t.tabCatalogue}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeRequestTab === "custom"}
                  onClick={() => setActiveRequestTab("custom")}
                  className={`py-2.5 px-3 rounded-lg text-xs md:text-sm font-bold transition flex items-center justify-center gap-1.5 ${
                    activeRequestTab === "custom"
                      ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Wand2 className="w-3.5 h-3.5" /> {t.tabCustom}
                </button>
              </div>

              {activeRequestTab === "catalogue" ? (
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-1">
                    {t.catFormTitle}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-500 mb-5">
                    {t.catFormSubtitle}
                  </p>

                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="software-select"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        {t.softwareLabel}
                      </label>
                      <select
                        id="software-select"
                        value={selectedSoftwareId}
                        onChange={(e) => setSelectedSoftwareId(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                      >
                        {localizedSoftwares.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name} ({s.category})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                        >
                          {t.nameLabel}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder={t.namePlaceholder}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-city"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                        >
                          {t.cityLabel}
                        </label>
                        <input
                          id="contact-city"
                          type="text"
                          value={contactCity}
                          onChange={(e) => setContactCity(e.target.value)}
                          placeholder={t.cityPlaceholder}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-note"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        {t.noteLabel}
                      </label>
                      <textarea
                        id="contact-note"
                        rows={3}
                        value={contactNote}
                        onChange={(e) => setContactNote(e.target.value)}
                        placeholder={t.notePlaceholder}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                      />
                    </div>

                    <a
                      href={builtWhatsappUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:opacity-95 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md shadow-violet-500/20 transition"
                    >
                      <Send className="w-4 h-4" />{" "}
                      <span dir="ltr">{t.sendCatalogueWa}</span>
                    </a>
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-1">
                    {t.customFormTitle}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-600 mb-5">
                    {t.customFormSubtitle}
                  </p>

                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="custom-activity"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        {t.activityLabel}
                      </label>
                      <input
                        id="custom-activity"
                        type="text"
                        value={customActivity}
                        onChange={(e) => setCustomActivity(e.target.value)}
                        placeholder={t.activityPlaceholder}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                      />
                    </div>

                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                        {t.quickFeaturesLabel}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {quickFeatures.map((feat) => {
                          const checked = selectedQuickFeatures.includes(
                            feat.value
                          );
                          return (
                            <label
                              key={feat.value}
                              className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition select-none ${
                                checked
                                  ? "bg-violet-50 border-violet-500 text-violet-800 shadow-xs"
                                  : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleQuickFeature(feat.value)}
                                className="rounded border-slate-300 text-violet-600 focus:ring-violet-500"
                              />
                              <span>{feat.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="custom-platform"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                        >
                          {t.platformLabel}
                        </label>
                        <select
                          id="custom-platform"
                          value={customPlatform}
                          onChange={(e) => setCustomPlatform(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                        >
                          <option value="Application Windows / Bureau (hors-ligne)">
                            {t.platformWindows}
                          </option>
                          <option value="Application Web / Cloud">
                            {t.platformWeb}
                          </option>
                          <option value="Application Mobile + Bureau / Web">
                            {t.platformMobile}
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="custom-design"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                        >
                          {t.designLabel}
                        </label>
                        <select
                          id="custom-design"
                          value={customDesignStyle}
                          onChange={(e) => setCustomDesignStyle(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                        >
                          <option value="Moderne & clair (style catalogue)">
                            {t.designClear}
                          </option>
                          <option value="Sombre & élégant (dark mode)">
                            {t.designDark}
                          </option>
                          <option value="Sobre & rapide au comptoir (POS)">
                            {t.designPos}
                          </option>
                          <option value="Couleurs & identité de ma marque">
                            {t.designBrand}
                          </option>
                        </select>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="custom-name"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                        >
                          {t.nameLabel}
                        </label>
                        <input
                          id="custom-name"
                          type="text"
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder={t.namePlaceholder}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="custom-city"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                        >
                          {t.cityLabel}
                        </label>
                        <input
                          id="custom-city"
                          type="text"
                          value={contactCity}
                          onChange={(e) => setContactCity(e.target.value)}
                          placeholder={t.cityPlaceholder}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="custom-features"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                      >
                        {t.customDetailsLabel}
                      </label>
                      <textarea
                        id="custom-features"
                        rows={3}
                        value={customFeatures}
                        onChange={(e) => setCustomFeatures(e.target.value)}
                        placeholder={t.customDetailsPlaceholder}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                      />
                    </div>

                    <a
                      href={builtWhatsappUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:opacity-95 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md shadow-violet-500/20 transition"
                    >
                      <Send className="w-4 h-4" /> <span>{t.sendCustomWa}</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer
        id="contact"
        className="relative z-10 border-t border-slate-200/80 bg-slate-50/70 backdrop-blur-lg py-10"
      >
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2 text-slate-700 font-semibold">
            <Globe className="w-4 h-4 text-violet-600" />
            <span>{t.footerCertified}</span>
          </div>
          <p>{t.footerRights}</p>
        </div>
      </footer>
    </div>
  );
}
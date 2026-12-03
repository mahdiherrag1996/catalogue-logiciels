export interface Pillar {
  title: string;
  description: string;
}

export interface ModuleItem {
  icon: string;
  title: string;
  description: string;
  benefit?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PricingTier {
  name: string;
  subtitle: string;
  badge?: string;
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}

export interface ComparisonRow {
  feature: string;
  paper: string;
  classic: string;
  ours: string;
}

export interface TargetAudienceSection {
  title: string;
  items: string[];
}

export interface LocalizedSoftwareFields {
  name?: string;
  brandName?: string;
  tagline?: string;
  description?: string;
  summaryHighlight?: string;
  category?: string;
  price?: string;
  badge?: string;
  heroBadges?: string[];
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
  features?: string[];
  problemSection?: {
    title: string;
    subtitle: string;
    items: { title: string; description: string }[];
    transition: string;
  };
  pillars?: Pillar[];
  modulesSectionTitle?: string;
  modulesSectionSubtitle?: string;
  modules?: ModuleItem[];
  targetAudienceSection?: TargetAudienceSection;
  stepsSection?: {
    title: string;
    steps: { number: string; title: string; description: string }[];
  };
  comparisonSection?: {
    title: string;
    rows: ComparisonRow[];
  };
  testimonialsSection?: {
    title: string;
    items: TestimonialItem[];
  };
  pricingSection?: {
    title: string;
    subtitle: string;
    tiers: PricingTier[];
  };
  faqs?: FaqItem[];
  ctaFinal?: {
    title: string;
    subtitle?: string;
    primaryLabel: string;
    secondaryLabel: string;
  };
  pitchCopy?: string;
}

export interface Software {
  id: string;
  name: string;
  brandName?: string;
  tagline: string;
  description: string;
  summaryHighlight?: string;
  category: string;
  price: string;
  image?: string;
  gallery?: string[];
  videoUrl?: string;
  demoUrl?: string;
  whatsappPhone?: string;
  badge?: string;
  heroBadges?: string[];
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
  features: string[];
  problemSection?: {
    title: string;
    subtitle: string;
    items: { title: string; description: string }[];
    transition: string;
  };
  pillars?: Pillar[];
  modulesSectionTitle?: string;
  modulesSectionSubtitle?: string;
  modules?: ModuleItem[];
  targetAudienceSection?: TargetAudienceSection;
  stepsSection?: {
    title: string;
    steps: { number: string; title: string; description: string }[];
  };
  comparisonSection?: {
    title: string;
    rows: ComparisonRow[];
  };
  testimonialsSection?: {
    title: string;
    items: TestimonialItem[];
  };
  pricingSection?: {
    title: string;
    subtitle: string;
    tiers: PricingTier[];
  };
  faqs?: FaqItem[];
  ctaFinal?: {
    title: string;
    subtitle?: string;
    primaryLabel: string;
    secondaryLabel: string;
  };
  pitchCopy?: string;
  ar?: LocalizedSoftwareFields;
}

export function getLocalizedSoftware(
  soft: Software,
  lang: "fr" | "ar"
): Software {
  if (lang === "fr" || !soft.ar) return soft;
  return {
    ...soft,
    ...soft.ar,
  };
}

export const softwares: Software[] = [
  {
    id: "optic-pro",
    name: "OpticPro Maroc",
    tagline:
      "Gagnez du temps au comptoir, éliminez les oublis de commandes, automatisez vos relances clients sur WhatsApp et suivez chaque dirham encaissé — conçu 100 % sur-mesure pour les opticiens au Maroc.",
    description:
      "OpticPro Maroc : Le logiciel tout-en-un qui pilote, modernise et rentabilise votre magasin d'optique.",
    category: "Optique & Gestion",
    price: "Licence / Devis",
    badge: "100% Maroc",
    image: "/screenshots/opticpro-1.png",
    gallery: [
      "/screenshots/opticpro-1.png",
      "/screenshots/opticpro-2.png",
      "/screenshots/opticpro-3.png",
    ],
    demoUrl: "https://opticprodemo.web.app/",
    whatsappPhone: "212658204441",
    features: [
      "Routine du Matin (60s) & Chasse aux montures oubliées",
      "Dossiers patients, réfraction & simulateur d'épaisseur / Bug Eye (1.50 à 1.74) + Mode Démo Client",
      "Atelier & catalogue verriers automatisé (Essilor, Indo, Novacel, Hoya) + alertes WhatsApp",
      "Lentilles de contact (30j, 90j, 180j) & relances WhatsApp 10 jours avant épuisement",
      "Suivi mutuelles (CNOPS, CNSS, AXA, Wafa Assurance, Sanlam, RMA) & scan des pièces",
      "Stock intelligent, dates de péremption, catalogue mobile & suivi des expéditions",
      "Devis A4, reçus 80 mm, facturation ICE, crédits clients, charges & bilan mensuel/annuel",
    ],
    pillars: [
      {
        title: "Zéro oubli, zéro perte d'argent",
        description:
          "De la prise de mesure jusqu'à la remise des lunettes, chaque dossier est tracé. La Routine du Matin en 60 secondes et la Chasse aux montures oubliées vous alertent dès qu'un client ou un règlement attend.",
      },
      {
        title: "Vendez plus facilement au comptoir",
        description:
          "Impressionnez vos patients avec le Simulateur d'épaisseur et d'effet « Bug Eye » pour justifier l'achat de verres amincis (1.60, 1.67, 1.74), et passez en Mode Démo Client en un clic pour masquer vos prix d'achat et marges devant le patient.",
      },
      {
        title: "Pensé pour le marché marocain",
        description:
          "Gestion native des mutuelles et assurances (CNOPS, CNSS, AXA, Wafa Assurance, Sanlam, RMA), catalogue des verriers marocains (Essilor, Indo, Novacel, Hoya), facturation avec ICE, et relances directes sur WhatsApp sans frais de SMS.",
      },
      {
        title: "Synchronisation Cloud & Application Mobile Client",
        description:
          "Vos données sont accessibles en toute sécurité depuis votre magasin ou à distance, accompagnées d'une application mobile dédiée à votre enseigne pour présenter votre catalogue et recevoir des prises de rendez-vous en ligne.",
      },
    ],
    modules: [
      {
        icon: "🌅",
        title: "Routine du Matin (60s) & Chasse aux Montures Oubliées",
        description:
          "Commencez chaque journée avec une vision claire : dossiers urgents du jour, montures prêtes à remettre, échéances de paiement et relance amicale en un clic pour les équipements qui dorment en rayon depuis plus de deux semaines.",
      },
      {
        icon: "👓",
        title: "Dossiers Patients, Réfraction & Simulateur de Verres",
        description:
          "Centralisez l'historique complet de chaque patient (corrections OD/OG, additions, mutuelle, parrainage). Utilisez le simulateur visuel interactif pour montrer concrètement au client la différence d'esthétique et de finesse entre un verre standard (1.50) et un verre aminci (1.67 / 1.74).",
      },
      {
        icon: "🔧",
        title: "Atelier & Catalogue Verriers Automatisé",
        description:
          "Suivez l'avancement de chaque montage (Commandé → Verres reçus → En montage → Prêt à livrer → Client prévenu). Générez vos bons de commande verriers avec schéma de centrage automatique (écart pupillaire, hauteur, addition) et prévenez le patient par WhatsApp dès que ses lunettes sont prêtes.",
      },
      {
        icon: "👁️",
        title: "Lentilles de Contact & Relances Automatiques",
        description:
          "Ne laissez plus vos porteurs de lentilles renouveler ailleurs : OpticPro calcule automatiquement la date de fin de boîte (30j, 90j, 180j) et prépare un message WhatsApp personnalisé 10 jours avant épuisement.",
      },
      {
        icon: "🏥",
        title: "Suivi Mutuelles & Scan des Pièces",
        description:
          "Suivez chaque dossier de remboursement (Préparé, Déposé, En cours, Remboursé, Rejeté), comparez les montants attendus face aux montants encaissés, et archivez directement les scans de l'ordonnance, de la CIN, du devis et des certificats verres.",
      },
      {
        icon: "🕶️",
        title: "Stock Intelligent & Expéditions",
        description:
          "Maîtrisez vos quantités, alertes de stock bas et dates de péremption (solutions et lentilles). Publiez vos montures en un clic sur votre catalogue mobile, gérez vos commandes fournisseurs avec fiche de contrôle réception, et suivez vos livraisons (coursier, taxi, messagerie, postal).",
      },
      {
        icon: "💳",
        title: "Facturation Souple, Crédit Client & Bilan Financier",
        description:
          "Éditez vos devis A4, reçus thermiques 80 mm et factures conformes. Gérez les acomptes, facilités de paiement et échéances avec alertes d'impayés, suivez vos charges (magasin et personnel) et imprimez votre bilan financier mensuel ou annuel.",
      },
    ],
    pricingSection: {
      title: "Formules de licence OpticPro Maroc",
      subtitle:
        "Choisissez la formule adaptée à votre magasin et recevez votre offre personnalisée sur WhatsApp.",
      tiers: [
        {
          name: "Licence Essentielle (1 Poste)",
          subtitle: "Idéal pour un magasin d'optique individuel",
          features: [
            "Dossiers patients, réfraction & simulateur de verres",
            "Atelier, catalogue verriers & alertes WhatsApp",
            "Suivi mutuelles, stock, devis A4 & reçus 80 mm",
          ],
          ctaLabel: "Demander cette licence",
        },
        {
          name: "Licence Pro + Catalogue Mobile",
          subtitle: "Tout Essentielle + synchronisation & mobilité",
          badge: "Recommandé",
          highlighted: true,
          features: [
            "Synchronisation & application mobile dédiée au magasin",
            "Suivi des expéditions, crédits clients & bilan financier",
            "Installation assistée & support WhatsApp prioritaire",
          ],
          ctaLabel: "Demander cette licence",
        },
        {
          name: "Licence Multi-Magasins",
          subtitle: "Pour les enseignes avec plusieurs points de vente",
          features: [
            "Gestion centralisée de plusieurs magasins",
            "Suivi des performances, stocks & règlements",
            "Accompagnement et paramétrage sur-mesure",
          ],
          ctaLabel: "Contacter l'équipe",
        },
      ],
    },
    pitchCopy: `Opticiens au Maroc : modernisez votre magasin avec OpticPro Maroc ! 👓
Fini les carnets papier, les montures oubliées en atelier et les relances manuelles :
✅ Dossiers patients, réfraction & simulateur d'épaisseur de verres
✅ Suivi Atelier + Catalogue Verriers (Essilor, Indo, Novacel, Hoya)
✅ Alertes automatiques de renouvellement lentilles sur WhatsApp
✅ Suivi Mutuelles (CNOPS, CNSS, AXA, Wafa...) avec scan des pièces
✅ Stock intelligent, devis, reçus thermiques, crédits clients & bilan net
✅ Application mobile dédiée à votre magasin incluse
🔗 Testez gratuitement la démo en direct ici : https://opticprodemo.web.app/
📲 Contact WhatsApp : +212 6 58 20 44 41`,
    ar: {
      name: "OpticPro Maroc — أوبتيك برو المغرب",
      tagline:
        "وفّر الوقت في الاستقبال، وتخلّص من نسيان الطلبات، وأتمت تذكيرات الزبناء عبر واتساب وتتبّع كل درهم محصّل — مصمم 100% خصيصاً للبصريين في المغرب.",
      description:
        "OpticPro Maroc : البرنامج الشامل لتسيير وتحديث وزيادة مردودية محل النظارات الخاص بك.",
      category: "البصريات والتسيير",
      price: "ترخيص / عرض سعر",
      badge: "100% مغربي",
      features: [
        "روتين الصباح (60 ثانية) وتتبع النظارات الجاهزة المنسية في المحل",
        "ملفات الزبناء، قياس النظر ومحاكاة سمك العدسات (1.50 إلى 1.74) + وضع العرض للزبون",
        "الورشة وكتالوج شركات العدسات (Essilor, Indo, Novacel, Hoya) + إشعارات واتساب",
        "العدسات اللاصقة (30، 90، 180 يوماً) وتنبيهات واتساب 10 أيام قبل النفاد",
        "تتبع ملفات التعاضديات والتأمين (CNOPS, CNSS, AXA, Wafa, Sanlam, RMA) ومسح الوثائق",
        "مخزون ذكي، تواريخ الصلاحية، كتالوج هاتف وتتبّع الإرساليات والتوصيل",
        "عروض أثمان A4، وصولات 80 مم، فوترة ICE، كريدي الزبناء، المصاريف والحصيلة المالية",
      ],
      pillars: [
        {
          title: "صفر نسيان، صفر خسارة مالية",
          description:
            "من أخذ القياس إلى تسليم النظارات، كل ملف متتبّع بدقة. روتين الصباح في 60 ثانية ينبّهك فوراً بالطلبات الجاهزة والمستحقات المنتظرة.",
        },
        {
          title: "أقنع الزبون بسهولة أكبر",
          description:
            "اعرض للزبون الفرق البصري الحقيقي لسمك العدسات الرقيقة (1.60، 1.67، 1.74) عبر المحاكي التفاعلي، وفعّل وضع العرض للزبون بنقرة واحدة لإخفاء أسعار الشراء والهوامش.",
        },
        {
          title: "مصمم خصيصاً للسوق المغربي",
          description:
            "إدارة متكاملة للتعاضديات والتأمينات (CNOPS, CNSS, AXA, Wafa, Sanlam, RMA)، كتالوج مزودي العدسات في المغرب، فوترة مع ICE، وإرساليات مباشرة عبر واتساب.",
        },
        {
          title: "مزامنة سحابية وتطبيق هاتف للزبناء",
          description:
            "بياناتك متاحة بأمان من المحل أو عن بُعد، مع تطبيق هاتف خاص بمحلك لعرض التشكيلات واستقبال طلبات المواعيد.",
        },
      ],
      modulesSectionTitle: "الوحدات الأساسية في OpticPro Maroc",
      modulesSectionSubtitle:
        "كل ما يحتاجه محل البصريات في واجهة واحدة واضحة وسريعة.",
      modules: [
        {
          icon: "🌅",
          title: "روتين الصباح (60 ثانية) وتتبع النظارات المنسية",
          description:
            "ابدأ يومك برؤية واضحة: الملفات المستعجلة، النظارات الجاهزة للتسليم، مواعيد الأداء وتذكير ودي بنقرة واحدة للزبناء الذين تأخروا في استلام نظاراتهم.",
        },
        {
          icon: "👓",
          title: "ملفات الزبناء، قياس النظر ومحاكاة العدسات",
          description:
            "حفظ السجل الكامل لكل زبون (القياسات OD/OG، التعاضدية، الإحالات) مع محاكاة بصرية تفاعلية لتوضيح جمالية ورقة العدسات المضغوطة.",
        },
        {
          icon: "🔧",
          title: "الورشة وكتالوج مزودي العدسات الآلي",
          description:
            "تتبّع مراحل التركيب (مطلوب ← استلام العدسات ← قيد التركيب ← جاهز للتسليم) مع إصدار طلبات المزودين وإشعار الزبون عبر واتساب فور الجاهزية.",
        },
        {
          icon: "👁️",
          title: "العدسات اللاصقة والتذكيرات التلقائية",
          description:
            "يحسب البرنامج تلقائياً تاريخ انتهاء العلبة (30، 90، 180 يوماً) ويجهّز رسالة واتساب مخصصة قبل 10 أيام لضمان تجديد الزبون من محلك.",
        },
        {
          icon: "🏥",
          title: "تتبع التعاضديات وأرشفة الوثائق",
          description:
            "متابعة حالة كل ملف تعويض ومقارنة المبالغ المنتظرة بالمحصّلة، مع مسح وحفظ الوصفة الطبية، البطاقة الوطنية، عرض الثمن وشهادات العدسات.",
        },
        {
          icon: "🕶️",
          title: "المخزون الذكي والتوصيل",
          description:
            "مراقبة الكميات، تنبيهات انخفاض المخزون وتواريخ الصلاحية، نشر الإطارات على كتالوج الهاتف، وتتبع الإرساليات عبر التاكسي أو البريد أو الموزعين.",
        },
        {
          icon: "💳",
          title: "الفوترة المرنة، كريدي الزبناء والحصيلة المالية",
          description:
            "طباعة عروض الأثمان A4 والوصولات الحرارية 80 مم والفواتير، تتبع التسبيقات والدفعات المؤجلة، المصاريف والحصيلة الشهرية والسنوية.",
        },
      ],
      pricingSection: {
        title: "صيغ ترخيص OpticPro Maroc",
        subtitle:
          "اختر الصيغة المناسبة لمحلك واحصل على عرض مخصص عبر واتساب.",
        tiers: [
          {
            name: "الترخيص الأساسي (جهاز واحد)",
            subtitle: "مثالي لمحل بصريات مستقل",
            features: [
              "ملفات الزبناء، قياس النظر ومحاكاة العدسات",
              "الورشة، كتالوج العدسات وتنبيهات واتساب",
              "تتبع التعاضديات، المخزون، عروض A4 ووصولات 80 مم",
            ],
            ctaLabel: "طلب هذا الترخيص",
          },
          {
            name: "الترخيص الاحترافي + كتالوج الهاتف",
            subtitle: "يشمل الأساسي + المزامنة وتطبيق المحل",
            badge: "الأكثر طلباً",
            highlighted: true,
            features: [
              "مزامنة وتطبيق هاتف مخصص لمحلك",
              "تتبع الإرساليات، كريدي الزبناء والحصيلة المالية",
              "تثبيت مرفق ودعم أولوي عبر واتساب",
            ],
            ctaLabel: "طلب هذا الترخيص",
          },
          {
            name: "ترخيص متعدد المحلات",
            subtitle: "للعلامات التي تتوفر على عدة فروع",
            features: [
              "إدارة مركزية لعدة محلات بصريات",
              "تتبع الأداء والمخزون والمداخيل",
              "مواكبة وإعداد مخصص حسب الطلب",
            ],
            ctaLabel: "التواصل مع الفريق",
          },
        ],
      },
      ctaFinal: {
        title: "هل أنت مستعد لتطوير تسيير محل النظارات الخاص بك؟",
        subtitle: "جرّب OpticPro Maroc مباشرة أو اطلب عرضاً توضيحياً مجانياً.",
        primaryLabel: "طلب عرض تجريبي مجاني",
        secondaryLabel: "تواصل عبر واتساب",
      },
    },
  },
  {
    id: "autoloc-mobile",
    name: "LocationAuto (autoloc-mobile)",
    brandName: "LocationAuto",
    tagline:
      "Fini les carnets papier, les fichiers Excel compliqués et les oublis de caution. Gérez votre planning, générez vos contrats en 30 secondes et suivez la rentabilité réelle de chaque véhicule, même sans connexion internet.",
    description:
      "Pilotez votre agence de location avec zéro stress et une rentabilité maximale.",
    category: "Location Auto",
    price: "Dès 1 à +30 véhicules",
    badge: "Logiciel N°1 pour agences de location de voitures",
    heroBadges: [
      "Installation rapide en 15 min",
      "Fonctionne 100 % hors-ligne & en ligne",
      "Aucune compétence informatique requise",
    ],
    primaryCtaLabel: "Demander une démonstration gratuite",
    secondaryCtaLabel: "Voir le logiciel en action",
    image: "/screenshots/autoloc-1.png",
    gallery: [
      "/screenshots/autoloc-1.png",
      "/screenshots/autoloc-2.png",
      "/screenshots/autoloc-3.png",
      "/screenshots/autoloc-4.png",
    ],
    demoUrl: "https://locationauto-demo-naxe.vercel.app/",
    whatsappPhone: "212658204441",
    features: [
      "Planning visuel & anti-conflits de réservation",
      "Contrats & documents générés en 30 secondes",
      "Gestion sécurisée des cautions & états des lieux photo",
      "Rentabilité réelle par véhicule (ROI) & alertes entretien",
      "Suivi instantané des radars, liste noire & connexion WhatsApp / Aéroport",
    ],
    problemSection: {
      title:
        "Gérer une agence de location ne devrait pas être un casse-tête quotidien",
      subtitle: "Vous reconnaissez-vous dans ces situations ?",
      items: [
        {
          title: "Perte de temps au comptoir",
          description:
            "Recopier manuellement les informations du permis et de la CIN pendant que le client attend à l'aéroport ou à l'agence.",
        },
        {
          title: "Cautions et litiges mal suivis",
          description:
            "Oublier si une caution a été rendue, perdre la trace d'un chèque de garantie ou manquer de preuves photo sur une nouvelle rayure.",
        },
        {
          title: "Flou sur la rentabilité",
          description:
            "Encaisser des loyers sans savoir combien chaque voiture coûte réellement en vidanges, pneus, assurance et réparations.",
        },
        {
          title: "Infractions et radars",
          description:
            "Recevoir une contravention des semaines plus tard et chercher pendant une heure qui conduisait le véhicule ce jour-là.",
        },
      ],
      transition:
        "Avec LocationAuto, reprenez le contrôle total de votre activité dès aujourd'hui.",
    },
    modulesSectionTitle:
      "Tout ce dont votre agence a besoin, réuni dans un seul logiciel",
    modulesSectionSubtitle:
      "Conçu avec des gérants d'agences pour répondre aux réalités du terrain.",
    modules: [
      {
        icon: "📅",
        title: "Planning Visuel & Anti-Conflits",
        description:
          "Visualisez en un coup d'œil vos voitures disponibles, en cours de location, réservées ou en entretien. LocationAuto empêche automatiquement les doubles réservations et vous aide à optimiser le taux d'occupation de votre flotte.",
      },
      {
        icon: "⚡",
        title: "Contrats & Documents en 30 Secondes",
        description:
          "Enregistrez le client une seule fois : ses informations (CIN, passeport, permis) sont sauvegardées. À chaque nouvelle location, générez et imprimez un contrat professionnel prêt à signer en quelques clics.",
      },
      {
        icon: "🛡️",
        title: "Gestion Sécurisée des Cautions & États des Lieux",
        description:
          "Suivez chaque caution (espèces, chèque, empreinte bancaire) avec alertes de restitution et génération de reçu de décharge. Documentez l'état du véhicule avec photos au départ et au retour pour éliminer les litiges.",
      },
      {
        icon: "📈",
        title: "Rentabilité Réelle par Véhicule (ROI)",
        description:
          "Suivez au centime près ce que chaque voiture vous rapporte et ce qu'elle vous coûte (crédit, assurance, vidange, lavage, pièces). Identifiez immédiatement vos véhicules les plus rentables et ceux qu'il faut revendre.",
      },
      {
        icon: "🔧",
        title: "Alertes Entretien & Documents de Bord",
        description:
          "Ne ratez plus jamais une vidange, une visite technique ou un renouvellement d'assurance. Le logiciel vous alerte automatiquement selon le kilométrage réel et les dates d'échéance.",
      },
      {
        icon: "🚨",
        title: "Suivi Instantané des Radars & Infractions",
        description:
          "Saisissez simplement la date et l'heure d'une contravention reçue : LocationAuto retrouve immédiatement le contrat et le conducteur concerné, et génère la lettre de justification ou la facture de refacturation.",
      },
      {
        icon: "📱",
        title: "Connexion WhatsApp & Suivi Aéroport",
        description:
          "Envoyez les devis, contrats PDF et rappels de retour directement sur WhatsApp. Gérez facilement vos livraisons à l'aéroport et restez connecté à votre activité où que vous soyez.",
      },
      {
        icon: "🔒",
        title: "Liste Noire & Contrôle Interne",
        description:
          "Soyez automatiquement alerté lors de la création d'un contrat si un client possède un historique de retard, d'impayé ou de dégradation. Gardez un historique complet de toutes les opérations de caisse.",
      },
    ],
    stepsSection: {
      title: "Opérationnel dans votre agence en 3 étapes simples",
      steps: [
        {
          number: "Étape 1",
          title: "Importez votre flotte",
          description:
            "Ajoutez vos véhicules, leurs tarifs journaliers/saisonniers et leurs prochaines échéances d'entretien en quelques minutes.",
        },
        {
          number: "Étape 2",
          title: "Créez vos premiers contrats",
          description:
            "Saisissez vos réservations, encaissez vos acomptes et imprimez des contrats impeccables à l'image de votre agence.",
        },
        {
          number: "Étape 3",
          title: "Pilotez vos bénéfices",
          description:
            "Suivez votre chiffre d'affaires, vos dépenses et la disponibilité de vos voitures en temps réel depuis votre bureau ou votre téléphone.",
        },
      ],
    },
    comparisonSection: {
      title: "Pensé pour la réalité des agences modernes",
      rows: [
        {
          feature: "Rapidité de création de contrat",
          paper: "Lent (5 à 10 min)",
          classic: "Moyen",
          ours: "Ultra-rapide (30 sec)",
        },
        {
          feature: "Fonctionnement sans internet",
          paper: "Oui",
          classic: "Non (bloqué si coupure)",
          ours: "Oui (100 % autonome)",
        },
        {
          feature: "Calcul du bénéfice net par voiture",
          paper: "Très difficile",
          classic: "Incomplet",
          ours: "Automatique en temps réel",
        },
        {
          feature: "Suivi des cautions & chèques",
          paper: "Risque d'oubli élevé",
          classic: "Basique",
          ours: "Sécurisé avec alertes",
        },
        {
          feature: "Prise en main par l'équipe",
          paper: "Simple mais risqué",
          classic: "Longue formation",
          ours: "Intuitive en 15 minutes",
        },
      ],
    },
    testimonialsSection: {
      title: "Ils ont modernisé leur agence avec LocationAuto",
      items: [
        {
          quote:
            "Avant LocationAuto, je passais mes soirées à vérifier mes carnets et mes cautions. Aujourd'hui, je sais exactement combien chaque voiture me rapporte et mes contrats sortent en 30 secondes au comptoir.",
          author: "Karim B.",
          role: "Gérant d'agence (18 véhicules)",
        },
        {
          quote:
            "La fonction de recherche d'infractions et les alertes de vidange m'ont déjà fait économiser des milliers de dirhams. L'interface est tellement simple que mes agents l'ont maîtrisée dès le premier jour.",
          author: "Youssef M.",
          role: "Directeur de flotte (32 véhicules)",
        },
      ],
    },
    pricingSection: {
      title: "Une solution adaptée à la taille de votre flotte",
      subtitle:
        "Pas de frais cachés. Démarrez sereinement et évoluez à votre rythme.",
      tiers: [
        {
          name: "Pack Démarrage (1 à 10 véhicules)",
          subtitle: "Idéal pour lancer et structurer son agence",
          features: [
            "Planning complet & contrats illimités",
            "Gestion des clients, cautions et paiements",
            "Alertes entretien & assurance",
          ],
          ctaLabel: "Demander le tarif",
        },
        {
          name: "Pack Croissance (11 à 30 véhicules)",
          subtitle: "Tout le Pack Démarrage +",
          badge: "Le plus choisi",
          highlighted: true,
          features: [
            "Calculateur de rentabilité (ROI) par véhicule",
            "Gestion multi-utilisateurs avec permissions",
            "Module infractions / radars & Liste noire",
            "Envoi WhatsApp automatisé & support prioritaire",
          ],
          ctaLabel: "Demander le tarif",
        },
        {
          name: "Pack Flotte & Multi-Agences (+30 véhicules)",
          subtitle: "Tout le Pack Croissance +",
          features: [
            "Gestion multi-agences centralisée",
            "Portail de réservation & compagnon mobile terrain",
            "Accompagnement et paramétrage sur-mesure",
          ],
          ctaLabel: "Contacter l'équipe",
        },
      ],
    },
    faqs: [
      {
        question: "Le logiciel fonctionne-t-il si ma connexion internet coupe ?",
        answer:
          "Oui. LocationAuto est conçu pour fonctionner de manière fluide même en cas de coupure internet. Vous continuez à créer vos contrats, encaisser et consulter votre planning sans aucune interruption.",
      },
      {
        question:
          "Puis-je personnaliser le contrat avec le logo et les conditions de mon agence ?",
        answer:
          "Absolument. Vos contrats, devis et factures sont entièrement personnalisés avec votre logo, vos coordonnées, vos mentions légales et vos conditions générales de location.",
      },
      {
        question: "Est-ce difficile à utiliser pour mes employés ?",
        answer:
          "Non. L'interface a été pensée pour être claire et intuitive. Une présentation de 15 minutes suffit pour que toute votre équipe soit autonome.",
      },
      {
        question: "Mes données clients et financières sont-elles sécurisées ?",
        answer:
          "Oui. Vos données vous appartiennent exclusivement et bénéficient de sauvegardes régulières pour garantir qu'aucune information ne soit jamais perdue.",
      },
    ],
    ctaFinal: {
      title: "Prêt à faire passer votre agence au niveau supérieur ?",
      subtitle:
        "Découvrez comment LocationAuto peut vous faire gagner des heures chaque semaine et sécuriser vos revenus. Réservez votre démonstration gratuite et sans engagement.",
      primaryLabel: "Réserver ma démo gratuite maintenant",
      secondaryLabel: "Discuter sur WhatsApp",
    },
    pitchCopy: `Agences de location de voitures : pilotez votre flotte avec zéro stress grâce à LocationAuto ! 🚗
✅ Planning visuel anti-conflits & contrats générés en 30 secondes
✅ Gestion sécurisée des cautions & états des lieux avec photos
✅ Rentabilité réelle (ROI) par véhicule & alertes entretien automatiques
✅ Recherche instantanée des radars & infractions + Liste noire clients
✅ Fonctionne 100 % hors-ligne & en ligne + connexion WhatsApp / Aéroport
🔗 Testez le logiciel en action ici : https://locationauto-demo-naxe.vercel.app/
📲 Contact WhatsApp : +212 6 58 20 44 41`,
    ar: {
      name: "LocationAuto — لوكاسيون أوتو",
      brandName: "LocationAuto",
      tagline:
        "وداعاً للدفاتر الورقية وملفات Excel المعقدة ونسيان الضمانات. نظّم جدول الحجوزات، وأنشئ العقود في 30 ثانية وتتبّع الربحية الحقيقية لكل سيارة حتى بدون اتصال بالإنترنت.",
      description:
        "سيّر وكالة كراء السيارات الخاصة بك بدون توتر وبأعلى مردودية.",
      category: "كراء السيارات",
      price: "من 1 إلى +30 سيارة",
      badge: "البرنامج رقم 1 لوكالات كراء السيارات",
      heroBadges: [
        "تثبيت سريع في 15 دقيقة",
        "يعمل 100% بدون إنترنت ومع الإنترنت",
        "لا يتطلب خبرة تقنية مسبقة",
      ],
      primaryCtaLabel: "طلب عرض تجريبي مجاني",
      secondaryCtaLabel: "تجربة البرنامج مباشرة",
      features: [
        "تخطيط مرئي ومنع تضارب الحجوزات تلقائياً",
        "إصدار العقود والوثائق في 30 ثانية",
        "إدارة آمنة للضمانات (Cautions) وحالة السيارة بالصور",
        "حساب الربحية الحقيقية لكل سيارة (ROI) وتنبيهات الصيانة",
        "تحديد سائق مخالفات الرادار فوراً، القائمة السوداء وربط واتساب والمطار",
      ],
      problemSection: {
        title: "تسيير وكالة كراء السيارات لا يجب أن يكون عبئاً يومياً",
        subtitle: "هل تواجه هذه المواقف في وكالتك؟",
        items: [
          {
            title: "ضياع الوقت عند التسليم",
            description:
              "إعادة كتابة بيانات رخصة السياقة والبطاقة الوطنية يدوياً بينما ينتظر الزبون في المطار أو الوكالة.",
          },
          {
            title: "نسيان الضمانات والنزاعات",
            description:
              "عدم التأكد من إرجاع الضمانة أو ضياع أثر شيك الضمان أو غياب صور توثق حالة السيارة عند الانطلاق.",
          },
          {
            title: "غموض حول الأرباح الحقيقية",
            description:
              "تحصيل مبالغ الكراء دون معرفة كم تكلّفك كل سيارة فعلياً من زيوت، إطارات، تأمين وإصلاحات.",
          },
          {
            title: "مخالفات الرادار المتأخرة",
            description:
              "التوصل بمخالفة بعد أسابيع والبحث طويلاً لمعرفة من كان يقود السيارة في ذلك التاريخ والساعة.",
          },
        ],
        transition:
          "مع LocationAuto، استعد السيطرة الكاملة على وكالتك ابتداءً من اليوم.",
      },
      modulesSectionTitle: "كل ما تحتاجه وكالتك في برنامج واحد",
      modulesSectionSubtitle:
        "مصمم بالتعاون مع مسيّري وكالات كراء السيارات ليلائم واقع العمل الميداني.",
      modules: [
        {
          icon: "📅",
          title: "تخطيط مرئي ومنع تضارب الحجوزات",
          description:
            "شاهد بنظرة واحدة السيارات المتاحة، المؤجرة، المحجوزة أو في الصيانة، مع منع الحجز المزدوج تلقائياً.",
        },
        {
          icon: "⚡",
          title: "عقود ووثائق جاهزة في 30 ثانية",
          description:
            "سجّل بيانات الزبون مرة واحدة (البطاقة الوطنية، الجواز، الرخصة) واطبع عقداً احترافياً جاهزاً للتوقيع في ثوانٍ.",
        },
        {
          icon: "🛡️",
          title: "إدارة الضمانات وحالة السيارة بالصور",
          description:
            "تتبّع كل ضمانة (نقداً، شيك، بطاقة) مع تنبيهات الاسترجاع وتوثيق حالة السيارة بالصور عند الذهاب والعودة.",
        },
        {
          icon: "📈",
          title: "الربحية الحقيقية لكل سيارة (ROI)",
          description:
            "تتبّع بدقة مداخيل ومصاريف كل سيارة (القرض، التأمين، الصيانة، الغسيل) لمعرفة السيارات الأكثر ربحية.",
        },
        {
          icon: "🔧",
          title: "تنبيهات الصيانة ووثائق السيارة",
          description:
            "لا تنسَ موعد تغيير الزيت، الفحص التقني أو تجديد التأمين بفضل التنبيهات التلقائية حسب الكيلومتراج والتاريخ.",
        },
        {
          icon: "🚨",
          title: "التعرف الفوري على مخالفات الرادار",
          description:
            "أدخل تاريخ وساعة المخالفة ليجد البرنامج فوراً العقد والسائق المعني ويجهز وثيقة التبرير.",
        },
        {
          icon: "📱",
          title: "ربط واتساب ومتابعة تسليم المطار",
          description:
            "أرسل عروض الأثمان والعقود وتذكيرات الإرجاع عبر واتساب ونظّم تسليمات المطار بسهولة.",
        },
        {
          icon: "🔒",
          title: "القائمة السوداء والمراقبة الداخلية",
          description:
            "تنبيه تلقائي عند إنشاء عقد لزبون لديه سجل تأخير أو عدم أداء، مع سجل كامل لحركات الصندوق.",
        },
      ],
      pricingSection: {
        title: "باقات تناسب حجم أسطول سياراتك",
        subtitle: "بدون مصاريف خفية؛ ابدأ بثقة وتوسّع حسب نمو وكالتك.",
        tiers: [
          {
            name: "باقة الانطلاقة (1 إلى 10 سيارات)",
            subtitle: "مثالية لتأسيس وتنظيم الوكالة",
            features: [
              "تخطيط كامل وعقود غير محدودة",
              "إدارة الزبناء، الضمانات والمدفوعات",
              "تنبيهات الصيانة والتأمين",
            ],
            ctaLabel: "طلب التسعير",
          },
          {
            name: "باقة النمو (11 إلى 30 سيارة)",
            subtitle: "تشمل باقة الانطلاقة +",
            badge: "الأكثر اختياراً",
            highlighted: true,
            features: [
              "حاسبة الربحية (ROI) لكل سيارة",
              "تعدد المستخدمين مع تحديد الصلاحيات",
              "وحدة المخالفات والرادار + القائمة السوداء",
              "إرسال واتساب تلقائي ودعم أولوي",
            ],
            ctaLabel: "طلب التسعير",
          },
          {
            name: "باقة الأساطيل وتعدد الوكالات (+30 سيارة)",
            subtitle: "تشمل باقة النمو +",
            features: [
              "تسيير مركزي لعدة فروع ووكالات",
              "بوابة حجز وتطبيق مرافق للميدان",
              "مواكبة وإعداد مخصص حسب الطلب",
            ],
            ctaLabel: "التواصل مع الفريق",
          },
        ],
      },
      faqs: [
        {
          question: "هل يعمل البرنامج إذا انقطع اتصال الإنترنت؟",
          answer:
            "نعم، صُمم LocationAuto ليعمل بسلاسة تامة حتى أثناء انقطاع الإنترنت؛ يمكنك إنشاء العقود والتحصيل والاطلاع على التخطيط بدون أي توقف.",
        },
        {
          question: "هل يمكن تخصيص العقد بشعار وشروط وكالتي؟",
          answer:
            "بالتأكيد، تُطبع العقود والفواتير وعروض الأثمان بشعار وكالتك ومعطياتها وشروط الكراء الخاصة بك.",
        },
        {
          question: "هل البرنامج سهل الاستخدام للموظفين؟",
          answer:
            "نعم، الواجهة واضحة وبسيطة وتكفي 15 دقيقة من الشرح ليصبح فريقك قادراً على العمل باستقلالية.",
        },
        {
          question: "هل بيانات الزبناء والحسابات محمية؟",
          answer:
            "نعم، بياناتك ملك لك بالكامل وتستفيد من نسخ احتياطية منتظمة لحمايتها من الضياع.",
        },
      ],
      ctaFinal: {
        title: "هل أنت مستعد للارتقاء بوكالة كراء السيارات؟",
        subtitle:
          "اكتشف كيف يوفّر لك LocationAuto ساعات أسبوعياً ويؤمّن مداخيلك.",
        primaryLabel: "احجز عرضك التجريبي المجاني الآن",
        secondaryLabel: "تحدث معنا على واتساب",
      },
    },
  },
  {
    id: "visa-agency",
    name: "VisaPro Maroc",
    tagline:
      "Du premier prospect jusqu'à la délivrance du visa, VisaPro réunit vos dossiers clients, vos rendez-vous consulaires, vos paiements et factures, vos partenaires, vos documents PDF et le suivi de vos équipes dans un outil clair et structuré.",
    description:
      "Centralisez toute votre agence de visa au Maroc dans un seul logiciel rapide et fiable",
    summaryHighlight:
      "L'essentiel en un coup d'œil : Finis les tableaux dispersés, les suivis approximatifs et les pertes de temps sur les pièces consulaires. Votre agence garde une vision nette sur chaque dossier et chaque encaissement.",
    category: "Agences de Visa",
    price: "Licence / Devis",
    badge: "100% Maroc",
    image: "/screenshots/visa-1.png",
    gallery: [
      "/screenshots/visa-1.png",
      "/screenshots/visa-2.png",
      "/screenshots/visa-3.png",
    ],
    demoUrl: "https://visa-agency-demo-euq83wfwm-mahdiherrag-8563.vercel.app/",
    whatsappPhone: "212658204441",
    features: [
      "Dossiers & Clients : suivi par destination et type de visa (Tourisme, Affaires, Études, Travail, Regroupement familial)",
      "Documents, OCR & PDF : scan/extraction passeport & MRZ, fusion, compression sous seuil et découpage multi-pages",
      "Comptabilité & Factures : calcul automatique du total, des avances, soldes impayés et impression de factures",
      "Planning RDV & WhatsApp : vue claire des rendez-vous consulaires, échéances proches et rappels WhatsApp",
      "Partenaires & CRM : suivi traducteurs, hôtels, compagnies aériennes, commissions apporteurs et protocole SAV refus",
      "Pilotage & Performance : tableau de bord par destination, impayés et activité par agent",
    ],
    pillars: [
      {
        title: "Gestion complète de A à Z",
        description:
          "Regroupez l'identité du client, le passeport, la destination, le type de visa, l'avancement du dossier et les pièces justificatives au même endroit.",
      },
      {
        title: "Travail fluide même sans connexion internet",
        description:
          "Continuez à saisir et consulter vos dossiers en local, puis synchronisez vos données dès le retour du réseau avec gestion des conflits de modification.",
      },
      {
        title: "Suivi financier rigoureux",
        description:
          "Visualisez en un instant le montant total, l'avance versée et le reste à payer, avec édition de factures prêtes à imprimer.",
      },
      {
        title: "Gain de temps sur les documents et passeports",
        description:
          "Extrayez rapidement les informations de passeport/MRZ, assemblez ou découpez vos PDF multi-pages et rangez chaque fichier proprement dans le bon dossier.",
      },
      {
        title: "Accompagnement client jusqu'au bout",
        description:
          "Suivez les rendez-vous, envoyez des messages rapides sur WhatsApp, préparez les entretiens consulaires et gérez les recours en cas de refus.",
      },
    ],
    modules: [
      {
        icon: "📁",
        title: "Dossiers & Clients",
        description:
          "Suivi par destination et type de visa (Tourisme, Affaires, Études, Travail, Regroupement familial), statuts d'avancement, codes de suivi et notes.",
        benefit: "Zéro dossier oublié, information accessible en quelques secondes",
      },
      {
        icon: "🛂",
        title: "Documents, OCR & PDF",
        description:
          "Scan/extraction passeport & MRZ, fusion et compression de PDF sous seuil, découpage multi-pages et classement automatique dans le dossier client.",
        benefit: "Gain de temps considérable et dossiers conformes aux exigences",
      },
      {
        icon: "💳",
        title: "Comptabilité & Factures",
        description:
          "Calcul automatique du total, des avances et des soldes impayés, modes de règlement et impression de factures.",
        benefit: "Meilleure maîtrise de la trésorerie et des créances clients",
      },
      {
        icon: "📅",
        title: "Planning RDV & WhatsApp",
        description:
          "Vue claire des rendez-vous consulaires, repérage des échéances proches et envoi de rappels ou liens d'accès via WhatsApp.",
        benefit: "Moins d'oublis et communication client fluide",
      },
      {
        icon: "🤝",
        title: "Partenaires & CRM",
        description:
          "Suivi des traducteurs, hôtels, compagnies aériennes, commissions apporteurs, pipeline prospects et protocole SAV en cas de refus.",
        benefit: "Pilotage global de la rentabilité et fidélisation client",
      },
      {
        icon: "📊",
        title: "Pilotage & Performance",
        description:
          "Tableau de bord avec volumes par destination, dossiers impayés, activité par agent et indicateurs clés.",
        benefit: "Décisions rapides appuyées sur des chiffres fiables",
      },
    ],
    faqs: [
      {
        question:
          "Le logiciel fonctionne-t-il si la connexion internet est instable ou coupée ?",
        answer:
          "Oui. VisaPro est pensé pour garder vos données accessibles en local et synchroniser les opérations lorsque la connexion est disponible, afin de ne pas bloquer le travail de l'agence.",
      },
      {
        question:
          "Peut-on suivre facilement les clients qui paient en plusieurs fois ?",
        answer:
          "Oui. Chaque dossier affiche clairement le montant global, l'avance réglée et le reste à payer, avec un filtre dédié aux soldes impayés pour relancer au bon moment.",
      },
      {
        question:
          "Est-il adapté aux agences qui traitent plusieurs destinations et types de visa ?",
        answer:
          "Oui. Vous pouvez gérer les demandes selon la destination, le type de visa, le statut d'avancement, la date de rendez-vous et le résultat final du dossier.",
      },
      {
        question: "Comment se passe la prise en main pour l'équipe ?",
        answer:
          "L'interface est organisée par sections claires (Tableau de Bord, Dossiers & Clients, Planning RDV, Comptabilité, Partenaires & Apporteurs, CRM & Prospects, et outils documents) afin que l'équipe adopte l'outil rapidement.",
      },
    ],
    ctaFinal: {
      title: "Prêt à Structurer Votre Agence de Visa ?",
      primaryLabel: "Demander une démo personnalisée",
      secondaryLabel: "Recevoir une offre adaptée à votre agence",
    },
    pitchCopy: `Agences de visa au Maroc : centralisez toute votre activité dans un seul logiciel rapide et fiable avec VisaPro Maroc ! 🛂
✅ Dossiers clients par destination & type de visa (Tourisme, Études, Affaires, Travail...)
✅ Scan/extraction passeport & MRZ + fusion/compression PDF conforme aux consulats
✅ Planning RDV consulaires & rappels automatiques sur WhatsApp
✅ Suivi financier (total, avances, soldes impayés) & impression de factures
✅ Fonctionne même sans connexion internet avec synchronisation automatique
🔗 Testez la démo en action ici : https://visa-agency-demo-euq83wfwm-mahdiherrag-8563.vercel.app/
📲 Contact WhatsApp : +212 6 58 20 44 41`,
    ar: {
      name: "VisaPro Maroc — فيزا برو المغرب",
      tagline:
        "من أول استفسار إلى الحصول على التأشيرة، يجمع VisaPro ملفات الزبناء، مواعيد القنصليات، المدفوعات والفواتير، الشركاء، ملفات PDF ومتابعة الفريق في أداة واحدة واضحة ومنظمة.",
      description:
        "اجمع تسيير وكالة التأشيرات في المغرب في برنامج واحد سريع وموثوق",
      summaryHighlight:
        "الخلاصة بنظرة واحدة: وداعاً للجداول المبعثرة وتضييع الوقت في ترتيب الوثائق القنصلية؛ وكالتك تحافظ على رؤية واضحة لكل ملف ولكل دفعة مالية.",
      category: "وكالات الفيزا",
      price: "ترخيص / عرض سعر",
      badge: "100% مغربي",
      features: [
        "الملفات والزبناء: تتبّع حسب الوجهة ونوع التأشيرة (سياحة، أعمال، دراسة، عمل، تجمع عائلي)",
        "الوثائق، OCR وPDF: قراءة جواز السفر، دمج وضغط وتقسيم ملفات PDF متعددة الصفحات",
        "المحاسبة والفواتير: حساب تلقائي للمبلغ الإجمالي، التسبيقات، الباقي غير المؤدى وطباعة الفواتير",
        "تخطيط المواعيد وواتساب: عرض واضح لمواعيد القنصلية والتذكيرات عبر واتساب",
        "الشركاء وCRM: متابعة المترجمين، الفنادق، الطيران، عمولات الوسطاء وبروتوكول ما بعد الرفض",
        "القيادة والأداء: لوحة تحكم حسب الوجهة، المستحقات ونشاط كل موظف",
      ],
      pillars: [
        {
          title: "تسيير متكامل من الألف إلى الياء",
          description:
            "جمع هوية الزبون، جواز السفر، الوجهة، نوع الفيزا، مراحل الملف والوثائق المرفقة في مكان واحد.",
        },
        {
          title: "عمل سلس حتى بدون إنترنت",
          description:
            "واصل إدخال والاطلاع على الملفات محلياً، ثم زامن البيانات تلقائياً عند عودة الشبكة.",
        },
        {
          title: "تتبع مالي دقيق",
          description:
            "اعرف فوراً المبلغ الإجمالي، التسبيق المدفوع والباقي المستحق مع طباعة فواتير جاهزة.",
        },
        {
          title: "ربح الوقت في تجهيز الجوازات وملفات PDF",
          description:
            "استخرج بيانات الجواز بسرعة، وادمج أو قسّم ملفات PDF ورتّب كل وثيقة داخل ملف الزبون.",
        },
        {
          title: "مواكبة الزبون حتى النهاية",
          description:
            "تتبّع المواعيد، أرسل تذكيرات سريعة على واتساب، وحضّر المقابلات القنصلية.",
        },
      ],
      modulesSectionTitle: "الوحدات الأساسية في VisaPro Maroc",
      modulesSectionSubtitle: "تنظيم شامل لكل مراحل معالجة ملفات التأشيرة.",
      modules: [
        {
          icon: "📁",
          title: "الملفات والزبناء",
          description:
            "تتبع حسب الوجهة ونوع الفيزا (سياحة، أعمال، دراسة، عمل، تجمع عائلي) وحالة التقدم.",
          benefit: "صفر ملفات منسية والوصول للمعلومة في ثوانٍ",
        },
        {
          icon: "🛂",
          title: "الوثائق، OCR وPDF",
          description:
            "قراءة بيانات جواز السفر، دمج وضغط وتقسيم ملفات PDF وترتيبها تلقائياً في ملف الزبون.",
          benefit: "توفير كبير للوقت وملفات مطابقة لمتطلبات القنصليات",
        },
        {
          icon: "💳",
          title: "المحاسبة والفواتير",
          description:
            "حساب تلقائي للإجمالي والتسبيقات والباقي غير المؤدى وطباعة الفواتير.",
          benefit: "تحكم أفضل في السيولة ومستحقات الزبناء",
        },
        {
          icon: "📅",
          title: "تخطيط المواعيد وواتساب",
          description:
            "رؤية واضحة لمواعيد القنصلية وتنبيه المواعيد القريبة وإرسال تذكيرات عبر واتساب.",
          benefit: "تقليل النسيان وتواصل سلس مع الزبناء",
        },
        {
          icon: "🤝",
          title: "الشركاء وCRM",
          description:
            "متابعة المترجمين، الفنادق، الطيران، عمولات الوسطاء ومتابعة الزبناء المحتملين.",
          benefit: "رؤية شاملة للمردودية وكسب ثقة الزبناء",
        },
        {
          icon: "📊",
          title: "القيادة والأداء",
          description:
            "لوحة قيادة تعرض حجم الملفات حسب الوجهة، المستحقات ونشاط كل موظف.",
          benefit: "قرارات سريعة مبنية على أرقام دقيقة",
        },
      ],
      faqs: [
        {
          question: "هل يعمل البرنامج إذا كان الإنترنت ضعيفاً أو منقطعاً؟",
          answer:
            "نعم، VisaPro يحفظ بياناتك محلياً لتواصل العمل بدون توقف ويزامن العمليات عند توفر الاتصال.",
        },
        {
          question: "هل يمكن تتبع الزبناء الذين يدفعون على دفعات؟",
          answer:
            "نعم، يعرض كل ملف المبلغ الإجمالي والتسبيق والباقي مع تصفية خاصة بالملفات غير الخالصة.",
        },
        {
          question:
            "هل يناسب الوكالات التي تعالج وجهات وأنواع تأشيرات متعددة؟",
          answer:
            "نعم، يمكنك تصنيف ومتابعة الملفات حسب كل دولة ونوع الفيزا وحالة الملف وتاريخ الموعد.",
        },
        {
          question: "كيف يتم تعلّم البرنامج من طرف فريق الوكالة؟",
          answer:
            "الواجهة مقسمة بوضوح إلى أقسام (لوحة القيادة، الملفات، المواعيد، المحاسبة، الشركاء، أدوات PDF) ليسهل اعتمادها بسرعة.",
        },
      ],
      ctaFinal: {
        title: "هل أنت مستعد لتنظيم وكالة التأشيرات الخاصة بك؟",
        primaryLabel: "طلب عرض تجريبي مخصص",
        secondaryLabel: "الحصول على عرض يناسب وكالتك",
      },
    },
  },
  {
    id: "parapro-suite",
    name: "ParaPro Maroc",
    brandName: "ParaPro Maroc",
    tagline:
      "Pilotez votre caisse POS, maîtrisez vos dates de péremption, gérez vos commandes WhatsApp et suivez votre trésorerie en temps réel — 100 % hors ligne, rapide et sans abonnement mensuel.",
    description:
      "ParaPro Maroc : Le logiciel de gestion complet pensé pour les parapharmacies au Maroc.",
    category: "Point de Vente",
    price: "Sans abonnement mensuel",
    badge: "100% Hors-Ligne & Maroc",
    primaryCtaLabel: "Demander une démonstration gratuite",
    secondaryCtaLabel: "Tester sur WhatsApp",
    image: "/screenshots/parapro-1.png",
    gallery: [
      "/screenshots/parapro-1.png",
      "/screenshots/parapro-2.png",
      "/screenshots/parapro-3.png",
    ],
    demoUrl: "https://parapro-paralocation-demo.vercel.app/",
    whatsappPhone: "212658204441",
    features: [
      "Tableau de Bord & Pilotage en Temps Réel (CA jour, stock, commandes WhatsApp, crédits & alertes péremption)",
      "Caisse POS Rapide & Remises (code-barres, paiements complets/partiels/crédit & ticket de caisse)",
      "Gestion de Stock, Dépôts & BTI (seuils réapprovisionnement, multi-dépôts & dates courtes < 6 mois)",
      "Facturation, Devis & Bons de Livraison (BL) avec conversion rapide en facture définitive",
      "Commandes Mobiles & Expéditions (WhatsApp, téléphone, livraison jusqu'à l'encaissement final)",
      "Clients, Fournisseurs, Trésorerie, Bilan 10 ans & Admin / Droits utilisateurs",
    ],
    pillars: [
      {
        title: "Zéro coupure, 100 % local",
        description:
          "Votre logiciel fonctionne sans dépendance internet. Même en cas de coupure réseau, votre caisse encaisse et vos données restent sécurisées sur votre poste.",
      },
      {
        title: "Zéro perte sur les dates courtes",
        description:
          "Grâce aux alertes automatiques de péremption (< 6 mois) et à la gestion intelligente des stocks, écoulez vos produits sensibles avant qu'ils ne pèsent sur votre marge.",
      },
      {
        title: "Connecté au terrain & à WhatsApp",
        description:
          "Centralisez les commandes reçues par téléphone ou WhatsApp et relancez vos clients ou crédits en un clic.",
      },
      {
        title: "Rentabilité immédiate",
        description:
          "Pas d'abonnement cloud récurrent qui grève vos charges fixes — vous investissez une seule fois dans un outil professionnel durable.",
      },
    ],
    modulesSectionTitle: "Fonctionnalités Complètes du Logiciel",
    modulesSectionSubtitle:
      "Tous les outils essentiels de votre parapharmacie réunis dans une application rapide et fiable.",
    modules: [
      {
        icon: "📊",
        title: "Tableau de Bord & Pilotage en Temps Réel",
        description:
          "Dès l'ouverture, visualisez la santé de votre parapharmacie en un coup d'œil : chiffre d'affaires du jour et nombre de ventes réalisées, valorisation instantanée du stock au prix de vente, commandes mobiles et WhatsApp en attente de traitement, suivi immédiat des documents non réglés (crédits clients et paiements partiels), et alertes automatiques sur les ruptures de stock et les péremptions proches.",
      },
      {
        icon: "🧾",
        title: "Caisse POS Rapide & Remises",
        description:
          "Encaissement fluide au comptoir avec lecteur code-barres, application rapide de remises par article ou sur le panier global, et gestion des paiements complets, partiels ou à crédit avec impression immédiate du ticket de caisse.",
      },
      {
        icon: "📦",
        title: "Gestion de Stock, Dépôts & BTI",
        description:
          "Suivi précis des quantités disponibles et seuils d'alerte de réapprovisionnement, gestion multi-dépôts et Bons de Transfert Interne (BTI), et contrôle strict des dates de péremption pour réduire les pertes sur les gammes dermocosmétiques, solaires et compléments.",
      },
      {
        icon: "📄",
        title: "Facturation, Devis & Bons de Livraison (BL)",
        description:
          "Création et impression professionnelle de Factures, Devis et Bons de Livraison en quelques secondes, historique complet et recherche instantanée de tous vos documents commerciaux, et conversion rapide d'un devis ou BL en facture définitive.",
      },
      {
        icon: "🚚",
        title: "Commandes Mobiles & Expéditions",
        description:
          "Module dédié pour enregistrer et suivre les commandes à distance (WhatsApp, téléphone, livraison) et suivi des expéditions et livraisons clients jusqu'à l'encaissement final.",
      },
      {
        icon: "👥",
        title: "Clients, Fournisseurs & Règlements",
        description:
          "Base Clients & Règlements (historique d'achats, suivi des soldes débiteurs et encaissement rapide des crédits en cours) et Gestion Fournisseurs (suivi des achats, réceptions de marchandises et règlements laboratoires/grossistes).",
      },
      {
        icon: "🔐",
        title: "Trésorerie, Bilan 10 ans & Sécurité",
        description:
          "Trésorerie & États (suivi clair des entrées, sorties et marges sur la période de votre choix), Bilan sur 10 ans (vision long terme de l'évolution de votre activité pour préparer vos décisions d'investissement), et Admin & Droits (gestion fine des accès utilisateurs : Administrateur, vendeur, caissier pour protéger vos données sensibles).",
      },
    ],
    targetAudienceSection: {
      title: "À qui s'adresse ParaPro Maroc ?",
      items: [
        "Parapharmacies indépendantes souhaitant passer d'une gestion manuelle ou Excel à un outil professionnel rapide.",
        "Parapharmacies à fort volume / multi-postes ayant besoin de contrôler les accès vendeurs, les crédits clients et les expéditions.",
        "Nouvelles ouvertures recherchant une solution complète, prête à l'emploi et compatible même avec les configurations PC existantes.",
      ],
    },
    faqs: [
      {
        question: "Le logiciel fonctionne-t-il si internet coupe ?",
        answer:
          "Oui. ParaPro Maroc est une application desktop locale : votre caisse, vos stocks et vos factures fonctionnent à 100 % sans connexion internet.",
      },
      {
        question: "Puis-je gérer les ventes à crédit et les avances clients ?",
        answer:
          "Oui. Le module Clients & Règlements ainsi que le tableau de bord affichent automatiquement le montant déjà versé et le reste à payer pour chaque ticket ou facture.",
      },
      {
        question:
          "Est-ce que je peux limiter l'accès de mes vendeurs aux chiffres sensibles ?",
        answer:
          "Oui. Grâce au module Admin & Droits, vous définissez précisément ce que chaque utilisateur peut voir ou modifier.",
      },
      {
        question: "Proposez-vous l'installation et la formation ?",
        answer:
          "Oui, nous vous accompagnons lors de l'installation sur votre poste, la configuration de votre imprimante tickets/factures et la prise en main par votre équipe.",
      },
    ],
    ctaFinal: {
      title: "Prêt à moderniser la gestion de votre parapharmacie ?",
      subtitle:
        "Découvrez ParaPro Maroc en conditions réelles lors d'une démonstration personnalisée de 15 minutes et voyez comment gagner du temps dès le premier jour.",
      primaryLabel: "Réserver ma démo gratuite",
      secondaryLabel: "Contacter sur WhatsApp",
    },
    pitchCopy: `Parapharmacies au Maroc : modernisez votre gestion avec ParaPro Maroc ! 💊
✅ Caisse POS rapide, remises, tickets & factures/devis/BL
✅ Alertes péremption (< 6 mois), multi-dépôts & Bons de Transfert Interne (BTI)
✅ Commandes WhatsApp / téléphone & suivi des expéditions jusqu'à l'encaissement
✅ Crédits clients, fournisseurs, trésorerie, bilan 10 ans & droits utilisateurs
✅ 100 % hors ligne & sans abonnement mensuel récurrent
🔗 Testez la démo en action ici : https://parapro-paralocation-demo.vercel.app/
📲 Contact WhatsApp : +212 6 58 20 44 41`,
    ar: {
      name: "ParaPro Maroc — بارابرو المغرب",
      brandName: "ParaPro Maroc",
      tagline:
        "سيّر صندوق البيع POS، راقب تواريخ الصلاحية، أدر طلبات واتساب وتتبّع الخزينة في الوقت الفعلي — 100% بدون إنترنت، سريع وعملي.",
      description:
        "ParaPro Maroc : برنامج التسيير الشامل المصمم لشبه الصيدليات في المغرب.",
      category: "نقاط البيع",
      price: "بدون اشتراك شهري",
      badge: "100% بدون إنترنت ومغربي",
      primaryCtaLabel: "طلب عرض تجريبي مجاني",
      secondaryCtaLabel: "التواصل عبر واتساب",
      features: [
        "لوحة القيادة في الوقت الفعلي (رقم المعاملات اليومي، المخزون، طلبات واتساب، الكريدي وتنبيهات الصلاحية)",
        "صندوق بيع POS سريع وتخفيضات (قارئ الباركود، الدفع الكلي أو الجزئي أو بالكريدي وطباعة الوصل)",
        "إدارة المخزون، المستودعات وBTI (حدود إعادة الطلب وتواريخ الصلاحية القريبة أقل من 6 أشهر)",
        "الفواتير، عروض الأثمان وسندات التسليم (BL) مع التحويل السريع إلى فاتورة نهائية",
        "طلبات الهاتف والتوصيل (واتساب، الهاتف والتوصيل حتى التحصيل النهائي)",
        "الزبناء، الموردون، الخزينة، حصيلة 10 سنوات وصلاحيات المستخدمين",
      ],
      pillars: [
        {
          title: "صفر انقطاع، 100% محلي",
          description:
            "يعمل البرنامج دون الحاجة للإنترنت؛ حتى عند انقطاع الشبكة يستمر الصندوق في البيع وتبقى بياناتك محفوظة بأمان.",
        },
        {
          title: "صفر خسارة في التواريخ القريبة",
          description:
            "بفضل التنبيهات التلقائية لانتهاء الصلاحية (< 6 أشهر)، يمكنك تصريف المنتجات الحساسة قبل انتهاء صلاحيتها.",
        },
        {
          title: "مرتبط بالواقع وبواتساب",
          description:
            "اجمع الطلبات الواردة عبر الهاتف أو واتساب وتابع الزبناء والمستحقات بنقرة واحدة.",
        },
        {
          title: "مردودية فورية",
          description:
            "استثمر في أداة مهنية متينة ومستقرة تساعدك على ضبط الهامش والمخزون يومياً.",
        },
      ],
      modulesSectionTitle: "الوظائف الكاملة للبرنامج",
      modulesSectionSubtitle:
        "جميع أدوات تسيير شبه الصيدلية في تطبيق واحد سريع وموثوق.",
      modules: [
        {
          icon: "📊",
          title: "لوحة القيادة والمتابعة الفورية",
          description:
            "شاهد فور الفتح رقم المعاملات اليومي، قيمة المخزون، طلبات واتساب المعلقة، الكريدي وتنبيهات النفاد والصلاحية.",
        },
        {
          icon: "🧾",
          title: "صندوق بيع POS سريع وتخفيضات",
          description:
            "بيع سلس بقارئ الباركود مع إمكانية التخفيض على المنتج أو السلة والدفع الكلي أو الجزئي أو بالكريدي وطباعة الوصل.",
        },
        {
          icon: "📦",
          title: "إدارة المخزون، المستودعات وBTI",
          description:
            "تتبع دقيق للكميات وتنبيهات إعادة التزويد وتعدد المستودعات ومراقبة تواريخ انتهاء الصلاحية.",
        },
        {
          icon: "📄",
          title: "الفواتير، عروض الأثمان وسندات التسليم",
          description:
            "إنشاء وطباعة الفواتير وعروض الأثمان وBL في ثوانٍ مع إمكانية تحويلها إلى فاتورة نهائية.",
        },
        {
          icon: "🚚",
          title: "الطلبات عن بُعد والتوصيل",
          description:
            "تنظيم ومتابعة الطلبات الواردة عبر واتساب والهاتف وحالة التوصيل حتى التحصيل النهائي.",
        },
        {
          icon: "👥",
          title: "الزبناء، الموردون والأداءات",
          description:
            "قاعدة بيانات الزبناء وتتبع الديون والتحصيل السريع، مع إدارة الموردين والمختبرات.",
        },
        {
          icon: "🔐",
          title: "الخزينة، حصيلة 10 سنوات والصلاحيات",
          description:
            "متابعة المداخيل والمصاريف والهوامش، حصيلة 10 سنوات، وتحديد صلاحيات البائعين والمحاسبين.",
        },
      ],
      targetAudienceSection: {
        title: "لمن صُمم ParaPro Maroc؟",
        items: [
          "شبه الصيدليات المستقلة الراغبة في الانتقال من التسيير اليدوي أو Excel إلى نظام احترافي سريع.",
          "شبه الصيدليات ذات الحجم الكبير أو متعددة الأجهزة التي تحتاج لضبط صلاحيات البائعين والكريدي.",
          "المشاريع الجديدة التي تبحث عن حل متكامل جاهز للعمل ومتوافق مع أجهزة الحاسوب المتوفرة.",
        ],
      },
      faqs: [
        {
          question: "هل يعمل البرنامج إذا انقطع الإنترنت؟",
          answer:
            "نعم، ParaPro Maroc تطبيق سطح مكتب محلي يعمل بنسبة 100% بدون اتصال بالإنترنت.",
        },
        {
          question: "هل يمكن إدارة البيع بالكريدي والتسبيقات؟",
          answer:
            "نعم، تعرض وحدة الزبناء ولوحة القيادة تلقائياً المبلغ المدفوع والباقي على كل وصل أو فاتورة.",
        },
        {
          question:
            "هل يمكن تقييد وصول البائعين للأرقام الحساسة؟",
          answer:
            "نعم، بفضل وحدة الإدارة والصلاحيات يمكنك تحديد ما يمكن لكل مستخدم رؤيته أو تعديله.",
        },
        {
          question: "هل توفرون التثبيت والتكوين؟",
          answer:
            "نعم، نواكبك في التثبيت على حاسوبك وإعداد طابعة الوصولات والفواتير وتدريب فريقك.",
        },
      ],
      ctaFinal: {
        title: "هل أنت مستعد لتحديث تسيير شبه الصيدلية الخاصة بك؟",
        subtitle:
          "اكتشف ParaPro Maroc في عرض توضيحي مخصص لمدة 15 دقيقة.",
        primaryLabel: "احجز عرضك التجريبي المجاني",
        secondaryLabel: "تواصل عبر واتساب",
      },
    },
  },
  {
    id: "paralocation-maroc",
    name: "ParaLocation Maroc",
    brandName: "ParaLocation Maroc",
    tagline:
      "Pilotez votre parc d'équipements médicaux, automatisez vos contrats et suivez votre rentabilité en temps réel, même sans connexion Internet.",
    description:
      "ParaLocation Maroc — Le logiciel de gestion dédié à la location de matériel médical",
    summaryHighlight:
      "Conçu spécialement pour les parapharmacies, les revendeurs d'équipements médicaux et les sociétés de location au Maroc, ParaLocation Maroc remplace les registres papier et les fichiers Excel complexes par une interface moderne, rapide et intuitive. De l'entrée en stock d'un lit médicalisé jusqu'au calcul de son retour sur investissement, gardez le contrôle total sur votre activité.",
    category: "Matériel Médical",
    price: "Licence / Devis",
    badge: "100% Hors-Ligne & Maroc",
    primaryCtaLabel: "Demander une démonstration gratuite",
    secondaryCtaLabel: "Contacter sur WhatsApp",
    image: "/screenshots/paralocation-1.png",
    gallery: [
      "/screenshots/paralocation-1.png",
      "/screenshots/paralocation-2.png",
      "/screenshots/paralocation-3.png",
    ],
    demoUrl: "https://parapro-paralocation-demo.vercel.app/",
    whatsappPhone: "212658204441",
    features: [
      "Gestion Complète du Parc Matériel : catalogue pré-configuré (lits médicalisés, concentrateurs d'oxygène, fauteuils roulants, matelas anti-escarres, tire-laits, etc.), articles personnalisés, état en temps réel (Disponible, En location, En maintenance), lots/références, photos et historique complet",
      "Contrats de Location Automatisés : calcul automatique de la durée et du montant total selon le tarif journalier, génération instantanée et impression d'un contrat officiel prêt à signer (preneur, articles légaux, dépôt de garantie, conditions générales)",
      "Caisse, Facturation & Suivi des Impayés : règlements en Totalité, Partiel (avance/acompte) ou Crédit, calcul automatique du reste à payer par contrat et factures professionnelles personnalisées (logo, coordonnées)",
      "Alertes de Retard & Tableaux de Bord Financiers : détection automatique des équipements non restitués à la date prévue avec numéro du client pour relance rapide, chiffre d'affaires, bénéfice net et ROI par équipement et global",
      "100 % Hors-Ligne & Personnalisable : fonctionnement local sur Windows sans connexion Internet permanente et personnalisation complète de l'en-tête des documents (logo, parapharmacie, adresse, téléphone, email)",
    ],
    pillars: [
      {
        title: "Gestion Complète du Parc Matériel",
        description:
          "Catalogue pré-configuré (lits médicalisés, concentrateurs d'oxygène, fauteuils roulants, matelas anti-escarres, tire-laits, etc.) avec ajout d'articles personnalisés, suivi de l'état en temps réel (Disponible, En location, En maintenance), numéros de lot/références, photos et historique complet des locations par équipement.",
      },
      {
        title: "Contrats de Location Automatisés",
        description:
          "Calcul automatique de la durée et du montant total selon le tarif journalier de l'équipement, avec génération instantanée et impression d'un contrat de location officiel prêt à signer incluant les informations du preneur, les articles légaux, le dépôt de garantie et les conditions générales.",
      },
      {
        title: "Caisse, Facturation & Suivi des Impayés",
        description:
          "Gestion souple des règlements en Totalité, Partiel (avance/acompte) ou Crédit, calcul automatique du reste à payer par contrat et impression de factures professionnelles personnalisées avec votre logo et vos coordonnées.",
      },
      {
        title: "Alertes de Retard & Tableaux de Bord Financiers",
        description:
          "Détection automatique des équipements non restitués à la date prévue avec affichage direct du numéro de téléphone du client pour une relance rapide, ainsi que le calcul dynamique du chiffre d'affaires, du bénéfice net et du ROI (Retour sur Investissement) par équipement et pour l'ensemble de l'entreprise.",
      },
      {
        title: "100 % Hors-Ligne & Personnalisable",
        description:
          "Fonctionne localement sur Windows sans dépendre d'une connexion Internet permanente pour garder vos données sécurisées sur votre poste, avec personnalisation complète de l'en-tête de vos documents (logo, nom de la parapharmacie, adresse, téléphone, email).",
      },
    ],
    modulesSectionTitle: "Fonctionnalités Clés de ParaLocation Maroc",
    modulesSectionSubtitle:
      "De l'entrée en stock d'un lit médicalisé jusqu'au calcul de son retour sur investissement, gardez le contrôle total sur votre activité.",
    modules: [
      {
        icon: "🛏️",
        title: "Gestion Complète du Parc Matériel",
        description:
          "Catalogue pré-configuré (lits médicalisés, concentrateurs d'oxygène, fauteuils roulants, matelas anti-escarres, tire-laits, etc.) avec ajout d'articles personnalisés, suivi de l'état en temps réel (Disponible, En location, En maintenance), gestion des numéros de lot/références, ajout de photos et historique complet des locations par équipement.",
      },
      {
        icon: "📄",
        title: "Contrats de Location Automatisés",
        description:
          "Calcul automatique de la durée et du montant total selon le tarif journalier de l'équipement, et génération instantanée et impression d'un contrat de location officiel prêt à signer (incluant les informations du preneur, les articles légaux, le dépôt de garantie et les conditions générales).",
      },
      {
        icon: "💳",
        title: "Caisse, Facturation & Suivi des Impayés",
        description:
          "Gestion souple des règlements : paiement en Totalité, Partiel (avance/acompte) ou Crédit, avec calcul automatique du reste à payer par contrat et impression de factures professionnelles personnalisées avec votre logo et vos coordonnées.",
      },
      {
        icon: "⏰",
        title: "Alertes de Retard & Tableaux de Bord Financiers",
        description:
          "Détection automatique des équipements non restitués à la date prévue avec affichage direct du numéro de téléphone du client pour une relance rapide, et calcul dynamique du chiffre d'affaires, du bénéfice net et du ROI (Retour sur Investissement) par équipement et pour l'ensemble de l'entreprise.",
      },
      {
        icon: "💻",
        title: "100 % Hors-Ligne & Personnalisable",
        description:
          "Fonctionne localement sur Windows sans dépendre d'une connexion Internet permanente (vos données restent sécurisées sur votre poste) et offre une personnalisation complète de l'en-tête de vos documents (logo, nom de la parapharmacie, adresse, téléphone, email).",
      },
    ],
    faqs: [
      {
        question:
          "Le logiciel fonctionne-t-il sans connexion Internet permanente ?",
        answer:
          "Oui. ParaLocation Maroc fonctionne localement sur Windows sans dépendre d'une connexion Internet permanente, et vos données restent sécurisées sur votre poste.",
      },
      {
        question:
          "Peut-on suivre l'état exact de chaque matériel et son historique ?",
        answer:
          "Oui. Vous disposez d'un catalogue pré-configuré (lits médicalisés, concentrateurs d'oxygène, fauteuils roulants, matelas anti-escarres, tire-laits, etc.), de l'ajout d'articles personnalisés, du suivi en temps réel (Disponible, En location, En maintenance), des lots/références, des photos et de l'historique complet par équipement.",
      },
      {
        question:
          "Comment sont gérés les contrats, les paiements partiels et les retards ?",
        answer:
          "La durée et le montant total sont calculés automatiquement selon le tarif journalier pour imprimer un contrat prêt à signer (preneur, articles légaux, dépôt de garantie, conditions générales). Les règlements peuvent être enregistrés en Totalité, Partiel (avance/acompte) ou Crédit avec calcul automatique du reste à payer, et les retards de restitution affichent directement le numéro du client pour relance.",
      },
      {
        question:
          "Peut-on suivre le ROI et personnaliser les documents imprimés ?",
        answer:
          "Oui. Le tableau de bord calcule dynamiquement le chiffre d'affaires, le bénéfice net et le ROI par équipement et pour l'entreprise, et l'en-tête de vos documents est entièrement personnalisable (logo, nom de la parapharmacie, adresse, téléphone, email).",
      },
    ],
    ctaFinal: {
      title: "Prêt à structurer votre activité de location de matériel médical ?",
      subtitle:
        "Demandez une démonstration personnalisée sur WhatsApp et découvrez ParaLocation Maroc en action.",
      primaryLabel: "Demander une démonstration gratuite",
      secondaryLabel: "Contacter sur WhatsApp",
    },
    pitchCopy: `Parapharmacies & location de matériel médical au Maroc : pilotez votre parc avec ParaLocation Maroc ! 🏥
✅ Parc matériel complet (lits médicalisés, concentrateurs d'oxygène, fauteuils roulants, matelas anti-escarres, tire-laits...) + lots, photos & historique
✅ Contrats de location automatisés (durée, tarif journalier, dépôt de garantie, conditions générales) prêts à imprimer
✅ Caisse, factures personnalisées & suivi des règlements (Totalité, Partiel, Crédit + reste à payer)
✅ Alertes de retard avec téléphone client + calcul dynamique du CA, bénéfice net & ROI
✅ 100 % hors-ligne sur Windows & en-tête de documents personnalisable
🔗 Testez la démo en action ici : https://parapro-paralocation-demo.vercel.app/
📲 Contact WhatsApp : +212 6 58 20 44 41`,
    ar: {
      name: "ParaLocation Maroc — بارا لوكاسيون المغرب",
      brandName: "ParaLocation Maroc",
      tagline:
        "سيّر أسطول المعدات الطبية، وأتمت عقود الكراء وتتبّع الربحية في الوقت الفعلي حتى بدون اتصال بالإنترنت.",
      description:
        "ParaLocation Maroc — البرنامج المتخصص في تسيير كراء المعدات الطبية",
      summaryHighlight:
        "صُمم خصيصاً لشبه الصيدليات وموزعي المعدات الطبية وشركات الكراء في المغرب ليحل محل السجلات الورقية وملفات Excel المعقدة بواجهة عصرية وسريعة؛ من إدخال سرير طبي في المخزون إلى حساب العائد على الاستثمار (ROI).",
      category: "المعدات الطبية",
      price: "ترخيص / عرض سعر",
      badge: "100% بدون إنترنت ومغربي",
      primaryCtaLabel: "طلب عرض تجريبي مجاني",
      secondaryCtaLabel: "التواصل عبر واتساب",
      features: [
        "إدارة شاملة لأسطول المعدات: كتالوج جاهز (أسرة طبية، مولدات الأكسجين، كراسٍ متحركة، مراتب مضادة للتقرح، مضخات الحليب وغيرها)، إضافة مواد مخصصة، تتبع الحالة (متاح، مؤجر، في الصيانة)، أرقام الدفعات والصور والسجل الكامل",
        "عقود كراء مؤتمتة: حساب تلقائي للمدة والمبلغ الإجمالي حسب السعر اليومي، وإصدار وطباعة عقد كراء رسمي جاهز للتوقيع (بيانات المستأجر، البنود القانونية، مبلغ الضمان والشروط العامة)",
        "الصندوق، الفوترة ومتابعة المستحقات: إدارة مرنة للأداء (كلي، جزئي/تسبيق أو كريدي)، حساب تلقائي للباقي وطباعة فواتير احترافية بشعارك ومعطياتك",
        "تنبيهات التأخير ولوحات القيادة المالية: رصد تلقائي للمعدات غير المرجعة في الموعد مع إظهار رقم هاتف الزبون للتذكير السريع، وحساب رقم المعاملات وصافي الربح والعائد على الاستثمار (ROI) لكل معدة وللمنشأة",
        "100% بدون إنترنت وقابل للتخصيص: يعمل محلياً على Windows دون الحاجة لاتصال دائم بالإنترنت مع حفظ البيانات على جهازك، وتخصيص كامل لرأس الوثائق (الشعار، اسم شبه الصيدلية، العنوان، الهاتف، البريد الإلكتروني)",
      ],
      pillars: [
        {
          title: "إدارة شاملة لأسطول المعدات",
          description:
            "كتالوج جاهز (أسرة طبية، مولدات الأكسجين، كراسٍ متحركة، مراتب مضادة للتقرح، مضخات الحليب وغيرها) مع إضافة مواد مخصصة وتتبع الحالة في الوقت الفعلي (متاح، مؤجر، في الصيانة) والدفعات/المراجع والصور وسجل الكراء لكل معدة.",
        },
        {
          title: "عقود كراء مؤتمتة",
          description:
            "حساب تلقائي للمدة والمبلغ الإجمالي حسب السعر اليومي وإصدار وطباعة عقد كراء رسمي جاهز للتوقيع يشمل بيانات المستأجر والبنود القانونية ومبلغ الضمان والشروط العامة.",
        },
        {
          title: "الصندوق، الفوترة ومتابعة المستحقات",
          description:
            "إدارة مرنة للأداء (كلي، جزئي/تسبيق أو كريدي) مع حساب تلقائي للباقي غير المؤدى وطباعة فواتير احترافية بشعارك ومعطياتك.",
        },
        {
          title: "تنبيهات التأخير ولوحات القيادة المالية",
          description:
            "رصد تلقائي للمعدات غير المرجعة في الموعد المحدد مع إظهار رقم هاتف الزبون للتذكير الفوري، وحساب ديناميكي لرقم المعاملات وصافي الربح والعائد على الاستثمار (ROI) لكل معدة وللمنشأة ككل.",
        },
        {
          title: "100% بدون إنترنت وقابل للتخصيص",
          description:
            "يعمل محلياً على Windows دون الاعتماد على اتصال إنترنت دائم مع بقاء بياناتك محفوظة على جهازك، وتخصيص كامل لرأس الوثائق (الشعار، اسم شبه الصيدلية، العنوان، الهاتف، البريد الإلكتروني).",
        },
      ],
      modulesSectionTitle: "الوظائف الأساسية في ParaLocation Maroc",
      modulesSectionSubtitle:
        "من إدخال سرير طبي في المخزون إلى حساب العائد على الاستثمار، تحكم كامل في نشاطك.",
      modules: [
        {
          icon: "🛏️",
          title: "إدارة شاملة لأسطول المعدات",
          description:
            "كتالوج جاهز (أسرة طبية، مولدات الأكسجين، كراسٍ متحركة، مراتب مضادة للتقرح، مضخات الحليب وغيرها)، إضافة مواد مخصصة، تتبع الحالة (متاح، مؤجر، في الصيانة)، أرقام الدفعات/المراجع، الصور والسجل الكامل لكل معدة.",
        },
        {
          icon: "📄",
          title: "عقود كراء مؤتمتة",
          description:
            "حساب تلقائي للمدة والمبلغ الإجمالي حسب السعر اليومي وإصدار وطباعة عقد كراء رسمي جاهز للتوقيع (بيانات المستأجر، البنود القانونية، مبلغ الضمان والشروط العامة).",
        },
        {
          icon: "💳",
          title: "الصندوق، الفوترة ومتابعة المستحقات",
          description:
            "إدارة مرنة للأداء (كلي، جزئي/تسبيق أو كريدي)، حساب تلقائي للباقي وطباعة فواتير احترافية بشعارك ومعطياتك.",
        },
        {
          icon: "⏰",
          title: "تنبيهات التأخير ولوحات القيادة المالية",
          description:
            "رصد تلقائي للمعدات غير المرجعة في الموعد مع إظهار رقم هاتف الزبون للتذكير السريع، وحساب رقم المعاملات وصافي الربح والعائد على الاستثمار (ROI) لكل معدة وللمنشأة.",
        },
        {
          icon: "💻",
          title: "100% بدون إنترنت وقابل للتخصيص",
          description:
            "يعمل محلياً على Windows دون اتصال إنترنت دائم مع حفظ البيانات على جهازك، وتخصيص كامل لرأس الوثائق (الشعار، اسم شبه الصيدلية، العنوان، الهاتف، البريد الإلكتروني).",
        },
      ],
      faqs: [
        {
          question: "هل يعمل البرنامج بدون اتصال إنترنت دائم؟",
          answer:
            "نعم، يعمل ParaLocation Maroc محلياً على Windows دون الحاجة لاتصال إنترنت دائم، وتبقى بياناتك محفوظة على جهازك.",
        },
        {
          question: "هل يمكن تتبع حالة كل معدة وسجل كرائها؟",
          answer:
            "نعم، يتضمن كتالوجاً جاهزاً (أسرة طبية، مولدات الأكسجين، كراسٍ متحركة، مراتب مضادة للتقرح، مضخات الحليب وغيرها) وإضافة مواد مخصصة وتتبّع الحالة (متاح، مؤجر، في الصيانة) والدفعات والصور وسجل الكراء.",
        },
        {
          question: "كيف تُدار العقود والأداءات الجزئية والتأخيرات؟",
          answer:
            "يُحسب المبلغ والمدة تلقائياً حسب السعر اليومي لطباعة عقد جاهز للتوقيع، ويمكن تسجيل الأداء كلياً أو جزئياً أو كريدي مع حساب الباقي وإظهار رقم الزبون عند التأخر.",
        },
        {
          question: "هل يمكن تتبع العائد على الاستثمار وتخصيص الوثائق؟",
          answer:
            "نعم، يعرض البرنامج رقم المعاملات وصافي الربح وROI لكل معدة وللمنشأة، ويتيح تخصيص رأس الوثائق بالكامل (الشعار، اسم شبه الصيدلية، العنوان، الهاتف، البريد الإلكتروني).",
        },
      ],
      ctaFinal: {
        title: "هل أنت مستعد لتنظيم نشاط كراء المعدات الطبية؟",
        subtitle:
          "اطلب عرضاً توضيحياً مخصصاً عبر واتساب واكتشف ParaLocation Maroc.",
        primaryLabel: "طلب عرض تجريبي مجاني",
        secondaryLabel: "تواصل عبر واتساب",
      },
    },
  },
];
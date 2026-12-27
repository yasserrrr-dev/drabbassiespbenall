/* =====================================================================
   Toutes les informations du cabinet sont ici : téléphone, liens,
   textes en français et en arabe. Modifiez ce fichier pour mettre
   à jour le site facilement.
   ===================================================================== */

export type Lang = "fr" | "ar";

export const CLINIC = {
  fullName: "Cabinet dentaire docteur ABBASSI EPS BENALI",
  shortName: "Dr ABBASSI EPS BENALI",
  phoneDisplay: "0552 32 74 45",
  phoneTel: "+213552327445",
  whatsapp: "213552327445",
  facebook:
    "https://www.facebook.com/profile.php?id=100062984423970&mibextid=ZbWKwL",
  // Texte recherché sur Google Maps (vous pouvez le remplacer par l'adresse exacte)
  mapQuery: "Cabinet dentaire docteur ABBASSI EPS BENALI, Algérie",
  addressFr: "Rue Kritli Mokhtar, Soumâa, Blida",
  addressAr: "شارع كريتلي مختار، الصومعة، البليدة",
};

export const waLink = (text: string) =>
  `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(text)}`;

export const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  CLINIC.mapQuery
)}&output=embed`;

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  CLINIC.mapQuery
)}`;

const fr = {
  htmlLang: "fr",
  dir: "ltr" as "ltr" | "rtl",
  pageTitle: "Cabinet dentaire docteur ABBASSI EPS BENALI | Soins dentaires",
  langSwitch: "عربي",
  brandTop: "Cabinet dentaire",
  brandName: "Dr ABBASSI EPS BENALI",
  nav: {
    home: "Accueil",
    about: "Le cabinet",
    services: "Soins",
    gallery: "Galerie",
    contact: "Contact",
    call: "Appeler",
    menu: "Menu",
  },
  hero: {
    badge: "Cabinet dentaire · Sur rendez-vous",
    title1: "Votre sourire",
    title2: "est entre de bonnes mains",
    sub: "Bienvenue au cabinet dentaire du docteur ABBASSI EPS BENALI. Des soins dentaires de qualité, dans un cadre propre, moderne et rassurant, pour toute la famille.",
    ctaCall: "Appeler maintenant",
    ctaWa: "WhatsApp",
    chips: [
      "Soins de qualité",
      "Hygiène rigoureuse",
      "Accueil bienveillant",
      "Pour toute la famille",
    ],
    float1: "Hygiène & stérilisation",
    float1b: "Votre sécurité d'abord",
    float2: "Prendre rendez-vous",
    scroll: "Défiler",
  },
  marquee: [
    "Soins dentaires",
    "Détartrage",
    "Blanchiment",
    "Orthodontie",
    "Prothèses",
    "Pédodontie",
    "Chirurgie dentaire",
    "Sourire éclatant",
  ],
  about: {
    tag: "À propos",
    title: "Un cabinet dentaire à l'écoute de vos besoins",
    p1: "Le cabinet dentaire du docteur ABBASSI EPS BENALI vous accueille dans un environnement propre, calme et chaleureux. Notre priorité : votre confort, votre sécurité et la santé durable de votre sourire.",
    p2: "De la simple consultation aux soins plus complexes, chaque patient bénéficie d'une écoute attentive, d'explications claires et d'un suivi personnalisé.",
    points: [
      "Accueil chaleureux et à l'écoute",
      "Hygiène et stérilisation rigoureuses",
      "Explications claires avant chaque soin",
      "Soins pour les enfants et les adultes",
    ],
    badge: "Votre confort,",
    badge2: "notre priorité",
    cta: "Prendre rendez-vous",
  },
  services: {
    tag: "Nos soins",
    title: "Des soins complets pour un sourire en bonne santé",
    sub: "Une prise en charge globale, du simple contrôle aux soins esthétiques, avec douceur et précision.",
    items: [
      {
        t: "Consultation & diagnostic",
        d: "Examen complet de votre bouche et conseils personnalisés pour un plan de soins adapté.",
      },
      {
        t: "Soins des caries",
        d: "Traitement des caries et soins conservateurs pour sauver et protéger vos dents.",
      },
      {
        t: "Détartrage & hygiène",
        d: "Nettoyage professionnel pour des gencives saines et une haleine fraîche.",
      },
      {
        t: "Blanchiment & esthétique",
        d: "Retrouvez un sourire éclatant grâce à des soins esthétiques doux et efficaces.",
      },
      {
        t: "Prothèses dentaires",
        d: "Couronnes, bridges et prothèses pour retrouver fonction et esthétique.",
      },
      {
        t: "Orthodontie",
        d: "Alignement des dents pour les enfants, les adolescents et les adultes.",
      },
      {
        t: "Chirurgie dentaire",
        d: "Extractions et petite chirurgie réalisées avec douceur et précaution.",
      },
      {
        t: "Dentisterie enfants",
        d: "Une approche douce pour que les plus petits n'aient plus peur du dentiste.",
      },
    ],
    more: "Réserver ce soin",
  },
  steps: {
    tag: "Simple et rapide",
    title: "Votre visite en 3 étapes",
    items: [
      {
        t: "Prenez rendez-vous",
        d: "Appelez-nous ou écrivez-nous sur WhatsApp pour fixer le moment qui vous convient.",
      },
      {
        t: "Consultation",
        d: "Examen, diagnostic et explication claire de votre plan de soins.",
      },
      {
        t: "Soins & suivi",
        d: "Des soins tout en douceur et un suivi pour garder votre sourire en bonne santé.",
      },
    ],
  },
  gallery: {
    tag: "Galerie",
    title: "L'univers des soins dentaires",
    sub: "Un aperçu d'un cadre propre, moderne et rassurant.",
    captions: [
      "Salle de soins",
      "Équipement",
      "Instruments",
      "Consultation",
      "Fauteuil dentaire",
      "Prévention",
      "Confort du patient",
    ],
    close: "Fermer",
    prev: "Précédent",
    next: "Suivant",
  },
  faq: {
    tag: "FAQ",
    title: "Vos questions, nos réponses",
    sub: "Quelques conseils utiles pour prendre soin de vos dents.",
    items: [
      {
        q: "Comment prendre rendez-vous ?",
        a: "Par téléphone au 0552 32 74 45 ou via WhatsApp. Vous pouvez aussi nous écrire sur notre page Facebook.",
      },
      {
        q: "À quelle fréquence consulter son dentiste ?",
        a: "En général, un contrôle tous les 6 mois permet de dépister tôt les problèmes et d'éviter des soins lourds.",
      },
      {
        q: "Que faire en cas de douleur dentaire ?",
        a: "Ne tardez pas : contactez le cabinet par téléphone afin d'être orienté(e) et de recevoir un rendez-vous au plus vite.",
      },
      {
        q: "Comment bien entretenir ses dents ?",
        a: "Brossez-vous les dents 2 fois par jour pendant 2 minutes, utilisez le fil dentaire chaque jour, limitez les sucres et faites des contrôles réguliers.",
      },
      {
        q: "Les soins sont-ils douloureux ?",
        a: "Nous privilégions des soins tout en douceur et nous expliquons chaque étape pour que vous soyez détendu(e).",
      },
    ],
  },
  cta: {
    title: "Prenez rendez-vous dès aujourd'hui",
    sub: "Un sourire en bonne santé commence par une consultation. Appelez-nous ou écrivez-nous sur WhatsApp.",
  },
  contact: {
    tag: "Contact",
    title: "Contactez-nous",
    sub: "Une question ? Un rendez-vous ? Appelez-nous ou écrivez-nous, c'est simple et rapide.",
    phone: "Téléphone",
    phoneSub: "Appelez-nous directement",
    wa: "WhatsApp",
    waSub: "Écrivez-nous maintenant",
    fb: "Facebook",
    fbSub: "Suivez notre page",
    addr: "Adresse",
    addrSub: "Rue Kritli Mokhtar, Soumâa, Blida",
    hours: "Horaires",
    hoursSub: "Sur rendez-vous — contactez-nous",
    formTitle: "Demande de rendez-vous",
    name: "Votre nom",
    phoneField: "Votre téléphone",
    message: "Votre message",
    send: "Envoyer via WhatsApp",
    mapBtn: "Ouvrir l'itinéraire",
    mapTitle: "Carte du cabinet",
    waHello:
      "Bonjour, je souhaite prendre rendez-vous au cabinet dentaire du docteur ABBASSI EPS BENALI.",
    waName: "Nom",
    waPhone: "Téléphone",
    waMsg: "Message",
  },
  footer: {
    desc: "Des soins dentaires de qualité, dans un cadre propre et rassurant. Prenez rendez-vous par téléphone ou WhatsApp.",
    links: "Navigation",
    contact: "Contact",
    follow: "Suivez-nous",
    rights: "Tous droits réservés.",
    top: "Haut de page",
  },
  floating: {
    call: "Appeler",
    wa: "WhatsApp",
    fb: "Facebook",
    top: "Retour en haut",
  },
  waDefault:
    "Bonjour, je souhaite prendre rendez-vous au cabinet dentaire du docteur ABBASSI EPS BENALI.",
};

const ar: typeof fr = {
  htmlLang: "ar",
  dir: "rtl",
  pageTitle: "عيادة طب الأسنان الدكتورة عباسي زوجة بن علي | Cabinet dentaire ABBASSI EPS BENALI",
  langSwitch: "Français",
  brandTop: "عيادة طب الأسنان",
  brandName: "Dr ABBASSI EPS BENALI",
  nav: {
    home: "الرئيسية",
    about: "العيادة",
    services: "العلاجات",
    gallery: "المعرض",
    contact: "اتصل بنا",
    call: "اتصل",
    menu: "القائمة",
  },
  hero: {
    badge: "عيادة طب الأسنان · بالموعد",
    title1: "ابتسامتك",
    title2: "بين أيادٍ أمينة",
    sub: "مرحبًا بكم في عيادة طب الأسنان للدكتورة عباسي زوجة بن علي. علاجات أسنان بجودة عالية في محيط نظيف وحديث ومريح، لكل أفراد العائلة.",
    ctaCall: "اتصل الآن",
    ctaWa: "واتساب",
    chips: ["جودة في العلاج", "نظافة صارمة", "استقبال لطيف", "لكل العائلة"],
    float1: "نظافة وتعقيم",
    float1b: "سلامتك أولًا",
    float2: "احجز موعدك",
    scroll: "انزل",
  },
  marquee: [
    "علاج الأسنان",
    "تنظيف الجير",
    "تبييض الأسنان",
    "تقويم الأسنان",
    "تركيبات الأسنان",
    "أسنان الأطفال",
    "جراحة الأسنان",
    "ابتسامة مشرقة",
  ],
  about: {
    tag: "نبذة عنا",
    title: "عيادة أسنان تصغي لاحتياجاتك",
    p1: "تستقبلكم عيادة طب الأسنان للدكتورة عباسي زوجة بن علي في محيط نظيف وهادئ ودافئ. أولويتنا: راحتك وسلامتك وصحة ابتسامتك على المدى الطويل.",
    p2: "من الفحص البسيط إلى العلاجات الأكثر تعقيدًا، يحظى كل مريض بالإصغاء والشرح الواضح والمتابعة الشخصية.",
    points: [
      "استقبال دافئ وإصغاء جيد",
      "نظافة وتعقيم صارمان",
      "شرح واضح قبل كل علاج",
      "علاجات للأطفال والكبار",
    ],
    badge: "راحتك",
    badge2: "هي أولويتنا",
    cta: "احجز موعدك",
  },
  services: {
    tag: "علاجاتنا",
    title: "علاجات متكاملة لابتسامة صحية",
    sub: "رعاية شاملة من الفحص البسيط إلى العلاجات التجميلية، بلطف ودقة.",
    items: [
      {
        t: "الفحص والتشخيص",
        d: "فحص شامل للفم والأسنان ونصائح شخصية لوضع خطة علاج مناسبة.",
      },
      {
        t: "علاج التسوس",
        d: "علاج التسوس والعلاجات التحفظية للحفاظ على أسنانك وحمايتها.",
      },
      {
        t: "تنظيف الجير والنظافة",
        d: "تنظيف احترافي للحصول على لثة سليمة ونفس منعش.",
      },
      {
        t: "تبييض وتجميل الأسنان",
        d: "استعد ابتسامة مشرقة مع علاجات تجميلية لطيفة وفعالة.",
      },
      {
        t: "تركيبات الأسنان",
        d: "تيجان وجسور وأطقم لاستعادة الوظيفة والمظهر الجميل.",
      },
      {
        t: "تقويم الأسنان",
        d: "تصحيح اصطفاف الأسنان للأطفال والمراهقين والبالغين.",
      },
      {
        t: "جراحة الأسنان",
        d: "قلع الأسنان والجراحات الصغيرة بلطف وعناية.",
      },
      {
        t: "أسنان الأطفال",
        d: "أسلوب لطيف يجعل الصغار لا يخافون من طبيب الأسنان.",
      },
    ],
    more: "احجز هذا العلاج",
  },
  steps: {
    tag: "بسيط وسريع",
    title: "زيارتك في 3 خطوات",
    items: [
      {
        t: "احجز موعدك",
        d: "اتصل بنا أو راسلنا على واتساب لتحديد الوقت المناسب لك.",
      },
      {
        t: "الفحص",
        d: "فحص وتشخيص وشرح واضح لخطة العلاج.",
      },
      {
        t: "العلاج والمتابعة",
        d: "علاج بلطف ومتابعة للحفاظ على ابتسامتك سليمة.",
      },
    ],
  },
  gallery: {
    tag: "المعرض",
    title: "عالم علاج الأسنان",
    sub: "لمحة عن محيط نظيف وحديث ومريح.",
    captions: [
      "غرفة العلاج",
      "التجهيزات",
      "الأدوات",
      "الفحص",
      "كرسي الأسنان",
      "الوقاية",
      "راحة المريض",
    ],
    close: "إغلاق",
    prev: "السابق",
    next: "التالي",
  },
  faq: {
    tag: "أسئلة شائعة",
    title: "أسئلتكم وأجوبتنا",
    sub: "بعض النصائح المفيدة للعناية بأسنانك.",
    items: [
      {
        q: "كيف أحجز موعدًا؟",
        a: "عبر الهاتف على الرقم 0552 32 74 45 أو عبر واتساب. يمكنك أيضًا مراسلتنا على صفحة فيسبوك.",
      },
      {
        q: "كل كم من الوقت يجب زيارة طبيب الأسنان؟",
        a: "عمومًا، فحص كل 6 أشهر يساعد على اكتشاف المشاكل مبكرًا وتجنب العلاجات الثقيلة.",
      },
      {
        q: "ماذا أفعل عند ألم الأسنان؟",
        a: "لا تتأخر: اتصل بالعيادة هاتفيًا ليتم توجيهك وإعطاؤك موعدًا في أقرب وقت.",
      },
      {
        q: "كيف أعتني بأسناني جيدًا؟",
        a: "نظّف أسنانك مرتين يوميًا لمدة دقيقتين، واستعمل خيط الأسنان كل يوم، وقلّل السكريات، وقم بفحوصات دورية.",
      },
      {
        q: "هل العلاجات مؤلمة؟",
        a: "نفضّل العلاج بلطف ونشرح كل خطوة حتى تكون مرتاحًا.",
      },
    ],
  },
  cta: {
    title: "احجز موعدك اليوم",
    sub: "الابتسامة الصحية تبدأ بفحص. اتصل بنا أو راسلنا على واتساب.",
  },
  contact: {
    tag: "تواصل",
    title: "اتصل بنا",
    sub: "سؤال؟ موعد؟ اتصل بنا أو راسلنا، الأمر سهل وسريع.",
    phone: "الهاتف",
    phoneSub: "اتصل بنا مباشرة",
    wa: "واتساب",
    waSub: "راسلنا الآن",
    fb: "فيسبوك",
    fbSub: "تابع صفحتنا",
    addr: "العنوان",
    addrSub: "شارع كريتلي مختار، الصومعة، البليدة",
    hours: "المواعيد",
    hoursSub: "بالموعد — اتصل بنا",
    formTitle: "طلب موعد",
    name: "الاسم",
    phoneField: "رقم الهاتف",
    message: "رسالتك",
    send: "إرسال عبر واتساب",
    mapBtn: "فتح الاتجاهات",
    mapTitle: "خريطة العيادة",
    waHello:
      "السلام عليكم، أريد حجز موعد في عيادة طب الأسنان للدكتورة عباسي زوجة بن علي.",
    waName: "الاسم",
    waPhone: "الهاتف",
    waMsg: "الرسالة",
  },
  footer: {
    desc: "علاجات أسنان بجودة عالية في محيط نظيف ومريح. احجز موعدك عبر الهاتف أو واتساب.",
    links: "التنقل",
    contact: "التواصل",
    follow: "تابعنا",
    rights: "جميع الحقوق محفوظة.",
    top: "أعلى الصفحة",
  },
  floating: {
    call: "اتصل",
    wa: "واتساب",
    fb: "فيسبوك",
    top: "العودة للأعلى",
  },
  waDefault:
    "السلام عليكم، أريد حجز موعد في عيادة طب الأسنان للدكتورة عباسي زوجة بن علي.",
};

export const dict = { fr, ar };
export type Dict = typeof fr;

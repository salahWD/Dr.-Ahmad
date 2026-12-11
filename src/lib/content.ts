export type Locale = "ar" | "en";
type Translated<T> = Record<Locale, T>;

export const practice = {
  /** Full professional name, used in page titles, messages and structured data. */
  name: { ar: "المعالج الفيزيائي أحمد بخاش", en: "PT. Ahmad Bakhach" },
  /** Name beside the logo, with `specialty` underneath. */
  brand: { ar: "أحمد بخاش", en: "PT. Ahmad Bakhach" },
  person: { ar: "أحمد بخاش", en: "Ahmad Bakhach" },
  specialty: { ar: "معالج فيزيائي", en: "Physiotherapist" },
  city: { ar: "طرابلس، لبنان", en: "Tripoli, Lebanon" },
  phone: process.env.PRACTICE_PHONE?.trim() || "+96176494836",
  whatsapp: process.env.PRACTICE_WHATSAPP?.replace(/\D/g, "") || "96176494836",
  siteUrl: process.env.SITE_URL?.trim(),
  approved: process.env.SITE_INDEXABLE === "true",
};

/** Lebanese numbers as written locally, e.g. +96176494836 → "76 494 836". */
export function displayPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  const local = digits.startsWith("961") ? digits.slice(3) : digits;
  if (local.length === 8) return `${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5)}`;
  if (local.length === 7) return `${local.slice(0, 1)} ${local.slice(1, 4)} ${local.slice(4)}`;
  return phone;
}

type ServiceDetail = {
  title: string;
  summary: string;
  intro: string;
  assessment: string;
  preparation: string;
  question: string;
  answer: string;
};

export const conditions = [
  {
    slug: "back-neck-pain",
    copy: {
      ar: {
        title: "آلام الظهر والرقبة",
        preparation:
          "فكّر في وضعية أو حركة تزعجك خلال اليوم، وأحضر أي تقارير متوفرة لديك.",
        question: "هل يمكنني التحدّث عن وضعية عملي؟",
        answer: "نعم. صف كيف تجلس أو تقف أثناء العمل ومتى يبدأ الانزعاج.",
        summary: "عندما يصعب عليك الجلوس أو الالتفات أو إنجاز مهامك اليومية.",
        intro:
          "قد تلاحظ ألم الظهر أو الرقبة عند الجلوس طويلاً، أو عند رفع شيء، أو حين تستدير. هذه التفاصيل تساعد على فهم ما يحدّ من حركتك.",
        assessment:
          "ناقش متى تشعر بالألم والحركات التي تجدها صعبة، واختر نشاطاً يومياً ترغب في العودة إليه. تساعد هذه المعلومات على تحديد ما ينبغي تقييمه والاتفاق على الخطوة التالية.",
      },
      en: {
        title: "Back and neck pain",
        preparation:
          "Think of a position or movement that bothers you during the day. Bring relevant reports if you have them.",
        question: "Can we discuss my desk setup?",
        answer:
          "Yes. Describe how you sit or stand at work and when you start to feel uncomfortable.",
        summary:
          "When sitting, turning, or getting through the day feels harder.",
        intro:
          "Back or neck pain may be more noticeable after sitting, lifting, or turning. The details of when you feel it can help clarify what is limiting your movement.",
        assessment:
          "Talk about when you notice pain, what feels difficult, and one everyday activity you want to get back to. These details help guide the assessment and next steps.",
      },
    },
  },
  {
    slug: "sports-rehabilitation",
    copy: {
      ar: {
        title: "التأهيل بعد إصابة رياضية",
        preparation:
          "دوّن النشاط الذي تودّ العودة إليه وأحضر أي تقرير يتعلّق بالإصابة.",
        question: "هل يجب أن أكون رياضياً محترفاً؟",
        answer:
          "يمكنك مناقشة نشاط تمارسه للمتعة أيضاً، مثل المشي أو الجري أو اللعب مع الأصدقاء.",
        summary: "تقييم الحركة التي تحتاجها للعودة إلى نشاطك أو رياضتك.",
        intro:
          "العودة إلى الجري تختلف عن العودة إلى مباراة أو حصة تدريب. يبدأ التقييم بفهم الإصابة، ومتطلبات رياضتك، وما تستطيع فعله حالياً.",
        assessment:
          "حضّر وصفاً لما حصل وأي تقارير متوفرة. ناقش الحركات التي ترغب في استعادتها والطريقة المناسبة لمراجعة تقدّمك قبل زيادة الحمل.",
      },
      en: {
        title: "Rehabilitation after a sports injury",
        preparation:
          "Note the activity you want to return to and bring any reports about the injury.",
        question: "Can I discuss a recreational sport?",
        answer:
          "Yes. A weekend run, a walk, or a match with friends can all be starting points for discussing your goals.",
        summary: "Assess the movement you need for your sport or activity.",
        intro:
          "Returning to running is different from returning to a match or a training session. The assessment begins with your injury, the demands of your sport, and what you can do today.",
        assessment:
          "Bring any available reports and be ready to describe what happened. Discuss which movements matter most to you and how to review your progress as activity increases.",
      },
    },
  },
  {
    slug: "post-surgery-rehabilitation",
    copy: {
      ar: {
        title: "التأهيل بعد الجراحة",
        preparation:
          "أحضر تعليمات الخروج وأي ملاحظات من الجرّاح حول الحركات المسموح بها.",
        question: "هل نراجع تعليمات الجرّاح في الزيارة؟",
        answer:
          "نعم. نقرأها معاً ونحدّد الأسئلة التي تحتاج إلى توضيح من الجرّاح.",
        summary: "خطوات تأهيل تراعي تعليمات الجرّاح ومرحلة التعافي.",
        intro:
          "تختلف الحركة المسموح بها بحسب العملية ومرحلة التعافي. تساعد تعليمات الجرّاح على تحديد ما يمكن تقييمه وأي احتياطات ينبغي مراعاتها.",
        assessment:
          "أحضر تعليمات الخروج وأي تقارير لديك. ناقش الأنشطة التي تحتاجها في حياتك اليومية وأي قيود حدّدها الجرّاح.",
      },
      en: {
        title: "Rehabilitation after surgery",
        preparation:
          "Bring your discharge instructions and any movement restrictions from your surgeon.",
        question: "Can we go through my surgeon’s instructions?",
        answer:
          "Yes. We can read them together and identify anything that needs clarification from your surgical team.",
        summary:
          "Plan the next steps with your surgeon’s instructions in mind.",
        intro:
          "Movement restrictions depend on your operation and stage of recovery. Your surgeon’s instructions help guide what can be assessed and which precautions are needed.",
        assessment:
          "Bring discharge instructions or reports you already have. Talk about the activities you need in daily life and any restrictions your surgeon has set.",
      },
    },
  },
] satisfies { slug: string; copy: Translated<ServiceDetail> }[];

/** Services seeded into a new database. The live list is edited in the dashboard. */
export const treatments = [
  {
    slug: "physiotherapy",
    icon: "activity",
    en: [
      "Physiotherapy session",
      "A one-to-one session at the clinic in Tripoli, at home or at Majd Riadi Gym: a full assessment, hands-on treatment and an exercise plan.",
    ],
    ar: [
      "جلسة علاج فيزيائي",
      "جلسة فردية في العيادة في طرابلس أو في المنزل أو في نادي مجد الرياضي: تقييم شامل وعلاج يدوي وبرنامج تمارين.",
    ],
  },
  {
    slug: "sports-injury-rehabilitation",
    icon: "dumbbell",
    en: [
      "Sports injury rehabilitation",
      "Sport-specific conditioning, injury prevention and a staged return to play.",
    ],
    ar: [
      "تأهيل الإصابات الرياضية",
      "تمارين خاصة برياضتك، ووقاية من الإصابات، وعودة متدرّجة إلى اللعب.",
    ],
  },
  {
    slug: "fracture-surgery-rehabilitation",
    icon: "bone",
    en: [
      "Rehabilitation after fractures and surgery",
      "From the first phase of recovery back to everyday activity, following your surgeon’s instructions.",
    ],
    ar: [
      "التأهيل بعد الكسور والجراحة",
      "من المرحلة الأولى للتعافي حتى العودة إلى نشاطك اليومي، مع مراعاة تعليمات الجرّاح.",
    ],
  },
  {
    slug: "neurological-rehabilitation",
    icon: "brain",
    en: [
      "Neurological rehabilitation",
      "Rehabilitation for brain injuries and neurological conditions, built around daily tasks.",
    ],
    ar: [
      "التأهيل العصبي",
      "تأهيل إصابات الدماغ والحالات العصبية بما يساعدك على أداء مهامك اليومية.",
    ],
  },
  {
    slug: "dry-needling",
    icon: "syringe",
    en: [
      "Dry needling",
      "Ask Ahmad whether dry needling suits your condition and care plan.",
    ],
    ar: [
      "العلاج بالإبر الجافة",
      "ناقش مع المعالج أحمد العلاج بالإبر الجافة ومدى ملاءمته لخطة علاجك.",
    ],
  },
  {
    slug: "hijama",
    icon: "droplet",
    en: [
      "Hijama",
      "Ask about wet cupping, what a visit involves and what to consider beforehand.",
    ],
    ar: [
      "الحجامة",
      "تعرّف إلى الحجامة الرطبة وما تتضمنه الزيارة وما ينبغي مناقشته قبلها.",
    ],
  },
];

/** Education and courses from Ahmad's CV, plus the FIFA diploma. */
export const credentials = [
  {
    icon: "graduation",
    issuer: { en: "Antonine University", ar: "الجامعة الأنطونية" },
    detail: { en: "Diploma in Physiotherapy · 2022–2026", ar: "دبلوم في العلاج الفيزيائي · ٢٠٢٢–٢٠٢٦" },
  },
  {
    icon: "trophy",
    issuer: { en: "FIFA", ar: "FIFA" },
    detail: { en: "Diploma in Football Medicine", ar: "دبلوم في طب كرة القدم" },
  },
  {
    icon: "award",
    issuer: { en: "Performex", ar: "Performex" },
    detail: { en: "Advanced Post-Rehab course · 2025", ar: "دورة التأهيل المتقدّم بعد الإصابة · ٢٠٢٥" },
  },
  {
    icon: "book",
    issuer: { en: "R2P", ar: "R2P" },
    detail: {
      en: "Shoulder pain · Lower-body muscle and tendon injuries",
      ar: "آلام الكتف · إصابات عضلات وأوتار الطرف السفلي",
    },
  },
] as const;

export const stats = [
  { value: "+30", en: "Private patients", ar: "مريضاً في الجلسات الخاصة" },
  { value: "6", en: "Clinical internships", ar: "تدريبات سريرية" },
  { value: "5", en: "Hospitals and centres", ar: "مستشفيات ومراكز" },
  { value: "4", en: "Specialist courses", ar: "دورات تخصصية" },
];

type Role = { place: string; role: string; points: string[] };

/** Clinical training and work, newest first, from Ahmad's CV. */
export const experience: Translated<Role>[] = [
  {
    en: {
      place: "Majd Riadi Gym, Tripoli",
      role: "Physiotherapist for athletes",
      points: [
        "Sport-specific conditioning, injury prevention and return-to-play protocols with athletes.",
        "Movement screens for gym members to spot biomechanical problems and lower the risk of injury in high-intensity training.",
      ],
    },
    ar: {
      place: "نادي مجد الرياضي، طرابلس",
      role: "معالج فيزيائي للرياضيين",
      points: [
        "برامج تأهيل بدني خاصة بكل رياضة، والوقاية من الإصابات، وبروتوكولات العودة إلى اللعب مع الرياضيين.",
        "فحص الحركة لأعضاء النادي لاكتشاف الخلل في الميكانيكا الحيوية والحدّ من خطر الإصابة في التمارين عالية الشدّة.",
      ],
    },
  },
  {
    en: {
      place: "Private sessions",
      role: "Clinic and home visits",
      points: [
        "Independently managed more than 30 private patients with tailored, home-based physiotherapy and rehabilitation programmes.",
      ],
    },
    ar: {
      place: "الجلسات الخاصة",
      role: "في العيادة وفي المنزل",
      points: [
        "متابعة أكثر من ٣٠ مريضاً بشكل مستقل، مع برامج علاج فيزيائي وتأهيل منزلية مصمّمة لكل حالة.",
      ],
    },
  },
  {
    en: {
      place: "Islamic Hospital",
      role: "Internship 6",
      points: [
        "Sports and post-traumatic rehabilitation.",
        "Full patient assessments and rehabilitation protocols.",
      ],
    },
    ar: {
      place: "المستشفى الإسلامي",
      role: "التدريب السادس",
      points: [
        "التأهيل الرياضي والتأهيل بعد الإصابات.",
        "تقييم شامل للمرضى ووضع بروتوكولات التأهيل.",
      ],
    },
  },
  {
    en: {
      place: "Khair Ummah Association",
      role: "Internship 5",
      points: ["Physiotherapy for neurological conditions and brain injuries."],
    },
    ar: {
      place: "جمعية خير أمّة",
      role: "التدريب الخامس",
      points: ["علاج فيزيائي للحالات العصبية وإصابات الدماغ."],
    },
  },
  {
    en: {
      place: "Al-Nini Hospital",
      role: "Internship 4",
      points: [
        "Fractures and sports injuries under specialist supervision, from the start of the rehabilitation phase, with hands-on use of rehabilitation equipment.",
      ],
    },
    ar: {
      place: "مستشفى النيني",
      role: "التدريب الرابع",
      points: [
        "الكسور والإصابات الرياضية تحت إشراف أخصائيين، من بداية مرحلة التأهيل، مع التدرّب على أجهزة تأهيل متنوّعة.",
      ],
    },
  },
  {
    en: {
      place: "Al-Zahraa Hospital",
      role: "Internship 3",
      points: ["Physiotherapy for more than 10 patients with a range of conditions."],
    },
    ar: {
      place: "مستشفى الزهراء",
      role: "التدريب الثالث",
      points: ["علاج فيزيائي لأكثر من ١٠ مرضى بحالات مختلفة."],
    },
  },
  {
    en: {
      place: "Al-Rahma Hospital",
      role: "Student physiotherapist · Internships 1 and 2",
      points: [
        "A year in neurological rehabilitation under specialist supervision, helping design and guide patients’ exercise programmes.",
        "Three to four months in sports injury rehabilitation.",
        "Intensive-care training in cardiac and pulmonary rehabilitation and nursing care.",
      ],
    },
    ar: {
      place: "مستشفى الرحمة",
      role: "معالج فيزيائي متدرّب · التدريب الأول والثاني",
      points: [
        "سنة في التأهيل العصبي تحت إشراف أخصائيين، مع المشاركة في تصميم برامج تمارين المرضى ومتابعتهم.",
        "ثلاثة إلى أربعة أشهر في تأهيل الإصابات الرياضية.",
        "تدريب في العناية المركّزة على تأهيل أمراض القلب والرئة والرعاية التمريضية.",
      ],
    },
  },
];

export const values = [
  {
    ar: { title: "الأمانة", description: "أتحمّل مسؤولية ما أقدّمه لك. قبل أن نبدأ، أوضّح لك ما يشمله العلاج وأقترح فقط ما أملك المعرفة والخبرة لتقديمه." },
    en: { title: "Trust and accountability", description: "I take responsibility for the care I offer. Before we start, I explain what the treatment involves and recommend only work I’m trained to do." },
    quote: "مَنْ تَطَبَّبَ وَلَمْ يُعْلَمْ مِنْهُ طِبٌّ فَهُوَ ضَامِنٌ",
  },
  {
    ar: { title: "الإتقان وطلب العلم المستمر", description: "أراجع ما أتعلمه وأطبّقه بعناية. في كل متابعة، أسألك عمّا تغيّر في يومك لأعرف أين أفادتك الخطة وأين تحتاج إلى تعديل." },
    en: { title: "Excellence and lifelong learning", description: "I keep studying and put what I learn into practice with care. At follow-up visits, I ask what has changed in your daily life so we can decide what to keep or adjust." },
    quote: "ان الله يحب اذا عمل احدكم عملا ان يتقنه",
  },
  {
    ar: { title: "الرحمة والسماحة", description: "أعطيك وقتاً لتصف ما يؤلمك وما يقلقك. وإذا كانت حركة ما صعبة عليك، نتوقّف ونبحث معاً عن خطوة تناسبك." },
    en: { title: "Compassion and gentleness", description: "I give you time to tell me what hurts and what worries you. If a movement feels too difficult, we pause and find a step you feel comfortable taking." },
    quote: "الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَنُ",
  },
  {
    ar: { title: "الصدق والشفافية في التشخيص", description: "أشرح لك ما أظهره التقييم وما بقي غير واضح، بلغة يسهل فهمها. نناقش الخيارات المتاحة وأسباب اقتراحي لكل خطوة قبل أن تقرّر." },
    en: { title: "Honesty and transparency in diagnosis", description: "I explain what the assessment shows and what remains uncertain in plain language. We discuss your options and the reason for each recommendation before you decide." },
  },
  {
    ar: { title: "التواضع والاعتراف بحدود العلم", description: "أؤمن بأن الشفاء بيد الله وحده، وأن عملنا مجرد سبب. أبذل ما في وسعي، وأصارحك حين أحتاج إلى رأي زميل أو حين تكون الإحالة إلى اختصاصي آخر أنسب لك." },
    en: { title: "Humility and the limits of knowledge", description: "I believe healing is in God’s hands and that our work is one means of care. I do my part and tell you when I need a colleague’s opinion or when another specialist is better placed to help." },
  },
];

export const articles = [
  {
    slug: "your-first-session",
    photo: "first-visit",
    en: {
      title: "Getting ready for your first session",
      category: "First visit",
      intro: "A few things to have in mind before you arrive.",
      sections: [
        [
          "Think of one everyday activity",
          "Choose something you want to discuss, such as turning your head while driving or returning to a walk you enjoy. Note when it feels difficult.",
        ],
        [
          "Bring what you already have",
          "Pack relevant reports or scans, wear clothes you can move in and bring a short list of questions. Leave time for a 45–75 minute appointment.",
        ],
      ],
    },
    ar: {
      title: "كيف تستعدّ لجلستك الأولى؟",
      category: "الزيارة الأولى",
      intro: "أمور بسيطة يمكنك تحضيرها قبل الوصول.",
      sections: [
        [
          "فكّر في حركة من يومك",
          "اختر نشاطاً تودّ مناقشته، مثل الالتفات أثناء القيادة أو العودة إلى المشي. دوّن متى يصبح صعباً.",
        ],
        [
          "أحضر ما هو متوفّر لديك",
          "أحضر التقارير أو الصور ذات الصلة، وارتدِ ملابس مريحة للحركة. اكتب أسئلتك وخصّص للموعد ما بين ٤٥ و٧٥ دقيقة.",
        ],
      ],
    },
  },
  {
    slug: "talking-about-your-sport",
    photo: "movement-assessment",
    en: {
      title: "Tell your physiotherapist about your sport",
      category: "Sports rehabilitation",
      intro: "Make your next session specific to the activity you miss.",
      sections: [
        [
          "Describe a normal week",
          "Tell Ahmad what you play, how often you train and which movements your sport involves. Describe a particular moment when the problem gets in the way.",
        ],
        [
          "Bring a goal to the conversation",
          "A goal might be joining a weekend game or getting through a training session comfortably. Ask how you and Ahmad will review your progress together.",
        ],
      ],
    },
    ar: {
      title: "كيف تتحدّث عن رياضتك مع المعالج؟",
      category: "التأهيل الرياضي",
      intro: "اجعل نقاشك في الجلسة مرتبطاً بالنشاط الذي تفتقده.",
      sections: [
        [
          "صف أسبوعك المعتاد",
          "أخبر المعالج أحمد بالرياضة التي تمارسها وعدد التدريبات والحركات المطلوبة فيها. صف موقفاً محدداً تعيقك فيه المشكلة.",
        ],
        [
          "حدّد هدفاً للنقاش",
          "قد يكون هدفك المشاركة في مباراة ودّية أو إكمال التمرين براحة. اسأل كيف ستراجعان التقدّم معاً.",
        ],
      ],
    },
  },
  {
    slug: "arranging-a-home-visit",
    photo: "demo-entrance",
    en: {
      title: "Arranging a home physiotherapy visit",
      category: "Home care",
      intro: "What to share when you enquire about a visit at home in Lebanon.",
      sections: [
        [
          "Start with your location",
          "Call or message the clinic with your area, availability and the reason for your visit. Ask Ahmad to confirm coverage, fees and a time before making arrangements.",
        ],
        [
          "Make arrival straightforward",
          "Mention the floor, lift access and a nearby landmark. Ask what space is needed for the assessment and whether to have any reports ready.",
        ],
      ],
    },
    ar: {
      title: "ترتيب زيارة علاج فيزيائي منزلية",
      category: "الرعاية المنزلية",
      intro: "ما يمكنك مشاركته عند الاستفسار عن زيارة منزلية في لبنان.",
      sections: [
        [
          "ابدأ بموقعك",
          "أخبر العيادة بمنطقتك والأوقات التي تناسبك وسبب الزيارة. تأكّد مع المعالج أحمد من التغطية الجغرافية والرسوم والموعد.",
        ],
        [
          "سهّل الوصول",
          "اذكر الطابق وتوفّر المصعد وعلامة قريبة. اسأل عن المساحة اللازمة للتقييم والتقارير التي يمكنك تجهيزها.",
        ],
      ],
    },
  },
] as const;

export const content = {
  en: {
    title: "PT. Ahmad Bakhach | Physiotherapist in Tripoli, Lebanon",
    description:
      "Sports injury, post-surgery and neurological rehabilitation with PT. Ahmad Bakhach in Tripoli, Lebanon, at the clinic, at home or at the gym. FIFA Diploma in Football Medicine.",
    home: "Home",
    about: "About me",
    experience: "Experience",
    experienceLead: "Where I’ve trained and worked.",
    values: "My values",
    services: "Services",
    articles: "Articles",
    faq: "FAQ",
    contact: "Contact",
    skip: "Skip to content",
    menu: "Menu",
    heroLine: "The caring hands you deserve.",
    book: "Book a session",
    specialty: "Physiotherapist · Tripoli, Lebanon",
    certifications: "Qualifications",
    hello: "Hi, I’m Ahmad Bakhach",
    bio: "I’m a physiotherapist in Tripoli, a graduate of Antonine University and holder of the FIFA Diploma in Football Medicine.",
    bioMore:
      "I work with athletes on conditioning, injury prevention and return to play, and with patients recovering from injuries, fractures, surgery and neurological conditions. You can see me at my clinic in Tripoli, at home or at Majd Riadi Gym.",
    languages: "I speak Arabic, English and French.",
    approach: "How we work together",
    approachText:
      "Every plan starts with a full assessment. I explain what I find in simple words, listen to your pain limits and goals, and build a rehabilitation protocol around them. When needed, I coordinate with your surgeon or doctor.",
    numbers: "Experience in numbers",
    testimonials: "Client testimonials",
    sampleQuotes: "Illustrative patient stories",
    learn: "Learn more",
    featured: "Featured articles",
    allArticles: "See all articles",
    questions: "Frequently asked questions",
    priority: "Prioritize your health",
    chat: "Chat on WhatsApp",
    call: "Call the clinic",
    policy: "Cancellation policy",
    policyText:
      "To cancel or postpone a session, call or message the clinic with your appointment date and time. Ask the clinic to confirm the change and any notice period or fees that apply to your booking.",
    faqItems: [
      [
        "What services do you offer?",
        "Sports injury rehabilitation and return to play, rehabilitation after fractures and surgery, neurological rehabilitation, dry needling and hijama (wet cupping). Sessions take place at the clinic in Tripoli, at home or at Majd Riadi Gym.",
      ],
      [
        "How can I book a session?",
        "Pick a free time in the booking section and send your request. Ahmad confirms it by phone or WhatsApp. You can also call:",
      ],
      [
        "Do you have a cancellation policy?",
        "Read our cancellation policy if you need to cancel or postpone an appointment.",
      ],
      [
        "What are Ahmad’s qualifications?",
        "Ahmad holds a diploma in physiotherapy from Antonine University and the FIFA Diploma in Football Medicine. He completed six clinical internships at Al-Rahma, Al-Zahraa, Al-Nini and the Islamic Hospital and at the Khair Ummah Association, as well as courses with Performex and R2P.",
      ],
      [
        "What can I expect during my first visit?",
        "We’ll discuss your medical history, assess your movement, carry out relevant tests and work with you to create a personal care plan.",
      ],
      [
        "What should I wear for my first session?",
        "Wear comfortable sweatpants or shorts and a shirt that lets you move freely.",
      ],
      [
        "How long is the session?",
        "Sessions last between 45 and 75 minutes, depending on your needs.",
      ],
      [
        "Do you offer home visits?",
        "Yes. Send your area and a few times that suit you on WhatsApp, and Ahmad will confirm a home session.",
      ],
      [
        "Do you work with athletes?",
        "Yes. Ahmad holds the FIFA Diploma in Football Medicine and works with athletes at Majd Riadi Gym in Tripoli on conditioning, injury prevention and return to play.",
      ],
    ],
    demo: "Photos on this site are illustrative.",
    portrait: "Illustrative portrait of a physiotherapist",
    message: "Hello, I’d like to book a physiotherapy session.",
    firstVisit: "Your first visit",
    conditions: "Related concerns",
    assessment: "Your assessment",
    bring: "What to bring",
    bookingNote:
      "Pick a free time and send your request. Your session is confirmed once the clinic approves it.",
    cases: "Cases",
    casesTitle: "Patient cases",
    casesLead:
      "How care plans are built around what each person wants to get back to.",
    illustrativeCases: "Illustrative cases",
    caseTreatment: "What we did",
    caseOutcome: "Outcome",
    caseSessions: "Sessions",
    caseMore: "Read the case",
    bookingTitle: "Book a session",
    stepDay: "Day",
    stepTime: "Time",
    stepDetails: "Details",
    chooseDay: "Choose a day",
    chooseTime: "Choose a time",
    yourDetails: "Your details",
    earlier: "Earlier days",
    later: "Later days",
    dayClosed: "Closed",
    dayFull: "Full",
    noSlots: "There are no free times on this day. Choose another day.",
    noDays:
      "There are no free times online in the coming weeks. Call or message the clinic and we’ll find a time.",
    bookingPaused:
      "Online booking is paused for now. Call or message the clinic to arrange a session.",
    fieldName: "Full name",
    fieldPhone: "Phone or WhatsApp number",
    fieldService: "Service",
    anyService: "Not sure yet",
    fieldNote: "Anything Ahmad should know? (optional)",
    change: "Change",
    privacy: "Your details are only used to arrange your appointment.",
    submit: "Request this time",
    sending: "Sending…",
    successTitle: "Request received",
    successText:
      "The clinic will review your request and contact you to confirm.",
    another: "Choose another time",
    talkFirst: "Prefer to talk first?",
    errors: {
      invalid_name: "Enter your full name.",
      invalid_phone: "Enter a phone number we can reach you on.",
      invalid_slot: "Choose a day and a time.",
      slot_taken:
        "That time has just been taken. The list is updated, choose another time.",
      too_many:
        "We received several requests from you. Call or message the clinic to continue.",
      closed:
        "Online booking is paused. Call or message the clinic to arrange a session.",
      server: "Something went wrong. Try again, or call the clinic.",
    },
  },
  ar: {
    title: "المعالج الفيزيائي أحمد بخاش | علاج فيزيائي في طرابلس، لبنان",
    description:
      "تأهيل الإصابات الرياضية، والتأهيل بعد الجراحة، والتأهيل العصبي مع المعالج الفيزيائي أحمد بخاش في طرابلس، لبنان، في العيادة أو في المنزل أو في النادي الرياضي. حاصل على دبلوم FIFA في طب كرة القدم.",
    home: "الرئيسية",
    about: "نبذة عنّي",
    experience: "الخبرة",
    experienceLead: "أين تدرّبت وعملت.",
    values: "قيمي",
    services: "الخدمات",
    articles: "المقالات",
    faq: "أسئلة شائعة",
    contact: "تواصل",
    skip: "انتقل إلى المحتوى",
    menu: "القائمة",
    heroLine: "أيدٍ ترعاك كما تستحقّ.",
    book: "احجز جلسة",
    specialty: "المعالج الفيزيائي · طرابلس، لبنان",
    certifications: "المؤهلات والشهادات",
    hello: "مرحباً، أنا أحمد بخاش",
    bio: "أنا معالج فيزيائي في طرابلس، متخرّج من الجامعة الأنطونية وحاصل على دبلوم FIFA في طب كرة القدم.",
    bioMore:
      "أعمل مع الرياضيين على التأهيل البدني والوقاية من الإصابات والعودة إلى اللعب، ومع المرضى بعد الإصابات والكسور والعمليات الجراحية وفي الحالات العصبية. أستقبلك في عيادتي في طرابلس، أو في منزلك، أو في نادي مجد الرياضي.",
    languages: "أتحدّث العربية والإنكليزية والفرنسية.",
    approach: "كيف نعمل معاً؟",
    approachText:
      "تبدأ كل خطة بتقييم شامل. أشرح لك ما أجده بلغة بسيطة، وأراعي حدود ألمك وأهدافك، ثم أضع بروتوكول تأهيل يناسبك. وعند الحاجة، أتواصل مع جرّاحك أو طبيبك.",
    numbers: "الخبرة بالأرقام",
    testimonials: "آراء المراجعين",
    sampleQuotes: "تجارب مرضى توضيحية",
    learn: "اعرف المزيد",
    featured: "مقالات مختارة",
    allArticles: "عرض جميع المقالات",
    questions: "الأسئلة الشائعة",
    priority: "امنح صحتك الأولوية",
    chat: "تواصل عبر واتساب",
    call: "اتصل بالعيادة",
    policy: "سياسة الإلغاء",
    policyText:
      "لإلغاء جلسة أو تأجيلها، اتصل بالعيادة أو أرسل رسالة تتضمن تاريخ الموعد ووقته. اطلب تأكيد التغيير واستفسر عن مهلة الإشعار أو أي رسوم تخص حجزك.",
    faqItems: [
      [
        "ما الخدمات التي تقدّمها؟",
        "تأهيل الإصابات الرياضية والعودة إلى اللعب، والتأهيل بعد الكسور والجراحة، والتأهيل العصبي، والعلاج بالإبر الجافة، والحجامة الرطبة. تُقام الجلسات في العيادة في طرابلس، أو في المنزل، أو في نادي مجد الرياضي.",
      ],
      [
        "كيف أحجز جلسة؟",
        "اختر وقتاً متاحاً في قسم الحجز وأرسل طلبك، ويؤكّده المعالج أحمد عبر الهاتف أو واتساب. ويمكنك أيضاً الاتصال على:",
      ],
      [
        "هل لديكم سياسة لإلغاء المواعيد؟",
        "يمكنك الاطّلاع على سياسة الإلغاء عند الحاجة إلى إلغاء موعدك أو تأجيله.",
      ],
      [
        "ما هي مؤهلات المعالج أحمد؟",
        "يحمل أحمد دبلوماً في العلاج الفيزيائي من الجامعة الأنطونية، ودبلوم FIFA في طب كرة القدم. أتمّ ستة تدريبات سريرية في مستشفيات الرحمة والزهراء والنيني والمستشفى الإسلامي وفي جمعية خير أمّة، إضافة إلى دورات مع Performex وR2P.",
      ],
      [
        "ماذا أتوقّع في الزيارة الأولى؟",
        "نناقش تاريخك الصحي، ونقيّم حركتك ونجري الاختبارات الملائمة، ثم نضع معك خطة رعاية تناسب احتياجاتك.",
      ],
      [
        "ماذا أرتدي في الجلسة الأولى؟",
        "ارتدِ بنطالاً رياضياً مريحاً أو سروالاً قصيراً وقميصاً يتيح لك الحركة بحرية.",
      ],
      ["كم تستغرق الجلسة؟", "تستغرق الجلسة بين ٤٥ و٧٥ دقيقة حسب احتياجاتك."],
      [
        "هل تقدّم جلسات في المنزل؟",
        "نعم. أرسل منطقتك وبعض الأوقات التي تناسبك عبر واتساب، ويؤكّد لك المعالج أحمد موعد الجلسة المنزلية.",
      ],
      [
        "هل تعمل مع الرياضيين؟",
        "نعم. يحمل أحمد دبلوم FIFA في طب كرة القدم، ويعمل مع الرياضيين في نادي مجد الرياضي في طرابلس على التأهيل البدني والوقاية من الإصابات والعودة إلى اللعب.",
      ],
    ],
    demo: "الصور في هذا الموقع توضيحية.",
    portrait: "صورة توضيحية لمعالج فيزيائي",
    message: "مرحباً، أودّ حجز جلسة علاج فيزيائي.",
    firstVisit: "زيارتك الأولى",
    conditions: "حالات ذات صلة",
    assessment: "تقييم حالتك",
    bring: "ما الذي تحضره معك؟",
    bookingNote: "اختر وقتاً متاحاً وأرسل طلبك. يتأكّد موعد الجلسة بعد موافقة العيادة.",
    cases: "حالات",
    casesTitle: "حالات من العيادة",
    casesLead: "كيف تُبنى خطة العلاج حول ما يريد كل مريض العودة إليه.",
    illustrativeCases: "حالات توضيحية",
    caseTreatment: "ما قمنا به",
    caseOutcome: "النتيجة",
    caseSessions: "عدد الجلسات",
    caseMore: "اقرأ الحالة",
    bookingTitle: "احجز جلسة",
    stepDay: "اليوم",
    stepTime: "الوقت",
    stepDetails: "البيانات",
    chooseDay: "اختر اليوم",
    chooseTime: "اختر الوقت",
    yourDetails: "بياناتك",
    earlier: "أيام سابقة",
    later: "أيام لاحقة",
    dayClosed: "مغلق",
    dayFull: "محجوز",
    noSlots: "لا توجد أوقات متاحة في هذا اليوم. اختر يوماً آخر.",
    noDays:
      "لا توجد أوقات متاحة عبر الموقع في الأسابيع المقبلة. اتصل بالعيادة أو راسلها لنجد وقتاً مناسباً.",
    bookingPaused:
      "الحجز عبر الموقع متوقّف حالياً. اتصل بالعيادة أو راسلها لترتيب جلسة.",
    fieldName: "الاسم الكامل",
    fieldPhone: "رقم الهاتف أو واتساب",
    fieldService: "الخدمة",
    anyService: "لست متأكداً بعد",
    fieldNote: "هل هناك ما تودّ أن يعرفه المعالج أحمد؟ (اختياري)",
    change: "تغيير",
    privacy: "نستخدم بياناتك لترتيب موعدك فقط.",
    submit: "اطلب هذا الموعد",
    sending: "جارٍ الإرسال…",
    successTitle: "تم استلام طلبك",
    successText: "ستراجع العيادة طلبك وتتواصل معك لتأكيد الموعد.",
    another: "اختر وقتاً آخر",
    talkFirst: "تفضّل التحدّث أولاً؟",
    errors: {
      invalid_name: "اكتب اسمك الكامل.",
      invalid_phone: "اكتب رقم هاتف يمكننا التواصل معك عليه.",
      invalid_slot: "اختر اليوم والوقت.",
      slot_taken: "حُجز هذا الوقت للتو. حدّثنا القائمة، فاختر وقتاً آخر.",
      too_many:
        "وصلتنا عدّة طلبات منك. اتصل بالعيادة أو راسلها للمتابعة.",
      closed: "الحجز عبر الموقع متوقّف حالياً. اتصل بالعيادة أو راسلها لترتيب جلسة.",
      server: "حدث خطأ ما. حاول مجدداً أو اتصل بالعيادة.",
    },
  },
};

export function bookingHref(locale: Locale) {
  return `https://wa.me/${practice.whatsapp}?text=${encodeURIComponent(content[locale].message)}`;
}

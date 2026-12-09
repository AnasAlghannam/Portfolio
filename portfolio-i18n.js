/* Language layer: English is the base (portfolio-data.js). Arabic overrides content and UI strings.
   Technical names (stack, badges, issuers) stay in English on purpose. */
window.PORTFOLIO_EN = window.PORTFOLIO_DATA;

const UI_EN = {
  aboutTitle: "What I do",
  about: [
    "I am a computer engineer who turns machine-learning research into software people can use. At Qatar University I research how AI and ML can support Health Professions Education, and I build real-time generative-AI tools for clinical education sessions.",
    "My work spans reinforcement learning, computer vision, generative AI and full-stack development: from training SAC-based agents for clinical resource allocation, to shipping a multilingual corporate web platform used across three language regions."
  ],
  sinceTitle: "Since graduating", sinceLede: "A short history of my professional work since finishing my degree.",
  gradTitle: "Graduated", present: "Present",
  before: "Before graduating: building supervisor at Qatar University (Feb 2024 to Mar 2025), and independent embedded-systems and IoT engineering (2020 to 2022).",
  sentTitle: "Message sent", sentText: "Thank you for reaching out. I will reply to ", sentAgain: "Send another message",
  skip: "Skip to content", home: "Home", ask: "Ask", work: "Work", experience: "Experience", stack: "Stack", contact: "Contact",
  descAsk: "Ask an AI questions about my work", descWork: "Selected projects", descExp: "Where I have worked", descStack: "Tools, certificates and badges", descContact: "Get in touch",
  explore: "Explore",
  themeDark: "Dark", themeLight: "Light", toLight: "Switch to light theme", toDark: "Switch to dark theme",
  sep: ", ", langLabel: "العربية", toLang: "Switch to Arabic",
  askTitle: "Ask anything", askLede: "AI-powered, embedded right here in the page. Ask about Anas's research, projects, or stack and get an answer grounded in his actual work. The model only knows what's on this page.",
  prompts: ["What kinds of AI projects has Anas built?", "Summarise his reinforcement-learning research.", "Is he a good fit for an AI Engineering role?", "What's his strongest technical stack?"],
  askPlaceholder: "Ask about a project, paper, or skill…", askBtn: "Ask", asking: "Asking…", askEmpty: "Answers appear here. Pick a suggestion above, or type your own.", yourQuestion: "Your question",
  askError: "Couldn't reach the model just now: try again, or email Anas directly at ",
  answerIn: "",
  workTitle: "Selected work", workLede: "Five projects across active research, shipped product, and independent study. Select a project to see details.",
  whatItDoes: "What it does", stackLabel: "Stack", roleLabel: "Role: ",
  expTitle: "Experience", expLede: "Research, applied engineering, and infrastructure, across academic, corporate, and independent contexts.",
  stackTitle: "Stack", stackLede: "Deep in the AI/ML stack (TensorFlow, PyTorch, Hugging Face) and equally comfortable in the front-end and embedded worlds.",
  certs: "Certificates", badges: "Badges", badgesN: "badges",
  contactTitle: "Let's build something intelligent", name: "Name", email: "Email", subject: "Subject", message: "Message",
  phName: "Your name", phEmail: "your@email.com", phSubject: "What's this about?", phMessage: "Your message...",
  send: "Send message", sending: "Sending...", sent: "Message sent", sendError: "Something went wrong. Try emailing directly."
};

const UI_AR = {
  aboutTitle: "ماذا أفعل",
  about: [
    "أنا مهندس حاسوب أحوّل أبحاث تعلم الآلة إلى برمجيات يستخدمها الناس. في جامعة قطر أبحث في كيفية دعم الذكاء الاصطناعي وتعلم الآلة لتعليم المهن الصحية، وأبني أدوات لحظية بالذكاء الاصطناعي التوليدي لجلسات التعليم السريري.",
    "يمتد عملي بين التعلم المعزز والرؤية الحاسوبية والذكاء الاصطناعي التوليدي وتطوير الويب المتكامل: من تدريب وكلاء SAC لتوزيع الموارد السريرية، إلى إطلاق منصة ويب مؤسسية متعددة اللغات تخدم ثلاث مناطق لغوية."
  ],
  sinceTitle: "منذ التخرج", sinceLede: "نبذة موجزة عن مسيرتي المهنية منذ إنهاء دراستي.",
  gradTitle: "التخرج", present: "إلى الآن",
  before: "قبل التخرج: مشرف مبنى في جامعة قطر (فبراير 2024 إلى مارس 2025)، ومهندس مستقل للأنظمة المدمجة وإنترنت الأشياء (2020 إلى 2022).",
  sentTitle: "تم إرسال الرسالة", sentText: "شكرًا لتواصلك. سأرد على ", sentAgain: "إرسال رسالة أخرى",
  skip: "انتقل إلى المحتوى", home: "الرئيسية", ask: "اسأل", work: "الأعمال", experience: "الخبرات", stack: "التقنيات", contact: "تواصل",
  descAsk: "اسأل الذكاء الاصطناعي عن أعمالي", descWork: "مشاريع مختارة", descExp: "أين عملت", descStack: "الأدوات والشهادات والشارات", descContact: "راسلني",
  explore: "استكشف",
  themeDark: "داكن", themeLight: "فاتح", toLight: "التبديل إلى الوضع الفاتح", toDark: "التبديل إلى الوضع الداكن",
  sep: "، ", langLabel: "English", toLang: "التبديل إلى الإنجليزية",
  askTitle: "اسأل ما تشاء", askLede: "مساعد ذكي مدمج في الصفحة. اسأل عن أبحاث أنس ومشاريعه وتقنياته واحصل على إجابة مبنية على أعماله الفعلية. النموذج لا يعرف إلا ما هو موجود في هذه الصفحة.",
  prompts: ["ما أنواع مشاريع الذكاء الاصطناعي التي بناها أنس؟", "لخّص أبحاثه في التعلم المعزز.", "هل يناسب وظيفة مهندس ذكاء اصطناعي؟", "ما أقوى تقنياته؟"],
  askPlaceholder: "اسأل عن مشروع أو بحث أو مهارة…", askBtn: "اسأل", asking: "جارٍ السؤال…", askEmpty: "تظهر الإجابات هنا. اختر اقتراحًا أعلاه أو اكتب سؤالك.", yourQuestion: "سؤالك",
  askError: "تعذّر الوصول إلى النموذج الآن. حاول مرة أخرى أو راسل أنس مباشرة على ",
  answerIn: "\n\nAnswer in Arabic (Modern Standard Arabic).",
  workTitle: "أعمال مختارة", workLede: "خمسة مشاريع بين البحث العلمي والمنتجات المطلقة والدراسة المستقلة. اختر مشروعًا لعرض التفاصيل.",
  whatItDoes: "ماذا يفعل", stackLabel: "التقنيات", roleLabel: "الدور: ",
  expTitle: "الخبرات", expLede: "بحث وهندسة تطبيقية وبنية تحتية، في سياقات أكاديمية ومؤسسية ومستقلة.",
  stackTitle: "التقنيات", stackLede: "تعمّق في الذكاء الاصطناعي وتعلم الآلة (TensorFlow وPyTorch وHugging Face)، وإتقان مماثل لتطوير الواجهات والأنظمة المدمجة.",
  certs: "الشهادات", badges: "الشارات", badgesN: "شارة",
  contactTitle: "لنبنِ معًا شيئًا ذكيًا", name: "الاسم", email: "البريد الإلكتروني", subject: "الموضوع", message: "الرسالة",
  phName: "اسمك", phEmail: "your@email.com", phSubject: "ما موضوع رسالتك؟", phMessage: "اكتب رسالتك...",
  send: "إرسال الرسالة", sending: "جارٍ الإرسال...", sent: "تم إرسال الرسالة", sendError: "حدث خطأ. جرّب مراسلتي مباشرة بالبريد."
};

const DATA_AR = {
  name: "أنس الغنّام",
  roles: ["مهندس ذكاء اصطناعي وتعلم آلة", "مساعد باحث", "مطوّر واجهات أمامية"],
  location: "الدوحة، قطر",
  tagline: { pre: "أبني أنظمة ذكاء اصطناعي", accent: "جاهزة للإنتاج", post: "تمتد من وكلاء التعلم المعزز وخطوط الرؤية الحاسوبية إلى منصات الويب متعددة اللغات." },
  summary: "مهندس حاسوب يحوّل أبحاث تعلم الآلة المعقدة إلى أنظمة يستخدمها الناس فعلًا. يعمل حاليًا على تطبيقات الذكاء الاصطناعي في تعليم المهن الصحية بجامعة قطر، ويبني أدوات تفاعلية بالذكاء الاصطناعي التوليدي.",
  education: { degree: "بكالوريوس هندسة الحاسوب", school: "جامعة قطر", period: "ربيع 2025" },
  projects: [
    { tag: "أداة بحثية فعّالة", year: "2025 إلى الآن", title: "مساعد جلسات IPE",
      summary: "مساعد سطح مكتب متعدد المنصات لتيسير الجلسات بالذكاء الاصطناعي مباشرة في جلسات التعليم المشترك بين المهن الصحية بجامعة قطر.",
      highlights: ["تنسيق بين نموذجين: Anthropic Claude لتحليل الحالات واستخراج الأسئلة المناسبة للموضوع، وGemini للتحقق المتبادل والتلخيص.", "مسار صوتي لحظي: بث PCM عبر Whisper للتعرف على الكلام، وتقطيع يراعي اكتشاف الصوت، وتمييز المتحدثين عبر pyannote.", "أدوات تحكم للجلسات المباشرة: إيقاف مؤقت واستئناف، وإدارة عدة متحدثين، ومزامنة عبر Socket.IO بين شاشات المشرف والمراقب."],
      role: "مهندس وحيد · قائد البحث" },
    { tag: "تعلم آلة ورؤية حاسوبية", year: "2025 إلى 2026", title: "مجموعة التصنيف والرؤية",
      summary: "مجموعة دفاتر عمل تغطي تعلم الآلة للبيانات الجدولية، وتصنيف الصور بالتعلم النقلي، ووصف الصور متعدد الوسائط.",
      highlights: ["نموذج للتنبؤ بالأمطار في أستراليا: انحدار لوجستي وغابة عشوائية مع GridSearchCV على بيانات أرصاد لعشر سنوات.", "مصنّف أضرار الطائرات: تعلم نقلي بـ VGG16 للتمييز بين الانبعاج والشق مع منحنيات تشخيص للتدريب والتحقق.", "دمج نموذج BLIP لإنتاج وصف آلي وملخصات بلغة طبيعية لتقارير الأضرار."],
      role: "مستقل · مفتوح المصدر" },
    { tag: "التعلم المعزز", year: "2023 إلى 2025", title: "التعلم المعزز العميق للتحكم متعدد المفاصل",
      summary: "وكلاء لاتخاذ القرار الذاتي في توزيع الموارد السريرية، مبنيون على Q-Learning الجدولي وSoft Actor-Critic.",
      highlights: ["نسبة نجاح 92% في محاكاة القرارات الذاتية، مع تقدير لخفض محتمل بنسبة 35% في أخطاء توزيع الموارد.", "تشكيل مكافآت منتظم بالإنتروبيا لسيناريوهات رعاية صحية متعددة الأهداف: أولوية المرضى وتوفر المعدات وحمل الكادر.", "خوارزمية SAC خارج السياسة مع هندسة ذاكرة إعادة تشغيل مضبوطة للمكافآت السريرية النادرة والمتأخرة."],
      role: "مبادرة بحثية" },
    { tag: "منتج مُطلق", year: "2025", title: "منصة RoyPow المؤسسية",
      summary: "منصة ويب إنتاجية كاملة لشركة بطاريات كبرى، وهي الواجهة الرقمية الرئيسية في ثلاث مناطق لغوية.",
      highlights: ["صمّمتها ونشرتها بالكامل بصفتي تقني التسويق، من التصميم حتى الإطلاق.", "دعم متعدد اللغات عبر react-i18next بالإنجليزية والعربية والصينية، مع عناية بتخطيط الاتجاه من اليمين لليسار.", "تقسيم الشيفرة والتحميل الكسول خفّضا حجم الحزمة 45%، مع لوحات بيانات لحظية لمنتجات B-Sola."],
      role: "تقني تسويق · RoyPow" },
    { tag: "تلخيص بحثي", year: "2024 إلى 2025", title: "دراسة أخلاقيات هندسة الأوامر",
      summary: "مراجعة أدبيات حول الاعتبارات الأخلاقية في هندسة الأوامر والتفاعل مع النماذج اللغوية، مع التركيز على الرعاية الصحية.",
      highlights: ["راجعت أكثر من خمس مقالات تفحص التحيز والعدالة والشفافية والمساءلة في إجابات الذكاء الاصطناعي.", "صغت إطارًا أخلاقيًا لهندسة الأوامر في البيئات السريرية والتعليمية.", "مخرجاتها تغذي مباشرة ضوابط مساعد جلسات IPE الحالي."],
      role: "بحث مستقل" }
  ],
  experience: [
    { role: "مساعد باحث", org: "جامعة قطر", type: "دوام كامل", period: "يناير 2026 إلى الآن",
      bullets: ["أبحث في تطبيقات الذكاء الاصطناعي وتعلم الآلة في تعليم المهن الصحية، وأسهم في المنشورات ومبادرات المنح.", "أتعاون مع أعضاء هيئة التدريس في التصميم التجريبي وجمع البيانات والتحليل الإحصائي.", "أنفّذ نماذج تعلم آلة لمشاريع بحثية قائمة باستخدام Python وTensorFlow وPyTorch."] },
    { role: "تقني تسويق", org: "RoyPow", type: "دوام كامل", period: "يونيو 2025 إلى ديسمبر 2025",
      bullets: ["صمّمت ونشرت منصة الويب المؤسسية الرئيسية للشركة من البداية إلى النهاية.", "دعم متعدد اللغات (إنجليزي وعربي وصيني)، وخفض حجم الحزمة 45% عبر تقسيم الشيفرة والتحميل الكسول.", "دمجت واجهات برمجية خارجية ولوحات بيانات لحظية لمقاييس بطاريات B-Sola."] },
    { role: "مشرف مبنى", org: "جامعة قطر", type: "دوام جزئي", period: "فبراير 2024 إلى مارس 2025",
      bullets: ["نسّقت مع قسم تقنية المعلومات في بروتوكولات الشبكة، وأدخلت تحسينات خفّضت أوجه القصور في النظام 40%.", "أدرت أنظمة أتمتة المبنى المبنية على إنترنت الأشياء بجاهزية تشغيلية 98.5%.", "أجريت أكثر من 12 تدقيقًا تقنيًا لضمان الامتثال في إدارة البيانات والتشغيل."] },
    { role: "مهندس أنظمة مدمجة وإنترنت الأشياء", org: "مستقل / أكاديمي", type: "قائم على المشاريع", period: "2020 إلى 2022",
      bullets: ["صمّمت أنظمة إنترنت أشياء على Arduino وESP32 وRaspberry Pi مع أكثر من 15 نوعًا من الحساسات.", "مسارات Wi-Fi وBluetooth 5.0 وMQTT بجاهزية 99.2% عبر عقد طرفية موزعة.", "معماريات متكاملة من الطرف إلى السحابة مع معالجة بيانات متوافقة مع HIPAA."] }
  ],
  skillCats: { "AI / ML": "الذكاء الاصطناعي", "Languages": "لغات البرمجة", "Web / Product": "الويب والمنتجات", "IoT / Embedded": "إنترنت الأشياء والمدمجة", "Research": "البحث العلمي" },
  contactLocation: "الدوحة، قطر"
};

function mergeAr(en) {
  const a = DATA_AR;
  const d = { ...en };
  d.name = a.name; d.roles = a.roles; d.location = a.location; d.tagline = a.tagline; d.summary = a.summary;
  d.education = { ...en.education, ...a.education };
  d.projects = en.projects.map((p, i) => ({ ...p, ...a.projects[i] }));
  d.experience = en.experience.map((e, i) => ({ ...e, ...a.experience[i] }));
  d.skills = Object.fromEntries(Object.entries(en.skills).map(([k, v]) => [a.skillCats[k] || k, v]));
  d.contact = { ...en.contact, location: a.contactLocation };
  return d;
}

window.applyLanguage = function (lang) {
  const ar = lang === "ar";
  window.PORTFOLIO_DATA = ar ? mergeAr(window.PORTFOLIO_EN) : window.PORTFOLIO_EN;
  window.UI = ar ? UI_AR : UI_EN;
  const root = document.documentElement;
  root.lang = ar ? "ar" : "en";
  root.dir = ar ? "rtl" : "ltr";
};
window.applyLanguage("en");

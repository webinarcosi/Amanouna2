export type PageId =
  | 'home'
  | 'victims'
  | 'cyberbullying'
  | 'students'
  | 'students-girls'
  | 'students-boys'
  | 'bystanders'
  | 'parents'
  | 'bullies'
  | 'administration'
  | 'legal'
  | 'posters'
  | 'quiz'
  | 'contact';

export interface SubNavItem {
  id: PageId;
  label: string;
  desc: string;
}

export interface NavItem {
  id: PageId;
  label: string;
  navLabel: string;
  shortDesc: string;
  children?: SubNavItem[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'الرئيسية', navLabel: 'الرئيسية', shortDesc: 'التعريف بالمبادرة وأسس التوعية' },
  { id: 'victims', label: 'الضحايا', navLabel: 'الضحايا', shortDesc: 'حماية المتضررين والعلامات المبكرة' },
  { id: 'cyberbullying', label: 'التنمر الإلكتروني', navLabel: 'التنمر الإلكتروني', shortDesc: 'الأمان الرقمي وحماية الخصوصية' },
  {
    id: 'students',
    label: 'فضاء التلاميذ',
    navLabel: 'التلاميذ',
    shortDesc: 'خطوات شجاعة للتلميذ والزملاء',
    children: [
      { id: 'students', label: 'فضاء التلاميذ العام', desc: 'إرشادات شاملة لجميع التلاميذ' },
      { id: 'students-girls', label: 'البنات (التلميذات)', desc: 'دعم ونصائح خاصة بالبنات في المدرسة' },
      { id: 'students-boys', label: 'الأولاد (التلاميذ)', desc: 'نصائح للشجاعة السلمية وحماية الزملاء' },
      { id: 'bystanders', label: 'أنا شاهد (الشهود)', desc: 'دور الشاهد الإيجابي والتدخل الآمن' },
    ],
  },
  { id: 'parents', label: 'فضاء الأولياء', navLabel: 'الأولياء', shortDesc: 'مرافقة الأسرة والاستماع الداعم' },
  { id: 'bullies', label: 'المتنمرون', navLabel: 'المتنمرون', shortDesc: 'فهم السلوك العدواني وتقويمه' },
  { id: 'administration', label: 'فضاء الإدارة', navLabel: 'الإدارة', shortDesc: 'بروتوكول التدخل والوقاية المدرسية' },
  { id: 'legal', label: 'الإطار القانوني والعقوبات', navLabel: 'القانون', shortDesc: 'التشريع الجزائري وحماية الطفل' },
  { id: 'posters', label: 'الملصقات والأنيميشن', navLabel: 'الملصقات', shortDesc: 'معرض ملصقات وقصص توعوية متحركة' },
];

export interface PosterItem {
  id: string;
  title: string;
  slogan: string;
  audience: string;
  description: string;
  imageSrc: string;
  aspect: '16:9' | '3:4';
  targetPage: PageId;
  accentColor: 'blue' | 'teal' | 'orange';
}

export const POSTERS: PosterItem[] = [
  {
    id: 'poster-unity',
    title: 'مدرستنا تجمعنا بالاحترام',
    slogan: 'معًا نصنع ساحة مدرسية آمنة للجميع',
    audience: 'جميع أفراد المجتمع المدرسي',
    description:
      'ملصق ترحيبي يجسد روح الأخوّة والتعاون بين التلاميذ في المدرسة الجزائرية، ويذكّر بأن كل تلميذ يستحق الصداقة والأمان.',
    imageSrc: '/src/assets/images/hero_algerian_school_unity_1796844004075.jpg',
    aspect: '16:9',
    targetPage: 'home',
    accentColor: 'blue',
  },
  {
    id: 'poster-victims',
    title: 'لست وحدك.. صوتك مسموع',
    slogan: 'الضحية لا ذنب لها أبدًا.. اطلب المساعدة بثقة',
    audience: 'الضحايا والتلاميذ المتضررون',
    description:
      'ملصق داعم يشجع التلميذ المتضرر على كسر الصمت والتحدث مع أستاذ أو صديق مخلص أو بالغ موثوق.',
    imageSrc: '/src/assets/images/poster_support_victims_1796844004846.jpg',
    aspect: '3:4',
    targetPage: 'victims',
    accentColor: 'teal',
  },
  {
    id: 'poster-cyber',
    title: 'درع الأمان الرقمي',
    slogan: 'لا تردّ بالإساءة.. احفظ الدليل، احظر، وبلّغ فورًا',
    audience: 'التلاميذ والمراهقون على الإنترنت',
    description:
      'ملصق توعوي حول الوقاية من التنمر الإلكتروني وحماية الخصوصية والصور الشخصية في مجموعات الدردشة.',
    imageSrc: '/src/assets/images/poster_cyber_shield_1796844005039.jpg',
    aspect: '3:4',
    targetPage: 'cyberbullying',
    accentColor: 'blue',
  },
  {
    id: 'poster-empathy',
    title: 'بالحوار والتعاطف نُنهي الأذى',
    slogan: 'قوتك الحقيقية في احترام الآخرين لا في إيذائهم',
    audience: 'تقويم السلوك وبناء الصداقة',
    description:
      'ملصق تربوي يبرز أهمية تحويل النزاعات إلى تفاهم وتعاون، ويساعد التلاميذ على فهم أثر الكلمات الطيبة.',
    imageSrc: '/src/assets/images/poster_empathy_harmony_1796844004960.jpg',
    aspect: '3:4',
    targetPage: 'bullies',
    accentColor: 'orange',
  },
  {
    id: 'poster-bridge',
    title: 'الأسرة والمدرسة يدًا بيد',
    slogan: 'الاستماع الهادئ والشراكة التربوية هما أساس الحماية',
    audience: 'الأولياء والإدارة المدرسية',
    description:
      'ملصق يوضّح تكامل دور الوالدين والأستاذ ومستشار التوجيه لحماية التلميذ ومرافقته نفسيًا ودراسيًا.',
    imageSrc: '/src/assets/images/poster_family_school_bridge_1796844006176.jpg',
    aspect: '3:4',
    targetPage: 'parents',
    accentColor: 'teal',
  },
  {
    id: 'poster-circle',
    title: 'نقف معًا ضد التنمر',
    slogan: 'المشاهد الإيجابي يقف بجانب زميله ولا يشارك في السخرية',
    audience: 'فضاء التلاميذ والمبادرات الجماعية',
    description:
      'ملصق جماعي يحتفي بتضامن التلاميذ في المدرسة الجزائرية ويشجّع على المبادرات الصفية الداعمة.',
    imageSrc: '/src/assets/images/poster_students_stand_together_1796844006726.jpg',
    aspect: '16:9',
    targetPage: 'students',
    accentColor: 'orange',
  },
];

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: 'ما الذي يميّز التنمر المدرسي عن الخلاف العابر بين الزملاء؟',
    options: [
      'يحدث مرة واحدة عن طريق الخطأ أثناء اللعب',
      'سلوك مؤذٍ متعمّد ومتكرر مع اختلال في توازن القوة',
      'منافسة شريفة في الأنشطة الرياضية أو الدراسية',
      'اختلاف في الرأي يُحل بالاعتذار الفوري',
    ],
    correctIndex: 1,
    explanation:
      'أحسنت! التنمر يتميّز بثلاثة عناصر أساسية: القصد المتعمّد للإيذاء، التكرار، وعدم التكافؤ في القوة.',
  },
  {
    question: 'من يتحمّل المسؤولية عندما يتعرض تلميذ للتنمر في المدرسة؟',
    options: [
      'التلميذ المتضرر لأنه لم يردّ بالضرب',
      'التلميذ المتضرر لأنه يختلف عن الآخرين',
      'المسؤولية تقع على السلوك المؤذي، ولا ذنب للضحية أبدًا',
      'لا أحد مسؤول لأنها مجرد مزحة عادية',
    ],
    correctIndex: 2,
    explanation:
      'صحيح تمامًا! الضحية لا ذنب لها أبدًا، ومن حقها أن تجد الدعم والحماية في المدرسة والأسرة.',
  },
  {
    question: 'ما التصرف الآمن عند التعرض لمضايقة أو تهديد عبر الإنترنت (التنمر الإلكتروني)؟',
    options: [
      'الرد بعبارات قاسية في نفس مجموعة الدردشة',
      'حذف الأدلة والسكوت خوفًا من العقاب',
      'الاحتفاظ بلقطة شاشة وحظر المرسل وإبلاغ الوالدين فورًا',
      'مشاركة صور الطرف الآخر للانتقام',
    ],
    correctIndex: 2,
    explanation:
      'ممتاز! حفظ الدليل وحظر الحساب وإخبار الوالدين أو إدارة المدرسة هو التصرف الأذكى والأكثر أمانًا.',
  },
  {
    question: 'ماذا تفعل في فضاء المدرسة إذا شاهدت زميلك يتعرض للسخرية المستمرة؟',
    options: [
      'الوقوف بجانبه ومرافقته لإبلاغ أستاذ أو مستشار التوجيه',
      'الضحك مع المجموعة حتى لا ينتبهوا إليّ',
      'تصوير الموقف بالهاتف ومشاركته مع الآخرين',
      'تجاهل الزميل وتركه يواجه الموقف وحده',
    ],
    correctIndex: 0,
    explanation:
      'رائع! مساندة الزميل والتبليغ لدى بالغ موثوق يوقف الأذى فورًا ويعيد الأمان إلى الساحة المدرسية.',
  },
  {
    question: 'كيف تتعامل الإدارة المدرسية والأسرة مع التلميذ الذي يمارس التنمر؟',
    options: [
      'إهمال السلوك واعتباره أمرًا عابرًا',
      'إهانته أمام زملائه أو تعنيفه جسديًا',
      'إيقاف السلوك بحزم، إشراك الأولياء ومستشار التوجيه، وتنمية التعاطف لديه',
      'تحميل الضحية مسؤولية تجنّب المتنمر',
    ],
    correctIndex: 2,
    explanation:
      'إجابة موفقة! نرفض السلوك المؤذي بحزم ونعمل تربويًا مع الأسرة ومستشار التوجيه لتقويمه وبناء الاحترام.',
  },
];

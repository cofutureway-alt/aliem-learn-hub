import prep from "@/assets/course-prep.jpg";
import thanaweya from "@/assets/course-thanaweya.jpg";
import first from "@/assets/course-first-sec.jpg";
import second from "@/assets/course-second-sec.jpg";
import speaking from "@/assets/course-speaking.jpg";
import listening from "@/assets/course-listening.jpg";

export type Course = {
  slug: string;
  title: string;
  level: string;
  short: string;
  long: string;
  image: string;
  duration: string;
  lessons: number;
  features: string[];
  modules: { title: string; topics: string[] }[];
};

export const courses: Course[] = [
  {
    slug: "prep-comprehensive",
    title: "كورس الإعدادية الشامل",
    level: "المرحلة الإعدادية",
    short: "تأسيس قوي للقواعد والمفردات لطلاب الإعدادية مع تدريبات مستمرة.",
    long: "كورس متكامل يُؤسس الطالب في الإعدادية على أساس صحيح من القواعد والمفردات والقراءة والكتابة، مع تدريبات أسبوعية واختبارات شهرية لقياس المستوى.",
    image: prep,
    duration: "6 أشهر",
    lessons: 48,
    features: [
      "شرح كامل لمنهج الصفوف الثلاثة",
      "ملخصات PDF لكل وحدة",
      "اختبارات إلكترونية بعد كل درس",
      "متابعة فردية عبر واتساب",
    ],
    modules: [
      { title: "الوحدة 1 — التأسيس", topics: ["Tenses أساسية", "الضمائر", "أزمنة المضارع"] },
      { title: "الوحدة 2 — المفردات", topics: ["Daily vocabulary", "Phrasal verbs مبسطة", "Reading"] },
      { title: "الوحدة 3 — القراءة والكتابة", topics: ["Reading comprehension", "Paragraph writing", "Punctuation"] },
    ],
  },
  {
    slug: "thanaweya-amma",
    title: "كورس الثانوية العامة",
    level: "الثانوية العامة",
    short: "شرح كامل لمنهج اللغة الإنجليزية للثانوية العامة مع مراجعات نهائية.",
    long: "كورس مكثف لطلاب الثانوية العامة يُغطي المنهج كاملاً مع تدريبات على نماذج الامتحانات وأهم النصوص والقطع، بالإضافة إلى مراجعة نهائية قبل الامتحان.",
    image: thanaweya,
    duration: "9 أشهر",
    lessons: 72,
    features: [
      "شرح كامل للمنهج الرسمي",
      "حل نماذج الوزارة كلها",
      "مراجعات نهائية مكثفة",
      "بنك أسئلة محدث باستمرار",
    ],
    modules: [
      { title: "Grammar", topics: ["All tenses", "Conditionals", "Reported speech", "Passive voice"] },
      { title: "Vocabulary & Reading", topics: ["Unit vocab", "Reading texts", "Translation"] },
      { title: "Writing & Exam Skills", topics: ["Essay writing", "Email writing", "Exam strategies"] },
    ],
  },
  {
    slug: "first-secondary",
    title: "كورس الصف الأول الثانوي",
    level: "الصف الأول الثانوي",
    short: "تغطية شاملة لقواعد ومفردات الصف الأول الثانوي.",
    long: "يساعدك على بناء أساس متين في القواعد والمفردات لمنهج الصف الأول الثانوي مع تدريبات متدرجة وأسلوب شرح حديث ومبسط.",
    image: first,
    duration: "8 أشهر",
    lessons: 56,
    features: ["شرح وافٍ للمنهج", "تدريبات بعد كل درس", "اختبارات شهرية", "ملازم مطبوعة وإلكترونية"],
    modules: [
      { title: "Grammar 1st sec", topics: ["Present / Past", "Future forms", "Modals"] },
      { title: "Vocabulary", topics: ["Themes", "Synonyms / Antonyms"] },
      { title: "Skills", topics: ["Reading", "Writing", "Listening practice"] },
    ],
  },
  {
    slug: "second-secondary",
    title: "كورس الصف الثاني الثانوي",
    level: "الصف الثاني الثانوي",
    short: "كورس متكامل لطلاب الصف الثاني الثانوي مع تدريبات مكثفة.",
    long: "كورس متخصص للصف الثاني الثانوي يهدف إلى التميز في اللغة الإنجليزية والاستعداد المبكر للثانوية العامة من خلال تدريبات منظمة وامتحانات دورية.",
    image: second,
    duration: "8 أشهر",
    lessons: 60,
    features: ["مراجعة الأساسيات", "قواعد متقدمة", "نصوص قراءة موسعة", "مهارات كتابة الـ Essay"],
    modules: [
      { title: "Advanced Grammar", topics: ["Conditionals", "Relative clauses", "Reported speech"] },
      { title: "Reading", topics: ["Long texts", "Comprehension strategies"] },
      { title: "Writing", topics: ["Essays", "Reports", "Formal letters"] },
    ],
  },
  {
    slug: "speaking",
    title: "كورس Speaking & Conversation",
    level: "كورس مهارات",
    short: "تدريب عملي على المحادثة وتحسين النطق والثقة في التحدث.",
    long: "كورس عملي يركز على بناء الثقة في التحدث باللغة الإنجليزية من خلال جلسات تطبيقية، تصحيح للنطق، ومواقف يومية واقعية.",
    image: speaking,
    duration: "3 أشهر",
    lessons: 24,
    features: ["جلسات محادثة مباشرة", "تصحيح النطق", "مواقف يومية", "تسجيلات صوتية للمراجعة"],
    modules: [
      { title: "Pronunciation", topics: ["Sounds", "Stress", "Intonation"] },
      { title: "Daily English", topics: ["At the café", "Travel", "Shopping"] },
      { title: "Fluency", topics: ["Storytelling", "Discussions", "Presentations"] },
    ],
  },
  {
    slug: "listening",
    title: "كورس Listening Practice",
    level: "كورس مهارات",
    short: "تدريبات استماع متدرجة لتطوير مهارة الـ Listening بسلاسة.",
    long: "كورس مخصص لمهارة الاستماع يساعدك على فهم اللغة الإنجليزية بمختلف اللهجات من خلال مقاطع صوتية وفيديوهات منتقاة وتمارين تطبيقية.",
    image: listening,
    duration: "3 أشهر",
    lessons: 24,
    features: ["مقاطع صوتية متدرجة", "Transcripts كاملة", "أسئلة فهم", "نصائح لتطوير المهارة"],
    modules: [
      { title: "Beginner Listening", topics: ["Short dialogues", "Numbers & names"] },
      { title: "Intermediate", topics: ["Podcasts", "Interviews"] },
      { title: "Advanced", topics: ["News", "Lectures", "Movies clips"] },
    ],
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);

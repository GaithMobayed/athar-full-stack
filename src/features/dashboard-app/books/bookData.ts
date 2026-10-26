export interface Book {
  id: string;
  title: string;
  description: string;
  author: string;
  category: string;
  coverFileName: string;
  pdfFileName: string;
  pdfSize: number;
  createdAt: string;
  coverUrl?: string;
  pdfUrl?: string;
}

export const mockBooks: Book[] = [
  {
    id: "mock-book-1",
    title: "رياض الصالحين",
    description:
      "مجموعة من الأحاديث النبوية في أبواب تهذيب النفس والآداب والسلوك.",
    author: "الإمام النووي",
    category: "الحديث الشريف",
    coverFileName: "",
    pdfFileName: "riyad-al-salihin.pdf",
    pdfSize: 4_800_000,
    createdAt: "2026-02-14T09:00:00.000Z",
  },
  {
    id: "mock-book-2",
    title: "الأربعون النووية",
    description:
      "أربعون حديثًا جامعة من جوامع كلم النبي صلى الله عليه وسلم.",
    author: "الإمام النووي",
    category: "الحديث الشريف",
    coverFileName: "",
    pdfFileName: "al-arbaoon-al-nawawiyyah.pdf",
    pdfSize: 1_250_000,
    createdAt: "2026-03-02T09:00:00.000Z",
  },
  {
    id: "mock-book-3",
    title: "الرحيق المختوم",
    description: "بحث في السيرة النبوية يعرض محطات حياة الرسول صلى الله عليه وسلم.",
    author: "صفي الرحمن المباركفوري",
    category: "السيرة النبوية",
    coverFileName: "",
    pdfFileName: "ar-raheeq-al-makhtum.pdf",
    pdfSize: 6_100_000,
    createdAt: "2026-03-20T09:00:00.000Z",
  },
  {
    id: "mock-book-4",
    title: "تفسير السعدي",
    description: "تفسير ميسر لمعاني القرآن الكريم وهداياته.",
    author: "عبد الرحمن السعدي",
    category: "التفسير",
    coverFileName: "",
    pdfFileName: "tafsir-as-sadi.pdf",
    pdfSize: 8_350_000,
    createdAt: "2026-04-08T09:00:00.000Z",
  },
  {
    id: "mock-book-5",
    title: "الأدب المفرد",
    description: "كتاب في الآداب والأخلاق جمع فيه الإمام البخاري أحاديث وآثارًا.",
    author: "الإمام البخاري",
    category: "الآداب والأخلاق",
    coverFileName: "",
    pdfFileName: "al-adab-al-mufrad.pdf",
    pdfSize: 3_600_000,
    createdAt: "2026-04-23T09:00:00.000Z",
  },
];

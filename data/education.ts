import type { EducationItem, LocalizedData } from "@/types/portfolio";

export const education: LocalizedData<EducationItem> = {
  en: [
    {
      degree: "BSc in Computer Science & Engineering",
      institution:
        "International University of Business Agriculture and Technology (IUBAT)",
      year: "2023",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Bhawal Badre Alom Govt. College",
      year: "2018",
      result: "Dhaka Board",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Chandana High School & College",
      year: "2016",
      result: "Dhaka Board",
    },
  ],

  bn: [
    {
      degree: "বি.এসসি. ইন কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং",
      institution:
        "ইন্টারন্যাশনাল ইউনিভার্সিটি অব বিজনেস এগ্রিকালচার অ্যান্ড টেকনোলজি (IUBAT)",
      year: "২০২৩",
    },
    {
      degree: "উচ্চ মাধ্যমিক সার্টিফিকেট (HSC)",
      institution: "ভাওয়াল বদরে আলম সরকারি কলেজ",
      year: "২০১৮",
      result: "ঢাকা বোর্ড",
    },
    {
      degree: "মাধ্যমিক স্কুল সার্টিফিকেট (SSC)",
      institution: "চান্দনা হাই স্কুল অ্যান্ড কলেজ",
      year: "২০১৬",
      result: "ঢাকা বোর্ড",
    },
  ],
};

import type { AchievementItem, LocalizedData } from "@/types/portfolio";

export const achievements: LocalizedData<AchievementItem> = {
  en: [
    {
      value: "99.8%",
      title: "Inventory Accuracy",
      description:
        "Maintained reported inventory accuracy through regular stock audits and digital tracking.",
    },
    {
      value: "98%",
      title: "On-time Fulfillment",
      description:
        "Achieved on-time order fulfillment in warehouse operations.",
    },
    {
      value: "20%",
      title: "Faster Processing",
      description:
        "Reduced order processing time through workflow improvements.",
    },
    {
      value: "50+",
      title: "Team Members Trained",
      description:
        "Trained and mentored warehouse assistants in inventory procedures, safety and workflows.",
    },
  ],

  bn: [
    {
      value: "99.8%",
      title: "Inventory Accuracy",
      description:
        "নিয়মিত stock audit ও digital tracking-এর মাধ্যমে reported inventory accuracy বজায় রাখা।",
    },
    {
      value: "98%",
      title: "On-time Fulfillment",
      description: "Warehouse operations-এ সময়মতো order fulfillment অর্জন।",
    },
    {
      value: "20%",
      title: "Processing Time Reduction",
      description: "Workflow উন্নয়নের মাধ্যমে order processing time কমানো।",
    },
    {
      value: "50+",
      title: "Team Members Trained",
      description:
        "Warehouse assistants-দের inventory procedures, safety ও workflow বিষয়ে প্রশিক্ষণ দেওয়া।",
    },
  ],
};

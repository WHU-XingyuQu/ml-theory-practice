import type { LocalizedString } from "@/lib/locale";

type ChapterItem = {
  title: LocalizedString;
  href: string;
};

type Chapter = {
  id: string;
  label: LocalizedString;
  title: LocalizedString;
  description: LocalizedString;
  items: ChapterItem[];
};

export const chapters: Chapter[] = [
  {
    id: "chapter-1",
    label: {
      en: "Chapter 1",
      zh: "第 1 章"
    },
    title: {
      en: "Introduction",
      zh: "课程导论"
    },
    description: {
      en: "Course framing, learning objectives, and the role of data-driven modeling.",
      zh: "课程定位、学习目标，以及数据驱动建模在机器学习中的基本角色。"
    },
    items: [
      {
        title: {
          en: "Introduction",
          zh: "课程导论"
        },
        href: "/docs/chapter-1/introduction"
      }
    ]
  },
  {
    id: "chapter-2",
    label: {
      en: "Chapter 2",
      zh: "第 2 章"
    },
    title: {
      en: "Linear Models",
      zh: "线性模型"
    },
    description: {
      en: "Regression fundamentals, optimization objectives, and the first end-to-end model.",
      zh: "回归基础、优化目标，以及第一个完整的端到端模型。"
    },
    items: [
      {
        title: {
          en: "Linear Regression",
          zh: "线性回归"
        },
        href: "/docs/chapter-2/linear-regression"
      }
    ]
  },
  {
    id: "chapter-3",
    label: {
      en: "Chapter 3",
      zh: "第 3 章"
    },
    title: {
      en: "Decision Trees",
      zh: "决策树"
    },
    description: {
      en: "Feature-based splits, impurity metrics, and interpretable non-linear models.",
      zh: "基于特征的划分、不纯度指标，以及可解释的非线性模型。"
    },
    items: [
      {
        title: {
          en: "Decision Trees",
          zh: "决策树"
        },
        href: "/docs/chapter-3/decision-trees"
      }
    ]
  }
];

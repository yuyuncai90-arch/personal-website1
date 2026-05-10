"use client";
import { useState } from "react";

interface CardData {
  title: string;
  subtitle: string;
  detail: string;
}

const cardData: CardData[] = [
  {
    title: "无锡大学",
    subtitle: "本科 | 环境设计",
    detail: "2019-2023 在校期间主修环境设计，完成多项课程作业与比赛项目。擅长空间布局与视觉呈现，熟悉 CAD/SketchUp/PS/AI 等工具。",
  },
  {
    title: "电商美工实习",
    subtitle: "2023.07-2024.01",
    detail: "负责袜子和雨衣类商品的电商主图、详情页及活动Banner设计，提升页面视觉统一性与转化率，熟悉电商视觉流程与用户导向设计。",
  },
  {
    title: "设计比赛经历",
    subtitle: "2021-2023",
    detail: "参与校内外多项设计比赛，作品涉及空间设计、品牌视觉与插画等，获得优秀奖与参与奖若干，积累实际项目经验与创意表达能力。",
  },
];

export function ExperienceCards() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="flex flex-wrap gap-6 justify-center">
        {cardData.map((card, index) => (
          <div
            key={index}
            className="w-64 bg-white rounded-xl shadow-md cursor-pointer p-5 relative transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-border/20"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            <button
              className={`absolute top-3 right-3 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm transition-opacity duration-300 ${
                openIndex === index ? "opacity-100" : "opacity-0"
              }`}
              onClick={(e) => {
                e.stopPropagation();
                setOpenIndex(null);
              }}
            >
              ×
            </button>
            <div className="font-bold text-lg mb-2 text-foreground">{card.title}</div>
            <div className="text-sm text-muted-foreground">{card.subtitle}</div>
            <div
              className={`mt-4 text-sm text-foreground/80 leading-relaxed transition-all duration-300 overflow-hidden ${
                openIndex === index ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              {card.detail}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

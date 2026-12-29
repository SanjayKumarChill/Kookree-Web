import type { Locale } from "@/lib/locale";

export type SceneId =
  | "entrance"
  | "gate"
  | "ward"
  | "warehouse"
  | "counter"
  | "apron"
  | "corridor"
  | "dock";

export type Clip = {
  id: string;
  title: string;
  camera: string;
  location: string;
  timestamp: string;
  scene: SceneId;
  tags: string[];
  summary: string;
};

type LocalizedClip = Clip & {
  titleZh: string;
  locationZh: string;
  summaryZh: string;
};

const clipRecords: LocalizedClip[] = [
  {
    id: "c1",
    title: "Two people fighting",
    titleZh: "两人打斗",
    camera: "CAM-04",
    location: "Parking lot",
    locationZh: "停车场",
    timestamp: "14-09-2026 Mon 09:28:10",
    scene: "entrance",
    tags: ["fight", "fighting", "people", "person", "two", "parking"],
    summary: "Example clip based on the search shown on kookree.ai: two people fighting.",
    summaryZh: "示例片段，对应 kookree.ai 上展示的搜索：两人打斗。",
  },
  {
    id: "c2",
    title: "Man with backpack",
    titleZh: "背着背包的男士",
    camera: "CAM-11",
    location: "Restricted gate",
    locationZh: "限制闸口",
    timestamp: "14-09-2026 Mon 10:08:29",
    scene: "gate",
    tags: ["backpack", "man", "person", "restricted", "gate", "zone"],
    summary: "Example clip based on the alert phrase shown on kookree.ai: man with backpack.",
    summaryZh: "示例片段，对应 kookree.ai 上展示的告警用语：背着背包的男士。",
  },
  {
    id: "c3",
    title: "Person lying motionless on the ground",
    titleZh: "有人一动不动地躺在地上",
    camera: "CAM-18",
    location: "Hallway",
    locationZh: "走廊",
    timestamp: "15-09-2026 Tue 11:02:24",
    scene: "corridor",
    tags: ["person", "lying", "motionless", "ground", "hallway", "fallen", "fall"],
    summary: "Example clip based on the hallway description shown on kookree.ai.",
    summaryZh: "示例片段，对应 kookree.ai 上展示的走廊描述。",
  },
  {
    id: "c4",
    title: "Cracks on an engine",
    titleZh: "发动机上的裂纹",
    camera: "CAM-40",
    location: "Inspection bay",
    locationZh: "检查工位",
    timestamp: "16-09-2026 Wed 09:55:40",
    scene: "apron",
    tags: ["crack", "cracks", "engine", "inspection", "aircraft"],
    summary: "Example clip based on the engine-inspection note shown on kookree.ai.",
    summaryZh: "示例片段，对应 kookree.ai 上展示的发动机检查说明。",
  },
  {
    id: "c5",
    title: "Goalkeeper",
    titleZh: "守门员",
    camera: "CAM-02",
    location: "Example archive",
    locationZh: "示例资料库",
    timestamp: "16-09-2026 Wed 12:41:08",
    scene: "counter",
    tags: ["goalkeeper", "football", "soccer"],
    summary: "Example search described by Lianhe Zaobao: finding a goalkeeper in a football match video.",
    summaryZh: "联合早报描述的示例搜索：在足球赛视频中找到守门员。",
  },
  {
    id: "c6",
    title: "Man with glasses",
    titleZh: "戴眼镜的男士",
    camera: "CAM-07",
    location: "Example archive",
    locationZh: "示例资料库",
    timestamp: "17-09-2026 Thu 14:16:41",
    scene: "warehouse",
    tags: ["glasses", "man", "person"],
    summary: "Example search described by Lianhe Zaobao: finding a man with glasses.",
    summaryZh: "联合早报描述的示例搜索：找到戴眼镜的男士。",
  },
  {
    id: "c7",
    title: "Man holding laptop",
    titleZh: "手持笔记本电脑的男士",
    camera: "CAM-04",
    location: "Example corridor",
    locationZh: "示例通道",
    timestamp: "18-09-2026 Fri 16:05:52",
    scene: "entrance",
    tags: ["man", "laptop", "holding", "person"],
    summary: "Example clip based on the alert phrase shown on kookree.ai: man holding laptop.",
    summaryZh: "示例片段，对应 kookree.ai 上展示的告警用语：手持笔记本电脑的男士。",
  },
];

export const clips: Clip[] = clipRecords.map((clip) => ({
  id: clip.id,
  title: clip.title,
  camera: clip.camera,
  location: clip.location,
  timestamp: clip.timestamp,
  scene: clip.scene,
  tags: clip.tags,
  summary: clip.summary,
}));

const synonyms: Record<string, string[]> = {
  fighting: ["fight", "fighting"],
  fight: ["fight", "fighting"],
  backpack: ["backpack"],
  glasses: ["glasses"],
  goalkeeper: ["goalkeeper"],
  engine: ["engine"],
  crack: ["crack", "cracks"],
  cracks: ["crack", "cracks"],
  motionless: ["motionless", "lying", "fallen"],
  laptop: ["laptop"],
  hallway: ["hallway"],
};

const chineseTerms: Record<string, string[]> = {
  打斗: ["fight"],
  打架: ["fight"],
  背包: ["backpack"],
  限制: ["restricted"],
  区域: ["zone"],
  眼镜: ["glasses"],
  守门员: ["goalkeeper"],
  发动机: ["engine"],
  引擎: ["engine"],
  裂纹: ["crack"],
  裂缝: ["crack"],
  躺: ["motionless"],
  一动不动: ["motionless"],
  地上: ["ground"],
  走廊: ["hallway"],
  笔记本: ["laptop"],
  电脑: ["laptop"],
  男士: ["man"],
};

const generic = new Set(["person", "people", "two", "man", "人", "人员", "男士"]);

function tokens(query: string) {
  const latin = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 1 && !["the", "and", "with", "near", "than", "in", "at", "of", "a", "to", "on"].includes(word));

  const chinese = Object.keys(chineseTerms).filter((term) => query.includes(term));
  return [...latin, ...chinese];
}

function localizeTimestamp(timestamp: string, locale: Locale) {
  if (locale !== "zh") return timestamp;
  return timestamp
    .replace(" Mon ", " 周一 ")
    .replace(" Tue ", " 周二 ")
    .replace(" Wed ", " 周三 ")
    .replace(" Thu ", " 周四 ")
    .replace(" Fri ", " 周五 ");
}

function localizeClip(clip: LocalizedClip, locale: Locale): Clip {
  if (locale !== "zh") {
    return {
      id: clip.id,
      title: clip.title,
      camera: clip.camera,
      location: clip.location,
      timestamp: localizeTimestamp(clip.timestamp, "en"),
      scene: clip.scene,
      tags: clip.tags,
      summary: clip.summary,
    };
  }
  return {
    id: clip.id,
    title: clip.titleZh,
    camera: clip.camera,
    location: clip.locationZh,
    timestamp: localizeTimestamp(clip.timestamp, "zh"),
    scene: clip.scene,
    tags: clip.tags,
    summary: clip.summaryZh,
  };
}

export function searchClips(query: string, locale: Locale = "en") {
  const words = tokens(query);
  if (words.length === 0) return [];
  const distinctive = words.filter((word) => !generic.has(word));
  const keys = distinctive.length > 0 ? distinctive : words;

  const scored = clipRecords
    .map((clip) => {
      let score = 0;
      for (const word of keys) {
        const expanded = chineseTerms[word] ?? synonyms[word] ?? [word];
        if (
          expanded.some(
            (item) =>
              clip.tags.includes(item) ||
              clip.title.toLowerCase().includes(item) ||
              clip.titleZh.includes(word) ||
              clip.summaryZh.includes(word),
          )
        ) {
          score += 1;
        }
      }
      return { clip, score };
    })
    .filter((item) => item.score >= Math.min(2, keys.length))
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 3).map((item) => localizeClip(item.clip, locale));
}

export function incidentSummary(query: string, results: ReturnType<typeof searchClips>, locale: Locale = "en") {
  if (results.length === 0) {
    return locale === "zh"
      ? `示例资料中没有与“${query}”匹配的片段。请改用更短的描述。`
      : `No example clips match “${query}”. Try a shorter description.`;
  }
  const top = results[0];
  if (locale === "zh") {
    return `示意结果：为“${query}”找到 ${results.length} 个示例时刻。首个匹配来自摄像头 ${top.camera}，地点 ${top.location}，时间 ${top.timestamp}。${top.summary}`;
  }
  return `Illustration: ${results.length} example moment${results.length === 1 ? "" : "s"} for “${query}”. First match is ${top.camera} at ${top.location}, ${top.timestamp}. ${top.summary}`;
}

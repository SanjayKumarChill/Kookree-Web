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
    title: "Two people in a physical altercation",
    titleZh: "两人发生肢体冲突",
    camera: "CAM-04",
    location: "Main entrance",
    locationZh: "主入口",
    timestamp: "18-09-2026 Mon 09:28:10",
    scene: "entrance",
    tags: ["fight", "fighting", "people", "person", "entrance", "altercation", "two"],
    summary: "Two people engaged in a physical altercation just inside the main entrance.",
    summaryZh: "两人在主入口内侧发生肢体冲突。",
  },
  {
    id: "c2",
    title: "Person with backpack at restricted gate",
    titleZh: "限制闸口附近背着背包的人",
    camera: "CAM-11",
    location: "Restricted gate",
    locationZh: "限制闸口",
    timestamp: "18-09-2026 Mon 10:08:29",
    scene: "gate",
    tags: ["backpack", "person", "restricted", "gate", "zone", "carrying"],
    summary: "A person carrying a backpack approached the restricted gate and paused at the barrier.",
    summaryZh: "一名背着背包的人走近限制闸口，并在闸栏前停留。",
  },
  {
    id: "c3",
    title: "Fall detected in care ward",
    titleZh: "护理病房检测到跌倒",
    camera: "CAM-22",
    location: "Care ward corridor",
    locationZh: "护理病房走廊",
    timestamp: "18-09-2026 Tue 11:02:24",
    scene: "ward",
    tags: ["fall", "fallen", "care", "ward", "corridor", "person", "elder"],
    summary: "A person fell in the care ward corridor and remained on the floor.",
    summaryZh: "有人在护理病房走廊跌倒，并仍倒在地上。",
  },
  {
    id: "c4",
    title: "Forklift entering pedestrian lane",
    titleZh: "叉车进入行人通道",
    camera: "CAM-07",
    location: "Warehouse lane",
    locationZh: "仓库通道",
    timestamp: "18-09-2026 Tue 14:16:41",
    scene: "warehouse",
    tags: ["forklift", "pedestrian", "lane", "warehouse", "vehicle", "safety"],
    summary: "A forklift crossed into the marked pedestrian lane while staff were nearby.",
    summaryZh: "叉车驶入标示的行人通道，附近有工作人员。",
  },
  {
    id: "c5",
    title: "Queue longer than five people",
    titleZh: "排队超过五人",
    camera: "CAM-02",
    location: "Service counter",
    locationZh: "服务柜台",
    timestamp: "18-09-2026 Wed 12:41:08",
    scene: "counter",
    tags: ["queue", "line", "counter", "people", "five", "5", "longer"],
    summary: "The service counter queue extended past five people during the lunch peak.",
    summaryZh: "午餐高峰期间，服务柜台排队人数超过五人。",
  },
  {
    id: "c6",
    title: "Unattended bag near entrance",
    titleZh: "入口附近无人看管的包",
    camera: "CAM-04",
    location: "Main entrance",
    locationZh: "主入口",
    timestamp: "18-09-2026 Wed 16:05:52",
    scene: "entrance",
    tags: ["bag", "unattended", "entrance", "backpack", "left"],
    summary: "A bag was left unattended beside the entrance turnstile.",
    summaryZh: "入口闸机旁有一个无人看管的包。",
  },
  {
    id: "c7",
    title: "Staff without high-visibility vest",
    titleZh: "工作人员未穿反光背心",
    camera: "CAM-07",
    location: "Warehouse lane",
    locationZh: "仓库通道",
    timestamp: "18-09-2026 Thu 08:19:33",
    scene: "warehouse",
    tags: ["ppe", "vest", "safety", "staff", "warehouse", "without"],
    summary: "A staff member entered the warehouse lane without a high-visibility vest.",
    summaryZh: "一名工作人员未穿反光背心进入仓库通道。",
  },
  {
    id: "c8",
    title: "Vessel loitering near restricted berth",
    titleZh: "船只在限制泊位附近徘徊",
    camera: "CAM-31",
    location: "Harbour berth",
    locationZh: "港口泊位",
    timestamp: "18-09-2026 Thu 21:44:17",
    scene: "dock",
    tags: ["vessel", "boat", "loitering", "restricted", "berth", "maritime", "harbour"],
    summary: "A small vessel remained close to the restricted berth after hours.",
    summaryZh: "一艘小型船只在非工作时间仍停留在限制泊位附近。",
  },
  {
    id: "c9",
    title: "Person in corridor after hours",
    titleZh: "非工作时间走廊有人",
    camera: "CAM-18",
    location: "East corridor",
    locationZh: "东侧走廊",
    timestamp: "18-09-2026 Fri 01:12:06",
    scene: "corridor",
    tags: ["person", "corridor", "after", "hours", "night", "intrusion"],
    summary: "A person moved through the east corridor outside operating hours.",
    summaryZh: "有人在运营时间以外经过东侧走廊。",
  },
  {
    id: "c10",
    title: "Ground crew near aircraft engine",
    titleZh: "地勤人员靠近飞机发动机",
    camera: "CAM-40",
    location: "MRO bay",
    locationZh: "维修机库",
    timestamp: "18-09-2026 Fri 09:55:40",
    scene: "apron",
    tags: ["aircraft", "engine", "mro", "inspection", "crew", "aviation"],
    summary: "Ground crew conducted a close inspection beside an aircraft engine.",
    summaryZh: "地勤人员在飞机发动机旁进行近距离检查。",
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

export const presetQueries = [
  "Two people fighting near entrance",
  "Person with backpack in restricted zone",
  "Fall detected in care ward",
  "Forklift entering pedestrian lane",
  "Queue longer than 5 people at counter",
] as const;

const synonyms: Record<string, string[]> = {
  fighting: ["fight", "altercation", "fighting"],
  fight: ["fight", "fighting", "altercation"],
  backpack: ["backpack"],
  bag: ["bag", "unattended"],
  unattended: ["unattended", "bag"],
  restricted: ["restricted"],
  zone: ["zone"],
  gate: ["gate"],
  fall: ["fall", "fallen"],
  fallen: ["fall", "fallen"],
  forklift: ["forklift"],
  queue: ["queue", "line"],
  ppe: ["ppe", "vest", "safety"],
  vessel: ["vessel", "boat", "maritime"],
};

const chineseTerms: Record<string, string[]> = {
  打斗: ["fight"],
  打架: ["fight"],
  冲突: ["fight", "altercation"],
  入口: ["entrance"],
  背包: ["backpack"],
  限制: ["restricted"],
  区域: ["zone"],
  闸口: ["gate"],
  跌倒: ["fall"],
  摔倒: ["fall"],
  病房: ["ward", "care"],
  护理: ["care"],
  叉车: ["forklift"],
  行人: ["pedestrian"],
  通道: ["lane"],
  排队: ["queue"],
  柜台: ["counter"],
  无人: ["unattended"],
  看管: ["unattended"],
  背心: ["vest", "ppe"],
  船只: ["vessel"],
  泊位: ["berth"],
  走廊: ["corridor"],
  发动机: ["engine"],
  飞机: ["aircraft"],
  地勤: ["crew"],
};

const generic = new Set(["person", "people", "two", "staff", "longer", "detected", "entering", "carrying", "人", "人员"]);

function tokens(query: string) {
  const latin = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 1 && !["the", "and", "with", "near", "than", "in", "at", "of", "a", "to"].includes(word));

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
    .replace(" Fri ", " 周五 ")
    .replace(" Sat ", " 周六 ")
    .replace(" Sun ", " 周日 ");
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
      const confidence = Math.min(96, 74 + score * 7 + (score === keys.length ? 6 : 0));
      return { clip, score, confidence };
    })
    .filter((item) => item.score >= Math.min(2, keys.length))
    .sort((a, b) => b.score - a.score || b.confidence - a.confidence);

  return scored.slice(0, 3).map((item, index) => ({
    ...localizeClip(item.clip, locale),
    confidence: Math.max(82, item.confidence - index * 5),
  }));
}

export function incidentSummary(query: string, results: ReturnType<typeof searchClips>, locale: Locale = "en") {
  if (results.length === 0) {
    return locale === "zh"
      ? `没有找到与“${query}”足够匹配的结果。请改用更短的描述，说明人物、物体或动作。`
      : `No confident matches for “${query}”. Try a shorter description of people, objects, or actions.`;
  }
  const top = results[0];
  if (locale === "zh") {
    return `Sensemaker 为“${query}”匹配到 ${results.length} 个时刻。最高置信度：${top.confidence}%，摄像头 ${top.camera}，地点 ${top.location}，时间 ${top.timestamp}。${top.summary}`;
  }
  return `Sensemaker matched ${results.length} moment${results.length === 1 ? "" : "s"} for “${query}”. Highest confidence: ${top.confidence}% on ${top.camera} at ${top.location}, ${top.timestamp}. ${top.summary}`;
}

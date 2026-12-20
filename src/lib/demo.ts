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

export const clips: Clip[] = [
  {
    id: "c1",
    title: "Two people in a physical altercation",
    camera: "CAM-04",
    location: "Main entrance",
    timestamp: "18-09-2026 Mon 09:28:10",
    scene: "entrance",
    tags: ["fight", "fighting", "people", "person", "entrance", "altercation", "two"],
    summary: "Two people engaged in a physical altercation just inside the main entrance.",
  },
  {
    id: "c2",
    title: "Person with backpack at restricted gate",
    camera: "CAM-11",
    location: "Restricted gate",
    timestamp: "18-09-2026 Mon 10:08:29",
    scene: "gate",
    tags: ["backpack", "person", "restricted", "gate", "zone", "carrying"],
    summary: "A person carrying a backpack approached the restricted gate and paused at the barrier.",
  },
  {
    id: "c3",
    title: "Fall detected in care ward",
    camera: "CAM-22",
    location: "Care ward corridor",
    timestamp: "18-09-2026 Tue 11:02:24",
    scene: "ward",
    tags: ["fall", "fallen", "care", "ward", "corridor", "person", "elder"],
    summary: "A person fell in the care ward corridor and remained on the floor.",
  },
  {
    id: "c4",
    title: "Forklift entering pedestrian lane",
    camera: "CAM-07",
    location: "Warehouse lane",
    timestamp: "18-09-2026 Tue 14:16:41",
    scene: "warehouse",
    tags: ["forklift", "pedestrian", "lane", "warehouse", "vehicle", "safety"],
    summary: "A forklift crossed into the marked pedestrian lane while staff were nearby.",
  },
  {
    id: "c5",
    title: "Queue longer than five people",
    camera: "CAM-02",
    location: "Service counter",
    timestamp: "18-09-2026 Wed 12:41:08",
    scene: "counter",
    tags: ["queue", "line", "counter", "people", "five", "5", "longer"],
    summary: "The service counter queue extended past five people during the lunch peak.",
  },
  {
    id: "c6",
    title: "Unattended bag near entrance",
    camera: "CAM-04",
    location: "Main entrance",
    timestamp: "18-09-2026 Wed 16:05:52",
    scene: "entrance",
    tags: ["bag", "unattended", "entrance", "backpack", "left"],
    summary: "A bag was left unattended beside the entrance turnstile.",
  },
  {
    id: "c7",
    title: "Staff without high-visibility vest",
    camera: "CAM-07",
    location: "Warehouse lane",
    timestamp: "18-09-2026 Thu 08:19:33",
    scene: "warehouse",
    tags: ["ppe", "vest", "safety", "staff", "warehouse", "without"],
    summary: "A staff member entered the warehouse lane without a high-visibility vest.",
  },
  {
    id: "c8",
    title: "Vessel loitering near restricted berth",
    camera: "CAM-31",
    location: "Harbour berth",
    timestamp: "18-09-2026 Thu 21:44:17",
    scene: "dock",
    tags: ["vessel", "boat", "loitering", "restricted", "berth", "maritime", "harbour"],
    summary: "A small vessel remained close to the restricted berth after hours.",
  },
  {
    id: "c9",
    title: "Person in corridor after hours",
    camera: "CAM-18",
    location: "East corridor",
    timestamp: "18-09-2026 Fri 01:12:06",
    scene: "corridor",
    tags: ["person", "corridor", "after", "hours", "night", "intrusion"],
    summary: "A person moved through the east corridor outside operating hours.",
  },
  {
    id: "c10",
    title: "Ground crew near aircraft engine",
    camera: "CAM-40",
    location: "MRO bay",
    timestamp: "18-09-2026 Fri 09:55:40",
    scene: "apron",
    tags: ["aircraft", "engine", "mro", "inspection", "crew", "aviation"],
    summary: "Ground crew conducted a close inspection beside an aircraft engine.",
  },
];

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

const generic = new Set(["person", "people", "two", "staff", "longer", "detected", "entering", "carrying"]);

function tokens(query: string) {
  return query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 1 && !["the", "and", "with", "near", "than", "in", "at", "of", "a", "to"].includes(word));
}

export function searchClips(query: string) {
  const words = tokens(query);
  if (words.length === 0) return [];
  const distinctive = words.filter((word) => !generic.has(word));
  const keys = distinctive.length > 0 ? distinctive : words;

  const scored = clips
    .map((clip) => {
      let score = 0;
      for (const word of keys) {
        const expanded = synonyms[word] ?? [word];
        if (expanded.some((item) => clip.tags.includes(item) || clip.title.toLowerCase().includes(item))) {
          score += 1;
        }
      }
      const confidence = Math.min(96, 74 + score * 7 + (score === keys.length ? 6 : 0));
      return { clip, score, confidence };
    })
    .filter((item) => item.score >= Math.min(2, keys.length))
    .sort((a, b) => b.score - a.score || b.confidence - a.confidence);

  return scored.slice(0, 3).map((item, index) => ({
    ...item.clip,
    confidence: Math.max(82, item.confidence - index * 5),
  }));
}

export function incidentSummary(query: string, results: ReturnType<typeof searchClips>) {
  if (results.length === 0) {
    return `No confident matches for “${query}”. Try a shorter description of people, objects, or actions.`;
  }
  const top = results[0];
  return `Sensemaker matched ${results.length} moment${results.length === 1 ? "" : "s"} for “${query}”. Highest confidence: ${top.confidence}% on ${top.camera} at ${top.location}, ${top.timestamp}. ${top.summary}`;
}

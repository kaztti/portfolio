export interface WorkLink {
  label: string;
  href: string;
}

export interface Work {
  id: string;
  title: string;
  tweetUrl: string;
  date: string;
  inProgress?: boolean;
  description?: string;
  tags?: string[];
  links?: WorkLink[];
  skills?: string[];
}

export interface WorkSection {
  id: string;
  title: string;
  items: Work[];
}

export const workSections: WorkSection[] = [
  {
    id: "plugin",
    title: "プラグイン",
    items: [
      {
        id: "realistic-paintings",
        title: "絵画にリアルな写真を追加",
        tweetUrl: "https://x.com/kaz_tti/status/2110030895059177871",
        date: "2026.10.14",
        tags: ["プラグイン", "リソースパック", "bootstrap"],
        skills: ["mc-plugin", "java"],
      },
      {
        id: "sulfur-magma-cube",
        title: "マグマキューブをサルファー化",
        tweetUrl: "https://x.com/kaz_tti/status/2105999558291730641",
        date: "2026.10.02",
        tags: ["プラグイン"],
        skills: ["mc-plugin", "java"],
      },
    ],
  },
  {
    id: "datapack",
    title: "データパック・コマンド",
    items: [],
  },
  {
    id: "mod",
    title: "Mod",
    items: [],
  },
];

export const allWorks = workSections.flatMap(({ items }) => items);

export const latestWorkId = [...allWorks].sort((a, b) => b.date.localeCompare(a.date))[0]?.id ?? null;

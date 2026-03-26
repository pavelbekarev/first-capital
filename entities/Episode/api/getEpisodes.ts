import { EpisodeData } from "../model/types";

const staticEpisodes: EpisodeData[] = [
  {
    id: 1,
    logo: "",
    title: "Заголовок",
    description: "Текст",
    videoLink: "",
  },
  {
    id: 2,
    logo: "",
    title: "Заголовок",
    description: "Текст",
    videoLink: "",
  },
  {
    id: 3,
    logo: "",
    title: "Заголовок",
    description: "Текст",
    videoLink: "",
  },
  {
    id: 4,
    logo: "",
    title: "Заголовок",
    description: "Текст",
    videoLink: "",
  },
];

export async function getEpisodes(): Promise<EpisodeData[]> {
  return staticEpisodes;
}

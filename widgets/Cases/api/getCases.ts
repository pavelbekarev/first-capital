import { CaseData } from "../model/types";

const staticCases: CaseData[] = [
  {
    id: 1,
    title: "Ординарная",
    description:
      "текстовый блок с кратким резюметекстовый блок с кратким резюметекстовый блок с кратким ",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 2,
    title: "Ленинский 92",
    description:
      "текстовый блок с кратким резюметекстовый блок с кратким резюметекстовый блок с кратким ",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 3,
    title: "Вер31",
    description:
      "текстовый блок с кратким резюметекстовый блок с кратким резюметекстовый блок с кратким ",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 4,
    title: "ЮГ14",
    description:
      "текстовый блок с кратким резюметекстовый блок с кратким резюметекстовый блок с кратким ",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
];

export async function getCases(): Promise<CaseData[]> {
  return staticCases;
}

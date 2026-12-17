import { deities, pictures, words } from "./catalog";
import type { Store } from "../services/state";

export const portraits = [
  ...Object.values(deities),
  {
    id: "gayatri",
    name: words("माँ गायत्री", "Maa Gayatri"),
    image: pictures.gayatri,
  },
];
export const backdrops = [
  {
    id: "gold",
    name: words("स्वर्ण मंदिर", "Golden shrine"),
    image: require("../../assets/mandir/gold.jpg"),
  },
  {
    id: "moon",
    name: words("चाँदनी", "Moonlight"),
    image: require("../../assets/mandir/moon.jpg"),
  },
  {
    id: "dawn",
    name: words("हिमालय", "Himalayas"),
    image: require("../../assets/mandir/dawn.jpg"),
  },
];

export function getMandir(saved: Store["mandir"]) {
  return {
    deity: portraits.find((p) => p.id === saved?.deity) ?? deities.ganesha,
    backdrop: backdrops.find((b) => b.id === saved?.backdrop) ?? backdrops[0],
  };
}

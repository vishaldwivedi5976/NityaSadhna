import { deities, words } from "./catalog";
import type { Store } from "../services/state";

// The selected form has its own portrait but can share an existing jap counter.
function form(
  id: string,
  image: number,
  name = deities[id].name,
  chantId = id,
) {
  return { id, image, name, chantId };
}
const groups = [
  {
    title: words("लड्डू गोपाल और बाल कृष्ण", "Laddu Gopal & Bal Krishna Forms"),
    items: [
      form(
        "laddu-gopal",
        require("../../assets/mandir/idols/laddu-gopal.webp"),
        words("लड्डू गोपाल", "Laddu Gopal"),
        "krishna",
      ),
      form(
        "makhan-chor",
        require("../../assets/mandir/idols/makhan-chor.webp"),
        words("माखन चोर", "Makhan Chor"),
        "krishna",
      ),
      form(
        "bal-krishna",
        require("../../assets/mandir/idols/bal-krishna.webp"),
        words("बाल कृष्ण", "Bal Krishna"),
        "krishna",
      ),
      form("krishna", require("../../assets/mandir/idols/krishna.webp")),
    ],
  },
  {
    title: words("श्री राम और अयोध्या", "Shri Ram & Ayodhya Forms"),
    items: [
      form(
        "ram-lalla",
        require("../../assets/mandir/idols/ram-lalla.webp"),
        words("रामलला अयोध्या", "Ram Lalla Ayodhya"),
        "ram",
      ),
      form("ram", require("../../assets/mandir/idols/ram.webp")),
      form(
        "sita-ram",
        require("../../assets/mandir/idols/sita-ram.webp"),
        words("सीता राम", "Sita Ram"),
        "ram",
      ),
      form(
        "ram-darbar",
        require("../../assets/mandir/idols/ram-darbar.webp"),
        words("राम दरबार", "Ram Darbar"),
        "ram",
      ),
    ],
  },
  {
    title: words("देवी स्वरूप", "Goddess Forms (Devi)"),
    items: [
      form("durga", require("../../assets/mandir/idols/durga.webp")),
      form("lakshmi", require("../../assets/mandir/idols/lakshmi.webp")),
      form("saraswati", require("../../assets/mandir/idols/saraswati.webp")),
      form("parvati", require("../../assets/mandir/idols/parvati.webp")),
    ],
  },
  {
    title: words("भगवान शिव के स्वरूप", "Lord Shiva Forms"),
    items: [
      form("shiva", require("../../assets/mandir/idols/shiva.webp")),
      form(
        "shivling",
        require("../../assets/mandir/idols/shivling.webp"),
        words("शिवलिंग", "Shivling"),
        "shiva",
      ),
      form(
        "nataraja",
        require("../../assets/mandir/idols/nataraja.webp"),
        words("नटराज", "Nataraja"),
        "shiva",
      ),
      form(
        "bhairav",
        require("../../assets/mandir/idols/bhairav.webp"),
        words("काल भैरव", "Kaal Bhairav"),
        "shiva",
      ),
    ],
  },
  {
    title: words("श्री गणेश के स्वरूप", "Lord Ganesha Forms"),
    items: [
      form("ganesha", require("../../assets/mandir/idols/ganesha.webp")),
      form(
        "siddhivinayak",
        require("../../assets/mandir/idols/siddhivinayak.webp"),
        words("सिद्धिविनायक", "Siddhivinayak"),
        "ganesha",
      ),
      form(
        "bal-ganesha",
        require("../../assets/mandir/idols/bal-ganesha.webp"),
        words("बाल गणेश", "Bal Ganesha"),
        "ganesha",
      ),
      form(
        "lalbaugcha",
        require("../../assets/mandir/idols/lalbaugcha.webp"),
        words("लालबाग के राजा", "Lalbaugcha Raja"),
        "ganesha",
      ),
    ],
  },
  {
    title: words("हनुमान जी के स्वरूप", "Hanuman Forms"),
    items: [
      form("hanuman", require("../../assets/mandir/idols/hanuman.webp")),
      form(
        "bhakt-hanuman",
        require("../../assets/mandir/idols/bhakt-hanuman.webp"),
        words("भक्त हनुमान", "Bhakt Hanuman"),
        "hanuman",
      ),
      form(
        "panchmukhi",
        require("../../assets/mandir/idols/panchmukhi.webp"),
        words("पंचमुखी हनुमान", "Panchmukhi Hanuman"),
        "hanuman",
      ),
      form(
        "maruti",
        require("../../assets/mandir/idols/maruti.webp"),
        words("संजीवनी हनुमान", "Sanjeevani Hanuman"),
        "hanuman",
      ),
    ],
  },
  {
    title: words("अन्य दिव्य स्वरूप", "Other Divine Forms"),
    items: [
      form("vishnu", require("../../assets/mandir/idols/vishnu.webp")),
      form(
        "balaji",
        require("../../assets/mandir/idols/balaji.webp"),
        words("बालाजी", "Balaji"),
        "vishnu",
      ),
      form(
        "jagannath",
        require("../../assets/mandir/idols/jagannath.webp"),
        words("जगन्नाथ", "Jagannath"),
        "krishna",
      ),
      form(
        "khatu-shyam",
        require("../../assets/mandir/idols/khatu-shyam.webp"),
        words("खाटू श्याम", "Khatu Shyam"),
        "krishna",
      ),
      form("surya", require("../../assets/mandir/idols/surya.webp")),
      form("shani", require("../../assets/mandir/idols/shani.webp")),
      form(
        "gayatri",
        require("../../assets/mandir/idols/gayatri.webp"),
        words("माँ गायत्री", "Maa Gayatri"),
      ),
      form(
        "brahma",
        require("../../assets/mandir/idols/brahma.webp"),
        words("ब्रह्मा जी", "Brahma"),
      ),
    ],
  },
];
const portraits = groups.flatMap((group) => group.items);
export const findPortrait = (id: string) =>
  portraits.find((item) => item.id === id);
const popular = ["shiva", "ganesha", "vishnu", "hanuman"].map((id) =>
  findPortrait(id)!,
);
export const deityGroups = [
  { title: words("लोकप्रिय देवी-देवता", "Popular Deities"), items: popular },
  ...groups,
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
    deity: findPortrait(saved?.deity ?? "ganesha") ?? findPortrait("ganesha")!,
    backdrop: backdrops.find((b) => b.id === saved?.backdrop) ?? backdrops[0],
  };
}

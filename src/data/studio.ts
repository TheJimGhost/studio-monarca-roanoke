import type { ImageMetadata } from "astro";

import interiorStations from "../assets/studio/interior-stations.jpg";
import interiorMain from "../assets/studio/interior-main.jpg";
import doorSign from "../assets/studio/door-sign.jpg";
import exteriorMarquee from "../assets/studio/exterior-marquee.jpg";
import logoImg from "../assets/studio/logo.jpg";
import cutTaper from "../assets/studio/cut-taper.jpg";
import cutSkinFade from "../assets/studio/cut-skin-fade.jpg";
import cutBeardLineup from "../assets/studio/cut-beard-lineup.jpg";
import cutBeardSkin from "../assets/studio/cut-beard-skin.jpg";
import cutRazorDesign from "../assets/studio/cut-razor-design.jpg";
import cutCurlyFade from "../assets/studio/cut-curly-fade.jpg";
import cutClassicPart from "../assets/studio/cut-classic-part.jpg";
import cutDropFade from "../assets/studio/cut-drop-fade.jpg";
import cutKidsFade from "../assets/studio/cut-kids-fade.jpg";
import cutCrossDesign from "../assets/studio/cut-cross-design.jpg";

export const STUDIO_IMAGES = {
  interiorStations,
  interiorMain,
  doorSign,
  exteriorMarquee,
  logo: logoImg,
};

export const STUDIO = {
  name: "Studio Monarca Barbershop",
  shortName: "Studio Monarca",
  legalName: "Studio Monarca LLC",
  tagline: "Premium Cut & Shave",
  phoneDisplay: "(540) 819-4889",
  phoneHref: "tel:+15408194889",
  phoneE164: "+15408194889",
  street: "5132 Williamson Rd",
  city: "Roanoke",
  state: "VA",
  zip: "24012",
  fullAddress: "5132 Williamson Rd, Roanoke, VA 24012",
  plusCode: "82CV+6X Roanoke, Virginia",
  socialHandle: "@ Studio Monarca",
  lat: 37.3205,
  lng: -79.9551,
  rating: "5.0",
  reviewCount: 16,
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Studio+Monarca+5132+Williamson+Rd+Roanoke+VA+24012",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=5132+Williamson+Rd,+Roanoke,+VA+24012",
  osmEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-79.9615%2C37.3168%2C-79.9485%2C37.3242&layer=mapnik&marker=37.3205%2C-79.9551",
};

export interface HoursRow {
  dayIndex: number;
  i18nKey: string;
  label: string;
  hours: string;
}

export const HOURS_ROWS: HoursRow[] = [
  { dayIndex: 1, i18nKey: "dayMon", label: "Monday", hours: "8:00 AM – 7:00 PM" },
  { dayIndex: 2, i18nKey: "dayTue", label: "Tuesday", hours: "8:00 AM – 7:00 PM" },
  { dayIndex: 3, i18nKey: "dayWed", label: "Wednesday", hours: "8:00 AM – 7:00 PM" },
  { dayIndex: 4, i18nKey: "dayThu", label: "Thursday", hours: "8:00 AM – 7:00 PM" },
  { dayIndex: 5, i18nKey: "dayFri", label: "Friday", hours: "8:00 AM – 8:00 PM" },
  { dayIndex: 6, i18nKey: "daySat", label: "Saturday", hours: "8:00 AM – 7:00 PM" },
  { dayIndex: 0, i18nKey: "daySun", label: "Sunday", hours: "9:00 AM – 5:00 PM" },
];

export interface CraftItem {
  index: string;
  titleKey: string;
  textKey: string;
  title: string;
  text: string;
  image: ImageMetadata;
  alt: string;
}

export const CRAFT_ITEMS: CraftItem[] = [
  {
    index: "01",
    titleKey: "craft1Title",
    textKey: "craft1Text",
    title: "Skin, Taper & Drop Fades",
    text: "Seamless zero-blends, low blowout tapers, burst fades, and classic side parts tailored to your hair texture and head shape.",
    image: cutSkinFade,
    alt: "Smooth mid skin fade with textured styled top completed at Studio Monarca",
  },
  {
    index: "02",
    titleKey: "craft2Title",
    textKey: "craft2Text",
    title: "Straight-Razor Beard Work",
    text: "Symmetrical cheek lines, clean neck sculpting, faded sideburns, and crisp straight-razor edge-ups built to hold their shape.",
    image: cutBeardSkin,
    alt: "Precision skin fade and full sculpted beard blend at Studio Monarca",
  },
  {
    index: "03",
    titleKey: "craft3Title",
    textKey: "craft3Text",
    title: "Custom Razor Designs",
    text: "Freehand geometric lines, waves, cross detailing, and custom temple artwork etched cleanly into fresh fades for adults and kids.",
    image: cutRazorDesign,
    alt: "Custom shaved wave razor art design on a fade at Studio Monarca",
  },
  {
    index: "04",
    titleKey: "craft4Title",
    textKey: "craft4Text",
    title: "Scissor Cuts & Youth Styles",
    text: "Patient, detail-driven scissor cuts, curly texture shaping, military cuts, and family-friendly kids' fades in a welcoming atmosphere.",
    image: cutClassicPart,
    alt: "Classic hard-part scissor cut and smooth skin fade at Studio Monarca",
  },
];

export interface ServiceItem {
  categories: string;
  tagKey: string;
  tagLabel: string;
  tagHighlight?: boolean;
  nameKey: string;
  name: string;
  descKey: string;
  desc: string;
  price: string;
  duration: string;
  optionValue: string;
}

export const SERVICES: ServiceItem[] = [
  {
    categories: "cuts",
    tagKey: "tagSignature",
    tagLabel: "Signature",
    nameKey: "srv1Name",
    name: "Skin Fade / Taper / Drop Fade",
    descKey: "srv1Desc",
    desc: "Precision skin, taper, mid-drop, or burst fade blended cleanly into styled scissor or textured top work, finished with a crisp razor line-up.",
    price: "$30–$40",
    duration: "40–50 min",
    optionValue: "Skin Fade / Taper / Drop Fade",
  },
  {
    categories: "cuts beard",
    tagKey: "tagMostPopular",
    tagLabel: "Most Requested",
    tagHighlight: true,
    nameKey: "srv2Name",
    name: "The Monarca Cut & Beard",
    descKey: "srv2Desc",
    desc: "Our flagship full session: custom fade or scissor cut paired with full beard sculpting, cheek and neck razor detailing, and finished styling.",
    price: "$40–$50",
    duration: "50–60 min",
    optionValue: "The Monarca Cut & Beard",
  },
  {
    categories: "cuts",
    tagKey: "tagClassic",
    tagLabel: "Classic",
    nameKey: "srv3Name",
    name: "Custom Scissor & Executive Cut",
    descKey: "srv3Desc",
    desc: "All-scissor shaping, classic side part, curly texture control, or military cut tailored to grow out evenly between visits.",
    price: "$30–$40",
    duration: "40–45 min",
    optionValue: "Custom Scissor & Executive Cut",
  },
  {
    categories: "beard",
    tagKey: "tagRazor",
    tagLabel: "Straight Razor",
    nameKey: "srv4Name",
    name: "Beard Sculpt & Razor Line-Up",
    descKey: "srv4Desc",
    desc: "Detailed beard maintenance, sideburn fade-in, symmetrical mustache and cheek lines, and straight-razor finish.",
    price: "$20–$30",
    duration: "20–30 min",
    optionValue: "Beard Sculpt & Razor Line-Up",
  },
  {
    categories: "beard",
    tagKey: "tagShave",
    tagLabel: "Traditional",
    nameKey: "srv5Name",
    name: "Straight-Razor Shave / Head Shave",
    descKey: "srv5Desc",
    desc: "Close, soothing straight-razor face or full head shave executed with steady control and skin-calming finish.",
    price: "$30–$40",
    duration: "30–40 min",
    optionValue: "Straight-Razor Shave / Head Shave",
  },
  {
    categories: "specialty",
    tagKey: "tagFamily",
    tagLabel: "Family Favorite",
    nameKey: "srv6Name",
    name: "Kids' Cuts & Custom Razor Art",
    descKey: "srv6Desc",
    desc: "Sharp kids' skin fades, textured crops, mohawks, and optional custom shaved lines, waves, or cross designs in a patient, kid-friendly chair.",
    price: "$20–$35",
    duration: "30–40 min",
    optionValue: "Kids' Cuts & Custom Razor Art",
  },
];

export interface GalleryPhoto {
  category: "fades" | "beards" | "designs" | "shop";
  label: string;
  caption: string;
  alt: string;
  image: ImageMetadata;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    category: "fades",
    label: "Low Taper Fade & Flow",
    caption: "Low Taper Fade & Scissor Flow — Studio Monarca",
    alt: "Low taper fade with smooth scissor flow",
    image: cutTaper,
  },
  {
    category: "beards",
    label: "Razor Line-Up & Beard",
    caption: "Razor Line-Up, Waves & Sculpted Beard",
    alt: "Sharp temple line-up, waves, and sculpted beard",
    image: cutBeardLineup,
  },
  {
    category: "fades",
    label: "Mid Skin Fade",
    caption: "Mid Skin Fade with Textured Top",
    alt: "Mid skin fade with textured styled top",
    image: cutSkinFade,
  },
  {
    category: "beards",
    label: "Skin Fade & Full Beard",
    caption: "Skin Fade Blended Into Full Sculpted Beard",
    alt: "Skin fade seamlessly blended into full beard",
    image: cutBeardSkin,
  },
  {
    category: "designs",
    label: "Custom Wave Razor Art",
    caption: "Custom Freehand Wave Razor Design",
    alt: "Custom shaved wave razor art design on fade",
    image: cutRazorDesign,
  },
  {
    category: "fades",
    label: "Curly Blowout Taper",
    caption: "Curly Top Blowout Taper Fade",
    alt: "Curly top blowout taper fade",
    image: cutCurlyFade,
  },
  {
    category: "fades",
    label: "Classic Hard-Part Fade",
    caption: "Classic Side Part & Zero Fade",
    alt: "Classic side part with crisp zero fade",
    image: cutClassicPart,
  },
  {
    category: "fades",
    label: "Low Blowout Taper",
    caption: "Textured Low Drop Taper",
    alt: "Textured curly top with clean low taper",
    image: cutDropFade,
  },
  {
    category: "designs",
    label: "Youth High Skin Fade",
    caption: "Youth High Skin Fade & Textured Crop",
    alt: "Boy's crisp high skin fade with textured top",
    image: cutKidsFade,
  },
  {
    category: "designs",
    label: "Cross Razor Detail",
    caption: "Mid Fade with Cross Razor Detail",
    alt: "Mid fade with shaved cross detail behind the ear",
    image: cutCrossDesign,
  },
  {
    category: "shop",
    label: "Inside 5132 Williamson Rd",
    caption: "Five Chairs Under Hexagonal Studio Lighting",
    alt: "Studio Monarca interior showing hexagonal LED ceiling lights and five barber chairs",
    image: interiorStations,
  },
  {
    category: "shop",
    label: "Williamson Rd Sign",
    caption: "Studio Monarca Williamson Rd Marquee Sign",
    alt: "Studio Monarca outdoor marquee sign on Williamson Road",
    image: exteriorMarquee,
  },
];

export interface ReviewItem {
  badge: string;
  quote: string;
  author: string;
  meta: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    badge: "Google Review",
    quote: "“Surgically-precise haircut. Freakin’ amazing!!”",
    author: "Robert Senter",
    meta: "Razor Cut · Custom Cut · Scissor Cut",
  },
  {
    badge: "Google Review",
    quote:
      "“Ricky has been cutting my hair for quite a while now, and he never misses! He takes his time to get you the highest quality cut and shave! Great hours from 8AM–7PM and open Sunday too!”",
    author: "David Pitts",
    meta: "Cut & Shave · Barber: Ricky",
  },
  {
    badge: "Google Review",
    quote:
      "“Best place to get a professional haircut, very respectful and professional barbers. I recommend this barbershop.”",
    author: "Arnaldo Cruz",
    meta: "Haircut · Recent Client",
  },
  {
    badge: "Google Review",
    quote:
      "“Ricky the owner did an amazing job and he takes his time — takes about 45 minutes to an hour, and it’s worth it.”",
    author: "Lawson Wilken",
    meta: "Haircut · Barber: Ricky",
  },
  {
    badge: "Local Guide",
    quote:
      "“Carlos and Ricky are the best!” — Highlighted for fades, beards, straight-razor shaves, scissor cuts, and kids’ cuts.",
    author: "Samuel Nolen",
    meta: "Fades & Beards · Barbers: Carlos & Ricky",
  },
  {
    badge: "Google Review",
    quote:
      "“That’s where the best barbers in Roanoke work. Any of these 5 barbers deserve a $100 tip for their work.”",
    author: "Henry Miranda & Kim Dokja",
    meta: "Roanoke Clients · Verified 5★",
  },
];

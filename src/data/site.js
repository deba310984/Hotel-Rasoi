// ---------------------------------------------------------------
// Everything the site says lives here. Edit this file, not the JSX.
// ---------------------------------------------------------------

export const site = {
  nameBn: "রসুই",
  name: "Rasoi",
  kicker: "হোটেল অ্যান্ড রেস্তোরাঁ",
  place: "Jhorna, Purba Bardhaman",
  est: "Est. 2025",
  phones: [
    { label: "87689 55985", tel: "+918768955985" },
    { label: "62970 95494", tel: "+916297095494" },
    { label: "92391 71446", tel: "+919239171446" },
  ],
  hours: {
    restaurant: "11:00 am – 10:30 pm, every day",
    cafe: "4:00 pm – 10:00 pm",
  },
  mapUrl: "https://maps.google.com/?q=Jhorna+Purba+Bardhaman",
};

// One entry per page. Order is the order of the tour, and the "next" link
// at the foot of every page follows it.
export const pages = [
  {
    to: "/kitchen",
    en: "The kitchen",
    bn: "রান্নাঘর",
    blurb: "Thala on steel plates, river fish bought that morning, and a tandoor that is not lit before five.",
    cover: "18855.jpg",
    coverAlt: "The dining hall, red alpona painted on white pillars",
  },
  {
    to: "/after-dark",
    en: "After dark",
    bn: "সন্ধের পর",
    blurb: "At six the columns, the lawn and the roof all come on at once. Families stop on the drive home to walk the grounds.",
    cover: "18850.jpg",
    coverAlt: "The lit lawn, rooftop cafe and thatched huts at night",
  },
  {
    to: "/cafe",
    en: "বং Cafe",
    bn: "ছাদের ক্যাফে",
    blurb: "A container kitchen with a deck on top. Ten tables, lanterns on chains, coffee and cutlets until ten.",
    cover: "18852.jpg",
    coverAlt: "বং Cafe, a black container cafe with hanging lanterns and a rooftop deck",
  },
  {
    to: "/functions",
    en: "Functions",
    bn: "অনুষ্ঠান",
    blurb: "A hall for 300, a lawn for more, rooms upstairs for the family, and a kitchen that travels.",
    cover: "18860.jpg",
    coverAlt: "The banquet hall with mandap, covered chairs and flower pillars",
  },
  {
    to: "/visit",
    en: "Visit",
    bn: "আসুন",
    blurb: "Jhorna, Purba Bardhaman. Look for the two lit columns and the sign on the roof.",
    cover: "18859.jpg",
    coverAlt: "Lit columns at the entrance with cars parked inside",
  },
];

export const nextAfter = (to) => {
  const i = pages.findIndex((p) => p.to === to);
  return i === -1 ? pages[0] : pages[(i + 1) % pages.length];
};

export const ticker = [
  "ভাত",
  "মাছ",
  "কষা মাংস",
  "লুচি",
  "বিরিয়ানি",
  "চা",
  "নলেন গুড়",
  "তন্দুরি",
  "মিষ্টি দই",
];

export const menu = [
  {
    en: "Thala",
    bn: "ভাতের থালা",
    note: "Steel plate, seven bowls, no set time",
    dishes: [
      {
        n: "Rasoi thali",
        d: "Rice, dal, aloo bhaja, two veg, fish curry, chutney",
        p: "₹180",
      },
      { n: "Mangsho thali", d: "Rice, dal, kosha mangsho, mishti doi", p: "₹260" },
      { n: "Niramish thali", d: "No onion, no garlic. Cooked separately.", p: "₹150" },
      { n: "Luchi & cholar dal", d: "", p: "₹90" },
    ],
  },
  {
    en: "From the river",
    bn: "মাছের পদ",
    note: "Bought at Jhorna market, same morning",
    dishes: [
      { n: "Katla kalia", d: "", p: "₹190" },
      { n: "Bhetki fry", d: "Two pieces, kasundi on the side", p: "₹160" },
      { n: "Ilish bhapa", d: "Monsoon only — ask before you order", p: "₹340" },
      { n: "Chingri malaikari", d: "", p: "₹320" },
    ],
  },
  {
    en: "From the tandoor",
    bn: "তন্দুরি",
    note: "Coals lit at five, not before",
    dishes: [
      { n: "Tandoori chicken", d: "Half bird, green chutney, lime", p: "₹220" },
      { n: "Chicken tikka", d: "", p: "₹200" },
      { n: "Mutton biryani", d: "", p: "₹260" },
      { n: "Nolen gur ice cream", d: "Winter, while the gur lasts", p: "₹70" },
    ],
  },
];

export const img = (f) => `${import.meta.env.BASE_URL}images/${f}`;

export const hero = {
  night: img("18847.jpg"),
  day: img("18855.jpg"),
  nightAlt: "Rasoi at night, lit columns and the neon rooftop sign",
  dayAlt: "The dining hall, red alpona painted on white pillars",
};

// The reel on the front page — the building, the food and the lawn in turn.
export const showcase = [
  { src: img("18847.jpg"), cap: "The gate at 6:40 pm, everything on", alt: "Rasoi at night, lit columns and the neon rooftop sign" },
  { src: img("18855.jpg"), cap: "The hall at lunch, alpona on the pillars", alt: "The dining hall, red alpona painted on white pillars" },
  { src: img("18843.jpg"), cap: "Tandoori chicken, two plates, 5:20 pm", alt: "Two plates of tandoori chicken with green chutney and lime" },
  { src: img("18850.jpg"), cap: "The lawn from the road", alt: "The lit lawn, rooftop cafe and thatched huts at night" },
  { src: img("18860.jpg"), cap: "The hall, set for a wedding", alt: "The banquet hall with mandap, covered chairs and flower pillars" },
  { src: img("18852.jpg"), cap: "বং Cafe, one floor up", alt: "বং Cafe, a black container cafe with hanging lanterns and a rooftop deck" },
];

export const kitchenShots = [
  { src: img("18843.jpg"), cap: "Tandoori chicken, two plates, 5:20 pm", alt: "Two plates of tandoori chicken with green chutney and lime" },
  { src: img("18844.jpg"), cap: "Served in the garden", alt: "Tandoori chicken on a garden table by a palm trunk" },
];

export const darkShots = [
  { src: img("18850.jpg"), cap: "The lawn from the road", alt: "The lit lawn, rooftop cafe and thatched huts at night", span: "wide" },
  { src: img("18848.jpg"), cap: "Rooftop, pink hour", alt: "The rooftop cafe glowing pink and magenta", span: "tall" },
  { src: img("18862.jpg"), cap: "Butterfly · Adiyogi · huts", alt: "Neon butterfly, Adiyogi statue and thatched huts on the grounds", span: "sq" },
  { src: img("18859.jpg"), cap: "The gate columns", alt: "Lit columns at the entrance with cars parked inside", span: "sq" },
  { src: img("18851.jpg"), cap: "Table booked for two", alt: "A pink neon heart and balloons over the rooftop rail", span: "sq" },
  { src: img("18858.jpg"), cap: "A full Saturday", alt: "The building lit up at night with cars and guests arriving", span: "full" },
];

export const cafe = {
  shot: img("18852.jpg"),
  alt: "বং Cafe, a black container cafe with hanging lanterns and a rooftop deck",
  lines: [
    ["4–10 pm", "Open daily, and later on Saturdays"],
    ["₹20–160", "Masala chai, cold coffee, momo, chicken pakora, egg roll"],
    ["Decor", "Balloons and a neon heart for birthdays — tell us a day ahead"],
  ],
};

export const functionShots = [
  { src: img("18860.jpg"), cap: "Hall, set for a wedding", alt: "The banquet hall with mandap, covered chairs and flower pillars", span: "wide" },
  { src: img("18861.jpg"), cap: "The flower arch at the door", alt: "Entrance arch decorated with fresh flowers and marigold strings", span: "tall" },
  { src: img("18853.jpg"), cap: "Stage, before the band", alt: "Stage set with guitars, drum kit and monitors before a show", span: "sq" },
  { src: img("18854.jpg"), cap: "Live, every second Saturday", alt: "A band playing live on the decorated stage", span: "sq" },
  { src: img("18856.jpg"), cap: "The everyday hall", alt: "Dining hall with wooden furniture and alpona painted pillars", span: "sq" },
];

export const functionLines = [
  ["Hall", "Air-conditioned, seats 300, stage and sound included"],
  ["Lawn", "Open ground with parking for 40 cars"],
  ["Rooms", "Double rooms upstairs for out-of-town family"],
  ["Catering", "We cook at your venue too — free home delivery within Jhorna"],
];

export const firstTime = [
  "Bhetki fry, with kasundi",
  "Kosha mangsho and rice",
  "Nolen gur ice cream, then chai on the roof",
];

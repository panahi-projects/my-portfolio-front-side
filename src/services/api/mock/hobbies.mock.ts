import type { HobbiesData } from "@/features/hobbies/types";

const art = "/assets/hobbies/my-paintings";

export const hobbiesMock: HobbiesData = {
  intro:
    "When the laptop closes, the fun begins. I paint to quiet my mind, chase good food " +
    "around the city, dream up the next trip, and tinker with anything that sparks curiosity. " +
    "Here's a little of the non-code me. 💜",
  paintings: [
    {
      title: "Colorful Horse",
      images: [`${art}/horse/painting.webp`, `${art}/horse/room.webp`],
    },
    {
      title: "Man in Stripes",
      images: [
        `${art}/black-man/painting.webp`,
        `${art}/black-man/front.webp`,
        `${art}/black-man/angle.webp`,
      ],
    },
    { title: "Woman and Cat", images: [`${art}/woman-and-cat.webp`] },
    {
      title: "Zebra",
      images: [`${art}/zebra/painting.webp`, `${art}/zebra/studio.webp`],
    },
    {
      title: "Painted Discs",
      images: [
        `${art}/disks/framed.webp`,
        `${art}/disks/detail.webp`,
        `${art}/disks/music-room.webp`,
        `${art}/disks/room.webp`,
      ],
    },
    {
      title: "Horse in Red and Gold",
      images: [`${art}/horse-2/front.webp`, `${art}/horse-2/angle.webp`],
    },
    { title: "Red Diptych", images: [`${art}/red-diptych.webp`] },
  ],
  foods: [
    { name: "Pizza", emoji: "🍕", note: "Extra cheese, always. No debate." },
    { name: "Meat", emoji: "🥩", note: "Grilled, juicy, medium-rare bliss." },
    { name: "Coffee", emoji: "☕", note: "The original runtime fuel." },
    { name: "Kababs", emoji: "🍢", note: "Persian classics hit different." },
  ],
  travel: [
    { destination: "Mountains", emoji: "🏔️", note: "Crisp air & quiet trails." },
    { destination: "Seaside", emoji: "🏖️", note: "Waves, sun, zero notifications." },
    { destination: "Old cities", emoji: "🏛️", note: "History in every alleyway." },
    { destination: "Road trips", emoji: "🚗", note: "Good playlist, open road." },
  ],
  passions: [
    { emoji: "🎨", title: "Painting", description: "Turning blank canvases into color." },
    { emoji: "📚", title: "Reading", description: "Tech, design & the occasional novel." },
    { emoji: "🎮", title: "Gaming", description: "Unwinding one level at a time." },
    { emoji: "🌱", title: "Learning", description: "Always chasing the next new thing." },
    { emoji: "🎧", title: "Music", description: "A soundtrack for every commit." },
  ],
};

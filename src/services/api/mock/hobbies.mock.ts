import type { HobbiesData } from "@/features/hobbies/types";

export const hobbiesMock: HobbiesData = {
  intro:
    "When the laptop closes, the fun begins. I paint to quiet my mind, chase good food " +
    "around the city, dream up the next trip, and tinker with anything that sparks curiosity. " +
    "Here's a little of the non-code me. 💜",
  paintings: [
    { title: "Sunset Strokes", image: "/assets/hobbies/painting-1.svg" },
    { title: "Abstract Blue", image: "/assets/hobbies/painting-2.svg" },
    { title: "Mountain Calm", image: "/assets/hobbies/painting-3.svg" },
    { title: "Night Bloom", image: "/assets/hobbies/painting-4.svg" },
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
    { emoji: "📷", title: "Photography", description: "Catching light when it's right." },
    { emoji: "🎧", title: "Music", description: "A soundtrack for every commit." },
  ],
};

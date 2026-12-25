/** Data contract for the Passions / Hobbies page. */

export interface Painting {
  title: string;
  images: [string, ...string[]];
}

export interface FoodLove {
  name: string;
  emoji: string;
  note: string;
}

export interface TravelSpot {
  destination: string;
  emoji: string;
  note: string;
}

export interface Passion {
  emoji: string;
  title: string;
  description: string;
}

export interface HobbiesData {
  intro: string;
  paintings: Painting[];
  foods: FoodLove[];
  travel: TravelSpot[];
  passions: Passion[];
}

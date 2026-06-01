export const SITE_NAME = "meetz.";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://meetz.us";
export const SITE_DESCRIPTION =
  "Book private 1-on-1 voice and video calls with verified creators. An audience with the extraordinary.";
export const COMPANY_NAME = "Connexta LLC";
export const COMPANY_STATE = "Florida";

export const CATEGORIES = [
  "All",
  "Music",
  "Film & TV",
  "Sports",
  "Comedy",
  "Business",
  "Wellness",
  "Fashion",
  "Gaming",
  "Tech",
  "Food & Drink",
  "Art",
] as const;

export type Category = (typeof CATEGORIES)[number];

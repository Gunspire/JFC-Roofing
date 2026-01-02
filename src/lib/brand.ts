export const BRAND = {
  name: "JFC Roofing And Building",
  phoneDisplay: "023 9345 0162",
  phoneRaw: "02393450162",
  email: "jfcroofingandbuilding@gmail.com",
} as const;

export const DEFAULT_GOOGLE_REVIEW_URL =
  "https://www.google.com/search?q=JFC%20Roofing%20And%20Building%20reviews";

export const GOOGLE_REVIEW_URL =
  process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ?? DEFAULT_GOOGLE_REVIEW_URL;



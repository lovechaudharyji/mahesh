export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Build a stable, remote industrial image URL. Prompts are kept configurable. */
export function industrialImage(prompt: string, size: ImageSize = "landscape_16_9"): string {
  const base = "https://coresg-normal.trae.ai/api/ide/v1/text_to_image";
  return `${base}?prompt=${encodeURIComponent(prompt)}&image_size=${size}`;
}

export type ImageSize =
  | "square_hd"
  | "square"
  | "portrait_4_3"
  | "portrait_16_9"
  | "landscape_4_3"
  | "landscape_16_9";

export const currency = (value: number | string): string => `₹${value}`;

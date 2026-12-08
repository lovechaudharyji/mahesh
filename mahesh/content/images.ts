import { industrialImage, type ImageSize } from "@/lib/utils";

type ImageEntry = { prompt: string; size: ImageSize; alt: string; src?: string };

/**
 * Central image registry.
 * Every entry resolves to a stable remote industrial photograph — no broken URLs.
 * Replace with the company's own licensed assets by swapping prompts or local files.
 */
export const imageRegistry: Record<string, ImageEntry> = {
  hero: {
    prompt:
      "Large industrial plasma gasification plant interior, plasma torch reactor vessel, steel piping, control room in background, dramatic industrial lighting, professional engineering photography, cool blue and steel tones, no people in foreground",
    size: "landscape_16_9",
    alt: "Industrial plasma gasification plant with reactor equipment",
  },
  intro: {
    prompt:
      "Modern waste-to-energy facility exterior with gasification reactor towers and piping, clean industrial architecture, daylight, professional corporate photography",
    size: "landscape_4_3",
    alt: "Waste-to-energy gasification facility",
  },
  reactor: {
    prompt:
      "Close-up of an industrial plasma arc torch mounted on a gasification reactor, glowing high-temperature arc, heavy steel flanges, dark technical environment",
    size: "landscape_4_3",
    alt: "Plasma arc torch on a gasification reactor",
  },
  controlRoom: {
    prompt:
      "Industrial process control room with engineers monitoring gasification plant SCADA screens, clean modern control panels, professional industrial photography",
    size: "landscape_4_3",
    alt: "Industrial process control room",
  },
  lab: {
    prompt:
      "Materials research laboratory with scientists testing vitrified slag samples and syngas analysis equipment, clean modern research facility, scientific instruments",
    size: "landscape_4_3",
    alt: "Materials research laboratory",
  },
  syngas: {
    prompt:
      "Industrial syngas purification system with scrubbers, filters and pipework in a gas processing facility, clean stainless steel equipment, technical industrial photography",
    size: "landscape_4_3",
    alt: "Syngas purification and conditioning system",
  },
  hazardousWaste: {
    prompt:
      "Industrial hazardous waste processing area with sealed containers, chemical drums and industrial sludge handling equipment, safety-focused industrial photography, muted tones",
    size: "landscape_4_3",
    alt: "Hazardous and industrial waste handling",
  },
  municipalWaste: {
    prompt:
      "Municipal solid waste processing facility with waste sorting conveyor and bulky material handling, large industrial hall, professional documentary photography",
    size: "landscape_4_3",
    alt: "Municipal solid waste processing facility",
  },
  agriculturalWaste: {
    prompt:
      "Agricultural biomass and crop residue stockpile at an industrial feedstock yard with handling machinery, daylight, documentary industrial photography",
    size: "landscape_4_3",
    alt: "Agricultural and carbonaceous feedstock",
  },
  medicalWaste: {
    prompt:
      "Clinical medical waste handling in a controlled industrial facility with sealed containers and safety equipment, clean professional photography, neutral tones",
    size: "landscape_4_3",
    alt: "Medical waste handling facility",
  },
  hydrogen: {
    prompt:
      "Industrial hydrogen production and storage system, hydrogen cylinders and blue pipeline manifold in a modern energy plant, clean technical photography",
    size: "landscape_4_3",
    alt: "Industrial hydrogen production and storage",
  },
  power: {
    prompt:
      "Industrial gas engine generator set inside a power generation hall with electrical switchgear, clean modern energy infrastructure photography",
    size: "landscape_4_3",
    alt: "Gas engine generator and power infrastructure",
  },
  fuels: {
    prompt:
      "Synthetic fuel processing plant with distillation columns and storage tanks, refinery-style industrial architecture, daylight, professional photography",
    size: "landscape_4_3",
    alt: "Synthetic fuel processing plant",
  },
  chemicals: {
    prompt:
      "Chemical process plant with reaction vessels and stainless steel pipework, industrial chemical manufacturing facility, clean technical photography",
    size: "landscape_4_3",
    alt: "Chemical process plant",
  },
  slag: {
    prompt:
      "Vitrified slag and recycled aggregate materials arranged for inspection in an industrial materials yard, glass-like black slag, professional product photography",
    size: "landscape_4_3",
    alt: "Vitrified slag and recycled aggregate material",
  },
  facility: {
    prompt:
      "Aerial view of a modular industrial waste-to-value facility with gasification modules, pipe racks and power infrastructure, professional industrial drone photography",
    size: "landscape_16_9",
    alt: "Modular waste-to-value facility concept",
  },
  caseCsir: {
    src: "/images/waste1.png",
    prompt:
      "Research-scale plasma gasification unit installed in an institutional engineering laboratory, prototype reactor with instrumentation, technical documentary photography",
    size: "landscape_4_3",
    alt: "Plasma gasification research unit",
  },
  caseEmerald: {
    src: "/images/waste2.png",
    prompt:
      "Precision metal recovery equipment with molten metal pour from a plasma cracker hearth in an industrial workshop, dramatic glowing metal, technical photography",
    size: "landscape_4_3",
    alt: "Metal recovery from plasma cracker hearth",
  },
  deployDrdo: {
    prompt:
      "Compact containerised plasma waste management unit installed at a remote industrial site, modular equipment housing, daylight documentary photography",
    size: "landscape_4_3",
    alt: "Containerised plasma waste management deployment",
  },
  deployGodrej: {
    prompt:
      "Industrial gasification installation within a large manufacturing complex, reactor and piping alongside factory buildings, professional industrial photography",
    size: "landscape_4_3",
    alt: "Industrial gasification installation at a manufacturing complex",
  },
  deployCsir: {
    prompt:
      "Research and development plasma gasification setup at a national research institute, prototype equipment with lab instrumentation, clean technical photography",
    size: "landscape_4_3",
    alt: "Research plasma gasification setup",
  },
};

export function img(key: keyof typeof imageRegistry | string): string {
  const entry = imageRegistry[key];
  if (!entry) return industrialImage("industrial engineering facility", "landscape_4_3");
  if (entry.src) return entry.src;
  return industrialImage(entry.prompt, entry.size);
}

export function imgAlt(key: string): string {
  return imageRegistry[key]?.alt ?? "Industrial facility";
}

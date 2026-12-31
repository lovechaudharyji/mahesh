import { architecture, products as technologyProducts } from "@/content/technology";

export type ProductSpec = { label: string; value: string };
export type ProductTable = { columns: string[]; rows: string[][] };

export type Product = {
  slug: string;
  name: string;
  category: string;
  tag: string;
  summary: string;
  body: string[];
  bullets: string[];
  specs: ProductSpec[];
  tables: ProductTable[];
  image: string;
  gallery: string[];
  related: string[];
  featured?: boolean;
};

/** Local product photography — one image per catalogue entry (public/images/product). */
const productImages: Record<string, string> = {
  syngas: "/images/product/Syngas%20Plant%20with%20Hydrogen%20and%20CO%20Molecules.png",
  hydrogen: "/images/product/Hydrogen%20Fuel%20Cell%20Infrastructure%20Hub.png",
  electricity: "/images/product/Industrial%20Power%20Plant%20and%20Transmission%20Tower.png",
  methanol: "/images/product/Methanol%20Industrial%20Refinery%20Composition.png",
  "synthetic-fuels": "/images/product/Synthetic%20Fuels%20Refinery%20Showcase.png",
  chemicals: "/images/product/Chemical%20Lab%20and%20Refinery%20Cutout.png",
  "vitrified-slag": "/images/product/Industrial%20Slag%20and%20Recycled%20Materials%20Montage.png",
  "black-gold-tile": "/images/product/Glossy%20Black%20Marble%20Tiles%20with%20Gold%20Veining.png",
  "plasma-wool": "/images/product/Fibrous%20Insulation%20Roll%20and%20Mats.png",
  "recyclable-metals": "/images/product/Metal%20Scrap%20and%20Ingots%20Collection.png",
};

const { primary, coProduct, wasteDiversion } = technologyProducts;

const methanolPathway = architecture.pathways.find((path) => path.via === "Methanol");
const catalystPathway = architecture.pathways.find((path) => path.via === "Catalyst");

/**
 * Product catalogue derived from the company's stated process outputs.
 * Every entry traces back to the plasma gasification content in `content/technology.ts`.
 */
export const ALL_PRODUCTS: Product[] = [
  {
    slug: "syngas",
    name: "Syngas",
    category: "Primary Output",
    tag: "H₂ + CO",
    summary:
      "The primary product of plasma gasification — a hydrogen and carbon-monoxide rich intermediate gas.",
    body: [
      technologyProducts.intro,
      `Syngas is composed of ${primary.composition.toLowerCase()}. It is the intermediate stream that feeds every downstream pathway, whether power, hydrogen or synthetic fuels.`,
    ],
    bullets: [
      "Hydrogen (H₂) and carbon monoxide (CO) rich intermediate gas",
      "Cleaned and cooled to remove particulates before use",
      "Routed towards energy, hydrogen or downstream products",
      "Downstream pathways depend on the plant configuration",
    ],
    specs: [
      { label: "Composition", value: primary.composition },
      { label: "Role", value: "Primary product of the process" },
      { label: "Conditioning", value: "Cleaned and cooled to remove particulates" },
    ],
    tables: [
      {
        columns: ["Downstream pathway", "Products"],
        rows: primary.pathways.map((pathway) => [pathway.group, pathway.items.join(", ")]),
      },
    ],
    image: productImages.syngas,
    gallery: [productImages.syngas],
    related: ["hydrogen", "electricity", "methanol", "chemicals"],
    featured: true,
  },
  {
    slug: "hydrogen",
    name: "Hydrogen",
    category: "Energy & Fuels",
    tag: "Clean fuel",
    summary:
      "A downstream pathway from syngas — hydrogen for fuel cells, mobility and industrial applications.",
    body: [
      "Depending on the plant configuration, syngas can be routed towards hydrogen. This pathway connects the gasification platform to fuel cells, mobility and industrial applications.",
      "Hydrogen is produced as one of several possible downstream routes rather than a guaranteed output of every configuration.",
    ],
    bullets: ["Fuel Cells", "Mobility", "Industrial Applications"],
    specs: [
      { label: "Source", value: "Syngas pathway" },
      { label: "Applications", value: "Fuel Cells, Mobility, Industrial Applications" },
    ],
    tables: [],
    image: productImages.hydrogen,
    gallery: [productImages.hydrogen],
    related: ["syngas", "electricity", "chemicals"],
  },
  {
    slug: "electricity",
    name: "Electricity",
    category: "Energy & Fuels",
    tag: "Power",
    summary:
      "The primary application of the PPES platform — electricity generated from clean syngas.",
    body: [
      "Clean syngas is used for power generation, with electricity generation as the primary application of the Positronics Plasma Energy System (PPES).",
      "Syngas is converted through gas engines and routed to energy infrastructure for grid feed.",
    ],
    bullets: ["Gas Engines", "Energy Infrastructure", "Primary application of the PPES platform"],
    specs: [
      { label: "Source", value: "Clean syngas via gas engines" },
      { label: "Role", value: "Primary application of the PPES platform" },
    ],
    tables: [],
    image: productImages.electricity,
    gallery: [productImages.electricity],
    related: ["syngas", "hydrogen"],
    featured: true,
  },
  {
    slug: "methanol",
    name: "Methanol",
    category: "Synthetic Fuels",
    tag: "Synthetic fuel",
    summary: "A downstream synthetic-fuel pathway from syngas, feeding further chemical routes.",
    body: [
      "Methanol is one of the downstream synthetic-fuel pathways available from syngas. It can act as a building block for a range of further products.",
    ],
    bullets: methanolPathway?.items ?? [],
    specs: [
      { label: "Source", value: "Syngas pathway" },
      { label: "Downstream", value: (methanolPathway?.items ?? []).join(", ") },
    ],
    tables: [],
    image: productImages.methanol,
    gallery: [productImages.methanol],
    related: ["synthetic-fuels", "chemicals", "syngas"],
  },
  {
    slug: "synthetic-fuels",
    name: "Synthetic Fuels",
    category: "Synthetic Fuels",
    tag: "Diesel · Petrol · Naphtha",
    summary:
      "Liquid synthetic fuels produced through the syngas and catalyst pathways of the platform.",
    body: [
      "Through syngas and catalyst pathways, the platform can route towards a family of synthetic fuels including methanol, diesel, petrol and naphtha.",
      "Which fuels are produced depends on the plant configuration and the downstream processing selected.",
    ],
    bullets: catalystPathway?.items ?? [],
    specs: [
      { label: "Source", value: "Syngas and catalyst pathways" },
      { label: "Products", value: (catalystPathway?.items ?? []).join(", ") },
    ],
    tables: [],
    image: productImages["synthetic-fuels"],
    gallery: [productImages["synthetic-fuels"]],
    related: ["methanol", "chemicals", "syngas"],
  },
  {
    slug: "chemicals",
    name: "Industrial Chemicals",
    category: "Chemicals",
    tag: "Ammonia · Ethylene",
    summary: "Chemical building blocks produced along the hydrogen and syngas pathways.",
    body: [
      "Along the hydrogen and syngas pathways, the platform can route towards industrial chemicals such as ammonia, ethylene and acetic acid.",
    ],
    bullets: primary.pathways.find((pathway) => pathway.group === "Chemicals")?.items ?? [],
    specs: [
      { label: "Source", value: "Hydrogen and syngas pathways" },
      { label: "Products", value: "Ammonia, Ethylene, Acetic Acid" },
    ],
    tables: [],
    image: productImages.chemicals,
    gallery: [productImages.chemicals],
    related: ["hydrogen", "methanol", "syngas"],
  },
  {
    slug: "vitrified-slag",
    name: "Vitrified Slag",
    category: "By-products",
    tag: "Inert",
    summary:
      "An inert, glass-like co-product recovered from the plasma process and prepared for reuse.",
    body: [
      "Molten slag is quenched, recovered and prepared for potential reuse as an inert, glass-like material. It is the principal by-product of the plasma gasification process.",
      `The company presentation cites a source-stated waste diversion rate of ${wasteDiversion.value}.`,
    ],
    bullets: coProduct.applications,
    specs: [
      { label: "Nature", value: "Inert, glass-like material" },
      { label: "Handling", value: "Quenched, recovered and prepared for reuse" },
    ],
    tables: [
      {
        columns: ["Recovery route", "Detail"],
        rows: coProduct.applications.map((application) => [application, "Vitrified slag application"]),
      },
    ],
    image: productImages["vitrified-slag"],
    gallery: [productImages["vitrified-slag"]],
    related: ["black-gold-tile", "plasma-wool", "recyclable-metals"],
  },
  {
    slug: "black-gold-tile",
    name: "Black Gold Tile",
    category: "By-products",
    tag: "Featured product",
    summary: "The featured construction product produced from vitrified slag.",
    body: [
      `${coProduct.featuredProduct} is the featured product made from vitrified slag. It demonstrates how the inert co-product of plasma gasification can be turned into a usable construction material.`,
    ],
    bullets: ["Produced from vitrified slag", "Construction material application"],
    specs: [
      { label: "Feedstock", value: "Vitrified slag" },
      { label: "Category", value: "Construction product" },
    ],
    tables: [],
    image: productImages["black-gold-tile"],
    gallery: [productImages["black-gold-tile"]],
    related: ["vitrified-slag", "plasma-wool", "recyclable-metals"],
  },
  {
    slug: "plasma-wool",
    name: "Plasma Wool",
    category: "By-products",
    tag: "Insulation & agriculture",
    summary: "A fibrous material recovered from slag, used in insulation and agricultural applications.",
    body: [
      "Vitrified slag can be processed into plasma wool, a fibrous material intended for insulation and agricultural applications.",
    ],
    bullets: ["Insulation applications", "Agricultural applications"],
    specs: [
      { label: "Feedstock", value: "Vitrified slag" },
      { label: "Applications", value: "Insulation and agricultural applications" },
    ],
    tables: [],
    image: productImages["plasma-wool"],
    gallery: [productImages["plasma-wool"]],
    related: ["vitrified-slag", "black-gold-tile", "recyclable-metals"],
  },
  {
    slug: "recyclable-metals",
    name: "Recyclable Metals",
    category: "By-products",
    tag: "Metal recovery",
    summary: "Metals recovered from the waste stream as a reusable output of the process.",
    body: [
      "Recyclable metals are recovered from the process as a reusable output. Metals present in the feedstock are separated and made available for recycling rather than being lost in a residue.",
    ],
    bullets: ["Recovered from the waste stream", "Made available for recycling"],
    specs: [
      { label: "Source", value: "Metal content of the feedstock" },
      { label: "Category", value: "Reusable output" },
    ],
    tables: [],
    image: productImages["recyclable-metals"],
    gallery: [productImages["recyclable-metals"]],
    related: ["vitrified-slag", "black-gold-tile"],
  },
];

export function getProduct(slug: string): Product | undefined {
  return ALL_PRODUCTS.find((product) => product.slug === slug);
}

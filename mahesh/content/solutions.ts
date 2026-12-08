export type Solution = {
  id: string;
  name: string;
  summary: string;
  problem: string;
  technology: string;
  process: string[];
  applications: string[];
  highlights: string[];
  imageKey: string;
  cta: { label: string; href: string };
};

export const solutions: Solution[] = [
  {
    id: "waste-to-energy",
    name: "Waste-to-Electricity",
    summary: "Convert cleaned syngas into dispatchable electricity through gas-engine energy conversion.",
    problem:
      "Industrial and municipal waste streams are often landfilled or disposed of without recovering their energy content.",
    technology:
      "Plasma gasification converts waste into cleaned syngas, which can be routed through energy conversion equipment for power generation.",
    process: ["Waste intake", "Plasma gasification", "Syngas conditioning", "Energy conversion", "Power management"],
    applications: ["Industrial captive power", "Municipal energy infrastructure", "Grid feed"],
    highlights: ["Flexible syngas as energy carrier", "Gas-engine energy conversion", "Net power available for grid feed"],
    imageKey: "power",
    cta: { label: "Discuss an Energy Project", href: "/contact#enquiry" },
  },
  {
    id: "waste-to-hydrogen",
    name: "Waste-to-Hydrogen",
    summary: "Route hydrogen-rich syngas towards hydrogen pathways and downstream applications.",
    problem:
      "Hydrogen demand is growing across industry and mobility, while difficult waste streams remain under-utilised.",
    technology:
      "Syngas contains hydrogen (H₂) and can be processed through suitable downstream systems to support hydrogen production pathways.",
    process: ["Waste intake", "Plasma gasification", "Syngas conditioning", "Hydrogen pathway"],
    applications: ["Fuel cells", "Mobility", "Industrial applications"],
    highlights: ["Hydrogen-rich syngas", "Downstream hydrogen pathways", "Configurable outlet"],
    imageKey: "hydrogen",
    cta: { label: "Explore Hydrogen Pathways", href: "/contact#enquiry" },
  },
  {
    id: "syngas-generation",
    name: "Syngas Generation",
    summary: "Produce a hydrogen and carbon-monoxide rich intermediate gas from diverse feedstocks.",
    problem: "Traditional disposal routes do not extract the chemical value locked within waste streams.",
    technology:
      "Ultra-high-temperature decomposition produces raw syngas that is cleaned and cooled to remove particulates.",
    process: ["Waste intake", "Plasma reactor", "Gas purification", "Clean syngas output"],
    applications: ["Power generation", "Synthetic fuels", "Chemicals"],
    highlights: ["H₂ + CO composition", "Purified and conditioned", "Multiple downstream routes"],
    imageKey: "syngas",
    cta: { label: "Discuss Syngas Requirements", href: "/contact#enquiry" },
  },
  {
    id: "waste-processing",
    name: "Industrial Waste Processing",
    summary: "Process complex industrial and hazardous streams with minimal pre-sorting.",
    problem:
      "Industrial sludges, chemicals, oil waste and contaminated materials are difficult and costly to manage safely.",
    technology:
      "Plasma gasification handles diverse and difficult waste streams, including hazardous materials, with minimal pre-sorting requirements.",
    process: ["Feed preparation", "Plasma gasification", "Gas purification", "By-product handling"],
    applications: ["Industrial sludge", "Oil waste", "Contaminated soil", "Chemicals"],
    highlights: ["Diverse feedstock handling", "Minimal pre-sorting", "Inert residue output"],
    imageKey: "hazardousWaste",
    cta: { label: "Discuss Your Waste Stream", href: "/contact#enquiry" },
  },
  {
    id: "downstream-products",
    name: "Downstream Product Recovery",
    summary: "Recover valuable by-products, from vitrified slag to recyclable metals.",
    problem: "Conventional processes leave residue streams that are treated as waste rather than resource.",
    technology:
      "Molten slag is quenched and recovered as an inert material, with recovery pathways for metals and downstream products.",
    process: ["By-product handling", "Slag quench", "Material recovery", "Product preparation"],
    applications: ["Construction aggregates", "Recyclable metals", "Plasma wool", "Black Gold Tile"],
    highlights: ["Vitrified slag", "Material recovery", "4–6% slag by-product"],
    imageKey: "slag",
    cta: { label: "Explore Product Recovery", href: "/contact#enquiry" },
  },
  {
    id: "integrated-facilities",
    name: "Integrated Waste-to-Value Facilities",
    summary: "A connected architecture from feed intake through to power, products and by-products.",
    problem: "Fragmented waste handling misses the opportunity for an integrated resource-recovery facility.",
    technology:
      "The Positronics Plasma Energy System (PPES) integrates feed input, plasma gasification, syngas conditioning, energy conversion, power management and by-product handling.",
    process: [
      "Feed input",
      "Plasma gasification",
      "Syngas conditioning",
      "Energy conversion",
      "Power management",
      "By-product handling",
    ],
    applications: ["Municipal facilities", "Industrial campuses", "Energy infrastructure"],
    highlights: ["Modular and extendable concept", "Integrated architecture", "Configurable capacity"],
    imageKey: "facility",
    cta: { label: "Discuss a Facility Concept", href: "/contact#enquiry" },
  },
];

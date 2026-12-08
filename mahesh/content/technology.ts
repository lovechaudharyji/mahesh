export const plasmaFundamentals = {
  headline: "Unlocking the Fourth State of Matter.",
  intro:
    "Plasma is considered the fourth state of matter. When sufficient energy is supplied, matter can enter a highly energised state containing ions and free electrons.",
  states: [
    { name: "Solid", note: "Lowest energy — fixed structure" },
    { name: "Liquid", note: "Added energy — particles flow" },
    { name: "Gas", note: "High energy — free-moving particles" },
    { name: "Plasma", note: "Highest energy — ionised, electrically conductive" },
  ],
  naturalExample:
    "Lightning is a natural example of plasma — a visible discharge of ionised, electrically conductive matter.",
};

export const plasmaGasification = {
  headline: "Deconstructing Waste at a Molecular Level.",
  description:
    "Plasma gasification is an ultra-high-temperature waste conversion technology that uses plasma torches to process waste and convert it into useful outputs.",
  temperature: { min: "1,600°C", max: "10,000°C", label: "Plasma torch temperature range stated in the company's presentation" },
  outputs: ["Syngas (H₂ + CO)", "Vitrified Slag", "Recyclable Metals"],
  mechanisms: [
    { title: "Plasma Torch Technology", text: "Electric arc torches generate an ultra-high-temperature plasma field." },
    { title: "Thermal Decomposition", text: "Waste is broken down at a molecular level rather than simply burned." },
    { title: "Syngas Production", text: "The process yields a hydrogen and carbon-monoxide rich gas." },
    { title: "Gas Purification", text: "Raw syngas is cleaned and cooled to remove particulates." },
    { title: "Energy Recovery", text: "Clean syngas is used for power generation or refined into downstream fuels." },
    { title: "By-product Recovery", text: "Molten slag is quenched and recovered as an inert material." },
  ],
};

export const processSteps = [
  {
    step: "01",
    title: "Waste Intake",
    text: "Diverse waste is fed into the system.",
    icon: "Inbox",
  },
  {
    step: "02",
    title: "Plasma Reactor",
    text: "Electric arc torches superheat waste, causing thermal decomposition.",
    icon: "Flame",
  },
  {
    step: "03",
    title: "Gas Purification",
    text: "Raw syngas is cleaned and cooled to remove particulates.",
    icon: "Filter",
  },
  {
    step: "04",
    title: "Energy Generation",
    text: "Clean syngas is used for power generation or can be refined into downstream fuels such as hydrogen.",
    icon: "Zap",
  },
  {
    step: "05",
    title: "Inert By-product",
    text: "Molten slag is quenched, recovered and prepared for potential reuse.",
    icon: "Recycle",
  },
];

export const architecture = {
  headline: "An Integrated Waste-to-Value System.",
  intro:
    "The Positronics Plasma Energy System (PPES) is designed around waste conversion, syngas generation, energy recovery and downstream product pathways.",
  components: [
    { no: "01", title: "Feed Input", items: ["Hopper", "Feed Vessel"], icon: "PackageOpen" },
    { no: "02", title: "Plasma Gasifier", items: ["Plasma Reactor", "Plasma Torches"], icon: "Flame" },
    { no: "03", title: "Syngas Conditioning", items: ["Water Scrubber", "Catalytic Cracker", "Filter"], icon: "Wind" },
    { no: "04", title: "Energy Conversion", items: ["Booster", "Gas Engine"], icon: "Cog" },
    { no: "05", title: "Power Management", items: ["Electrical Panel", "Grid Connection"], icon: "PlugZap" },
    { no: "06", title: "By-product Handling", items: ["Slag Quench", "Material Recovery"], icon: "Recycle" },
  ],
  pathways: [
    { via: "Hydrogen", items: ["Fuel Cells", "Ammonia", "Chemicals"] },
    { via: "Methanol", items: ["Ethylene", "Acetic Acid", "DME", "Petrol"] },
    { via: "Catalyst", items: ["Synthetic Natural Gas", "Naphtha", "Petrol", "Diesel", "Wax"] },
  ],
  primaryApplication: "Electricity Generation",
};

export const comparison = {
  headline: "Understanding the Difference: Plasma Gasification vs Incineration.",
  criteria: [
    {
      criterion: "Core Principle",
      plasma: "Ultra-high-temperature decomposition.",
      incineration: "Direct burning of waste.",
    },
    {
      criterion: "Emissions",
      plasma: "The presentation describes significantly lower toxins.",
      incineration: "Higher risk of dioxins and furans.",
    },
    {
      criterion: "Residue",
      plasma: "Inert vitrified slag.",
      incineration: "Higher volume of ash.",
    },
    {
      criterion: "Energy Recovery",
      plasma: "High-value flexible syngas.",
      incineration: "Primarily recovers heat.",
    },
    {
      criterion: "Waste Flexibility",
      plasma: "Minimal pre-sorting.",
      incineration: "Often requires extensive pre-sorting.",
    },
  ],
};

export const emissions = {
  note:
    "Figures stated in the company's technology presentation. They are not presented here as universally guaranteed performance for every installation.",
  sourceLabel: "Source context as represented in the company presentation (USEPA / EPA reference).",
  rows: [
    { pollutant: "Dioxins & Furans (PCDD/PCDF)", value: "0 nano g/dscm" },
    { pollutant: "Particulate Matter (PM)", value: "Less than 5 mg/dscm" },
    { pollutant: "SO₂", value: "Less than 2 ppmvd" },
    { pollutant: "NOx", value: "35–40 ppmvd" },
    { pollutant: "Mercury (Hg)", value: "Less than 2 micro g/dscm" },
  ],
};

export const advantages = [
  { title: "Diverse Feedstock Flexibility", text: "Handles hazardous, municipal, bulky and carbonaceous streams.", icon: "Layers" },
  { title: "Advanced Plasma Gasification", text: "Ultra-high-temperature conversion via plasma torches.", icon: "Flame" },
  { title: "Syngas Generation", text: "Hydrogen and carbon-monoxide rich intermediate gas.", icon: "Wind" },
  { title: "Energy Recovery Pathways", text: "Electricity generation through gas engines.", icon: "Zap" },
  { title: "Hydrogen & Synthetic Fuels", text: "Downstream pathways to hydrogen and synthetic fuels.", icon: "Atom" },
  { title: "Vitrified Slag Recovery", text: "Inert, reusable glass-like by-product.", icon: "Gem" },
  { title: "Modular Facility Concept", text: "Designed to scale through modular capacity.", icon: "Blocks" },
  { title: "Industrial & Research Experience", text: "Implementations across industry and institutions.", icon: "Factory" },
  { title: "Downstream Product Opportunities", text: "Multiple valorisation routes from a single stream.", icon: "GitBranch" },
  { title: "Integrated Waste-to-Value Architecture", text: "One connected system from intake to recovery.", icon: "Network" },
];

export const products = {
  headline: "Turning Waste into Valuable Commercial Resources.",
  intro:
    "Syngas is the primary product of the process. Depending on the plant configuration, it can be routed towards energy, hydrogen and a range of downstream products. Not every downstream product is produced simultaneously by every configuration.",
  primary: {
    name: "Syngas",
    composition: "Hydrogen (H₂) and Carbon Monoxide (CO)",
    pathways: [
      { group: "Hydrogen", items: ["Fuel Cells", "Mobility", "Industrial Applications"], imageKey: "hydrogen" },
      { group: "Power Generation", items: ["Electricity", "Gas Engines", "Energy Infrastructure"], imageKey: "power" },
      { group: "Synthetic Fuels", items: ["Methanol", "Diesel", "Petrol", "Naphtha"], imageKey: "fuels" },
      { group: "Chemicals", items: ["Ammonia", "Ethylene", "Acetic Acid"], imageKey: "chemicals" },
    ],
  },
  coProduct: {
    name: "Vitrified Slag",
    applications: [
      "Coarse Aggregate for Roads and Concrete",
      "Fine Aggregate for Construction Products",
      "Recyclable Metals",
      "Plasma Wool for Insulation and Agricultural Applications",
    ],
    featuredProduct: "Black Gold Tile",
  },
  wasteDiversion: {
    value: "95%",
    label: "Source-stated waste diversion rate (company presentation figure).",
  },
};

export const performanceMetrics = {
  headline: "Performance Metrics Across Diverse Waste Streams.",
  unitNote: "Performance metrics per 1 TPD material feed.",
  powerUnitNote:
    "The company presentation does not print an explicit power unit in this table; the original numeric figures are preserved exactly as presented.",
  qualification: "Based on Ultimate and Proximate Analysis. Figures may change.",
  columns: [
    "Feedstock",
    "Total Power Generated",
    "Power Required for Cracking",
    "Net Power Available for Grid Feed",
    "Water Required per Day",
  ],
  rows: [
    { feedstock: "MSW 20% Moisture", total: 1200, required: 600, net: 600, water: "100 litres" },
    { feedstock: "Plastic", total: 3800, required: 1400, net: 2400, water: "1400 litres" },
    { feedstock: "RDF", total: 3000, required: 1400, net: 1600, water: "470 litres" },
    { feedstock: "Tyres / Oil Sludge", total: 3400, required: 1400, net: 2000, water: "790 litres" },
    { feedstock: "Bio Medical", total: 2200, required: 1300, net: 900, water: "900 litres" },
  ],
};

export const syngasComposition = {
  headline: "Syngas Generation and Composition by Feedstock.",
  columns: ["Feedstock", "Gas Generation (Nm³/hr)", "H₂ (%)", "CO (%)", "Water Required"],
  rows: [
    { feedstock: "MSW, 30% Moisture", gas: 55, h2: 56, co: 44, water: "100 L/day" },
    { feedstock: "Plastic", gas: 165, h2: 65, co: 35, water: "1420 L/day" },
    { feedstock: "Tar/Oil Sludge", gas: 78, h2: 60, co: 40, water: "790 L/day" },
    { feedstock: "RDF", gas: 110, h2: 60, co: 40, water: "470 L/day" },
    { feedstock: "Wood", gas: 82, h2: 60, co: 40, water: "470 L/day" },
    { feedstock: "Coal", gas: 82, h2: 60, co: 40, water: "470 L/day" },
  ],
};

export const facilityCapacity = {
  headline: "Designed to Scale with Industrial Requirements.",
  note:
    "These figures belong to the facility concept graphic and are presented as proposed facility / concept specifications — not automatically as completed operating plant achievements.",
  stats: [
    { value: "100 TPD", label: "Modular Facility" },
    { value: "500 TPD", label: "Extendable Capacity — 5 Modules" },
    { value: "Up to 95%", label: "Reduction in Landfill Waste Volume" },
    { value: "4–6%", label: "Vitrified Slag By-product" },
  ],
};

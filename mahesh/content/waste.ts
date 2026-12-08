export type WasteCategory = {
  id: string;
  label: string;
  tag: string;
  summary: string;
  items: string[];
  imageKey: string;
};

export const wasteCategories: WasteCategory[] = [
  {
    id: "hazardous-industrial",
    label: "Hazardous & Industrial Waste",
    tag: "Category A",
    summary:
      "Complex and difficult industrial streams handled with minimal pre-sorting, including hazardous materials.",
    items: [
      "Medical Waste",
      "Paints",
      "Oil Waste",
      "Chemicals & Industrial Waste",
      "Industrial Sludge",
      "Tires",
      "Oily Water",
      "Contaminated Soil",
    ],
    imageKey: "hazardousWaste",
  },
  {
    id: "municipal-bulky",
    label: "Municipal & Bulky Waste",
    tag: "Category B",
    summary:
      "Municipal solid waste and bulky materials that traditionally consume landfill capacity.",
    items: [
      "Landfill Waste",
      "All Plastics",
      "Styrofoam",
      "Old Furniture",
      "Appliances",
      "Auto Shredder Residue",
    ],
    imageKey: "municipalWaste",
  },
  {
    id: "agricultural-carbonaceous",
    label: "Agricultural & Carbonaceous Waste",
    tag: "Category C",
    summary:
      "Carbon-bearing feedstocks suited to syngas generation and downstream energy recovery.",
    items: ["Coal", "Coal Fines", "Agricultural Waste", "Vegetable Waste"],
    imageKey: "agriculturalWaste",
  },
];

export const feedstockFlexibility = {
  headline: "One Technology. Multiple Waste Streams.",
  supporting:
    "Designed to handle diverse and difficult waste streams, including hazardous materials, with minimal pre-sorting requirements. Actual feed preparation depends on waste composition and system configuration.",
  cta: { label: "Discuss Your Waste Stream", href: "/contact#enquiry" },
};

export type Application = {
  id: string;
  name: string;
  summary: string;
  streams: string[];
  imageKey: string;
};

export const applications: Application[] = [
  {
    id: "municipal-waste",
    name: "Municipal Waste",
    summary:
      "Municipal solid waste and bulky materials diverted from landfill towards energy and resource recovery.",
    streams: ["Landfill Waste", "Plastics", "Styrofoam", "Old Furniture", "Appliances", "Auto Shredder Residue"],
    imageKey: "municipalWaste",
  },
  {
    id: "industrial-waste",
    name: "Industrial Waste",
    summary: "Complex industrial residues processed with minimal pre-sorting requirements.",
    streams: ["Industrial Sludge", "Oil Waste", "Paints", "Contaminated Soil", "Oily Water", "Tires"],
    imageKey: "hazardousWaste",
  },
  {
    id: "medical-waste",
    name: "Medical Waste",
    summary: "Hazardous healthcare waste streams requiring ultra-high-temperature treatment.",
    streams: ["Bio-Medical Waste", "Hospital Waste", "Clinical Residues"],
    imageKey: "medicalWaste",
  },
  {
    id: "agricultural-waste",
    name: "Agricultural Waste",
    summary: "Carbonaceous agricultural residues suited to syngas generation.",
    streams: ["Agricultural Waste", "Vegetable Waste", "Biomass"],
    imageKey: "agriculturalWaste",
  },
  {
    id: "hazardous-waste",
    name: "Hazardous Waste",
    summary: "Difficult and hazardous materials handled through thermal decomposition to inert residue.",
    streams: ["Chemicals & Industrial Waste", "Contaminated Soil", "Oil Waste", "Medical Waste"],
    imageKey: "hazardousWaste",
  },
];

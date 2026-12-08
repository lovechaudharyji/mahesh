export type ProjectStatus = "Completed" | "Under Execution";

export type PlasmaProject = {
  id: string;
  client: string;
  location: string;
  capacity: string;
  feedstock: string;
  purpose: string;
  status: ProjectStatus;
  category: "Industrial" | "Research" | "Municipal";
};

export const coalProducerGas = {
  headline: "Industrial Gasification Experience Across Multiple Sectors.",
  intro:
    "Experience in the design, installation and commissioning of Coal Producer Gas (Syngas) plants across India.",
  capacityRange: "30–1500 TPD of Indian coal",
  sectors: ["Steel", "Cement", "Chemical Industries", "Government Applications"],
  references: [
    "Sersole Chemicals, Dehradun",
    "Sarda Energy and Minerals Ltd., Raipur",
    "Tata Refractories Ltd., Orissa",
    "Usha Martin Ltd., Jharkhand",
    "Chandi Steel Industries Ltd., West Bengal",
    "Coal India Limited",
    "Concast Ispat Limited, West Bengal",
    "Usha Breco Ltd.",
    "Alufluoride Limited, Visakhapatnam",
    "Adhunik Metallics Ltd.",
  ],
};

export const plasmaProjects: PlasmaProject[] = [
  {
    id: "tata-steel",
    client: "Tata Steel",
    location: "India",
    capacity: "1000 kg/day",
    feedstock: "Industrial waste including plastic and oil sludge",
    purpose: "Syngas for use in coke oven / blast furnace gas",
    status: "Completed",
    category: "Industrial",
  },
  {
    id: "godrej-gujarat",
    client: "Godrej, Gujarat",
    location: "Gujarat, India",
    capacity: "1000 kg/day",
    feedstock: "Toxic glycerol foot",
    purpose: "Safe waste disposal",
    status: "Completed",
    category: "Industrial",
  },
  {
    id: "emerald-gold",
    client: "Emerald Gold, Coimbatore",
    location: "Coimbatore, India",
    capacity: "10 kg/hr",
    feedstock: "Contaminated materials",
    purpose: "Precious metal (gold) extraction",
    status: "Completed",
    category: "Industrial",
  },
  {
    id: "itc-guwahati",
    client: "ITC, Guwahati",
    location: "Guwahati, India",
    capacity: "5 kg/hr",
    feedstock: "Plastic-wrapped biscuit packets",
    purpose: "Waste disposal",
    status: "Completed",
    category: "Industrial",
  },
  {
    id: "research-institutions",
    client: "IIT Roorkee / IIT Delhi / DRDO / CSIR / IPR",
    location: "India",
    capacity: "Various (1–25 kg/hr)",
    feedstock: "Biomass, MSW and universal feed",
    purpose: "Research, electricity generation and syngas purification",
    status: "Completed",
    category: "Research",
  },
];

export type InternationalProject = {
  id: string;
  location: string;
  capacity: string;
  feedstock: string;
  purpose: string;
  funding?: string;
  status: ProjectStatus;
};

export const internationalProjects: InternationalProject[] = [
  {
    id: "kurigram",
    location: "Turn Bangladesh, Kurigram",
    capacity: "2500 kg/day",
    feedstock: "MSW",
    purpose: "Disposal",
    funding: "World Bank Funded",
    status: "Completed",
  },
  {
    id: "coxs-bazar",
    location: "Turn Bangladesh, Cox's Bazar",
    capacity: "2500 kg/day",
    feedstock: "MSW",
    purpose: "Electricity",
    funding: "World Bank Funded",
    status: "Completed",
  },
  {
    id: "st-martin",
    location: "St. Martin Island",
    capacity: "2500 kg/day",
    feedstock: "MSW",
    purpose: "Electricity",
    funding: "World Bank Funded",
    status: "Under Execution",
  },
  {
    id: "bangladesh-multiple",
    location: "Turn Bangladesh – Multiple Sites",
    capacity: "2500–5000 kg/day",
    feedstock: "MSW",
    purpose: "Disposal and Electricity",
    status: "Under Execution",
  },
  {
    id: "iit-roorkee-campus",
    location: "IIT Roorkee Campus",
    capacity: "2000 kg/hr",
    feedstock: "MSW",
    purpose: "Syngas and Electricity Generation",
    status: "Completed",
  },
];

export type CaseStudy = {
  id: string;
  title: string;
  client: string;
  headline: string;
  challenge: string;
  solution: string;
  outcome: string;
  imageKey: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "csir-drdo",
    title: "CSIR & DRDO",
    client: "CSIR & DRDO",
    headline: "Advancing Indigenous Waste Solutions with CSIR & DRDO.",
    challenge:
      "Develop and demonstrate advanced waste management technology for challenging waste streams such as municipal solid waste, hospital waste and remote-site waste.",
    solution:
      "Multiple commissioned plasma units for R&D and in-house waste disposal, including a 500 kg/day plant for DRDO.",
    outcome:
      "The company's presentation describes these implementations as contributing to indigenous technology development and advanced waste management applications.",
    imageKey: "caseCsir",
  },
  {
    id: "emerald-jewels",
    title: "Emerald Jewels",
    client: "Emerald Gold, Coimbatore",
    headline: "Recovering Precious Metals from Challenging Industrial Waste.",
    challenge:
      "Gold, platinum and silver dust from manufacturing processes mixes with sludge and other materials, making conventional extraction difficult.",
    solution: "A customized Plasma Cracker system designed to process the collected dust and sludge.",
    outcome:
      "The system extracts solid metal deposits in pure form directly from the cracker hearth, creating a potential additional revenue stream from recovered materials.",
    imageKey: "caseEmerald",
  },
];

export const fieldDeployments = [
  {
    id: "drdo-haldwani",
    title: "DRDO Haldwani",
    capacity: "500 kg/day",
    caption: "Plasma waste management deployment for the Defence Research and Development Organisation.",
    imageKey: "deployDrdo",
  },
  {
    id: "godrej-valia",
    title: "Godrej Industries, Valia",
    caption: "Industrial plasma gasification deployment for in-house waste processing.",
    imageKey: "deployGodrej",
  },
  {
    id: "csir-cmeri",
    title: "CSIR-CMERI, Durgapur",
    caption: "Research and technology development installation with CSIR-CMERI.",
    imageKey: "deployCsir",
  },
];

export const clientReferences = [
  "Tata Steel",
  "Godrej, Gujarat",
  "Emerald Gold, Coimbatore",
  "ITC, Guwahati",
  "IIT Roorkee",
  "IIT Delhi",
  "DRDO",
  "CSIR",
  "IPR",
  "Sersole Chemicals",
  "Sarda Energy and Minerals",
  "Tata Refractories",
  "Usha Martin",
  "Coal India Limited",
  "Chandi Steel Industries",
  "Concast Ispat",
  "Alufluoride",
  "Usha Breco",
  "Adhunik Metallics",
];

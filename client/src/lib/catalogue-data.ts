export interface Product {
  id: string;
  name: string;
  price_rs: number;
  usage: string;
  certifications: string[];
  description: string;
  technical: {
    type: string;
    dosage: string;
    temperature?: string;
    benefits: string[];
    fabric_compatibility: string;
    sustainability: string;
    pot_life: string;
    manufacturing: string;
    [key: string]: unknown;
  };
}

export interface WashProgram {
  products: string[];
  description: string;
}

export interface CatalogueData {
  catalogue: {
    title: string;
    subtitle: string;
    company: string;
    contact: {
      phone: string;
      email: string;
      name: string;
    };
    machines: {
      capacity_65kg: number;
      capacity_20kg: number;
      total_capacity: number;
    };
  };
  products: Product[];
  wash_programs: Record<string, WashProgram>;
}

export interface CostingData {
  product_id: string;
  product_name: string;
  price_per_liter: number;
  dosage_65kg: number; // ml/kg
  dosage_20kg: number; // ml/kg
}

export interface MachineCosting {
  capacity_kg: number;
  quantity: number;
  cost_per_wash_65kg?: number;
  cost_per_wash_20kg?: number;
}

export const catalogueData: CatalogueData = {
  catalogue: {
    title: "Laundry Solution Proposal",
    subtitle: "For The Oberoi",
    company: "Archemics Ltd",
    contact: {
      phone: "5428-9225",
      email: "guillaume.cassadin@archemics.mu",
      name: "Guillaume Cassadin",
    },
    machines: {
      capacity_65kg: 2,
      capacity_20kg: 1,
      total_capacity: 150,
    },
  },
  products: [
    {
      id: "LP1",
      name: "Pre-Wash Boost",
      price_rs: 1100,
      usage: "Pre-wash",
      certifications: ["ISO"],
      description: "Powerful stain remover and alkaline builder",
      technical: {
        type: "Concentrated fully built laundry alkali",
        alkalinity: "27-30%",
        dosage: "3-12 ml/kg of dry linen",
        temperature: "Effective at low temperatures",
        benefits: [
          "High soil removal properties",
          "Complete solubility even at low temperatures",
          "Compatible with all soaps and detergents",
          "Surfactants ultimately biodegradable",
        ],
        fabric_compatibility: "All types",
        sustainability: "Biodegradable surfactants, recyclable packaging",
        pot_life: "2 years",
        manufacturing: "ISO 22716 GMP, ISO 9001, ISO 45001, ISO 14001",
      },
    },
    {
      id: "LP2",
      name: "Main Wash Detergent",
      price_rs: 3580,
      usage: "Main wash",
      certifications: ["AISE", "ISO"],
      description: "High-performance detergent for all linen types",
      technical: {
        type: "Concentrated laundry detergent",
        ph: "7.0-8.0",
        viscosity: "60-100 cps",
        dosage: "1-5 ml/kg dry load",
        benefits: [
          "Blend of surfactants and builders",
          "Superior soil removal",
          "Whitener keeps colors bright and vivid",
          "Water-soluble, higher efficiency",
          "No hard ballast substances",
        ],
        fabric_compatibility: "All washable fabrics",
        sustainability: "Phosphate free, biodegradable, IFRA compliant fragrance",
        pot_life: "2 years",
        manufacturing: "ISO 22716 GMP, ISO 9001, ISO 45001, ISO 14001",
      },
    },
    {
      id: "LP3",
      name: "Bleach / Oxy Peroxide",
      price_rs: 1645,
      usage: "Wash cycle",
      certifications: ["ISO"],
      description: "Effective whitening agent and stain remover",
      technical: {
        type: "Peroxide based liquid stain remover and bleach",
        ph: "Acidic",
        dosage: "1-6 ml/kg of linen",
        temperature: "Most effective at temperatures > 60°C",
        benefits: [
          "Fabrics go brighter",
          "All new whites",
          "Stain remover solution",
          "Remove sweat stains",
          "Odor/oil stain remover",
          "Cleans the washer",
        ],
        fabric_compatibility: "All types",
        sustainability: "Low-toxicity ingredients, recyclable packaging",
        pot_life: "2 years",
        manufacturing: "ISO 22716 GMP, ISO 9001, ISO 45001, ISO 14001",
      },
    },
    {
      id: "LP4",
      name: "Emulsifier",
      price_rs: 3340,
      usage: "Pre-wash",
      certifications: ["AISE", "ISO"],
      description: "Luxurious fabric softener and emulsifier",
      technical: {
        type: "Highly concentrated, solvent-based detergent-emulsifier",
        sg: "0.90±0.01",
        dosage: "2-8 ml per kg of dry weight",
        temperature: "Longest permitted time at 60°C",
        benefits: [
          "Disperses oil into small particles",
          "Advanced formula quickly penetrates soils",
          "Removes grease, fats and proteinaceous stains",
          "Safe on all types of fabrics",
          "Ideal for cleaning tough stains",
        ],
        fabric_compatibility: "All types",
        sustainability: "Low-toxicity ingredients, recyclable packaging",
        pot_life: "2 years",
        manufacturing: "ISO 22716 GMP, ISO 9001, ISO 45001, ISO 14001",
      },
    },
    {
      id: "LP5",
      name: "Softener",
      price_rs: 1200,
      usage: "Final rinse",
      certifications: ["AISE", "ISO"],
      description: "Luxurious fabric softener",
      technical: {
        type: "Fabric softener and freshener",
        ph: "2.0-4.0",
        viscosity: "60-100 cps",
        dosage: "1-3 ml per 1 kg of dry fabric",
        application: "Put softener into drawer before wash cycle",
        benefits: [
          "Conditions to prevent stretching, fading and fuzz",
          "Long lasting freshness",
          "Softens fabrics",
          "Reduces more wrinkles than detergent alone",
          "Smooth and coat fibers",
        ],
        fabric_compatibility: "All types, also for hand washing",
        sustainability: "IFRA compliant fragrance, low-toxicity ingredients, recyclable packaging",
        pot_life: "2 years",
        manufacturing: "ISO 22716 GMP, ISO 9001, ISO 45001, ISO 14001",
      },
    },
    {
      id: "LP6",
      name: "Destainer",
      price_rs: 1345,
      usage: "Pre-treatment or main wash",
      certifications: ["AISE", "ISO"],
      description: "Removes stubborn stains",
      technical: {
        type: "Concentrated acid-finishing agent",
        ph: "2.0-4.0",
        dosage: "0.5-3 ml/kg dry goods",
        application: "Added to final rinse",
        benefits: [
          "Prevents yellowing of fabric",
          "Neutralizes residual alkalinity",
          "Sequestering iron traces in water",
          "Easily biodegradable acid with pH buffer",
          "Prevents fabric from becoming too acidic",
        ],
        fabric_compatibility: "All fabrics, whites and coloureds",
        sustainability: "Biodegradable acid, low-toxicity ingredients, recyclable packaging",
        pot_life: "2 years",
        precautions: "Do not store in metal vessels nor pump via metal tubes",
        manufacturing: "ISO 22716 GMP, ISO 9001, ISO 45001, ISO 14001",
      },
    },
    {
      id: "LP7",
      name: "Neutralizer",
      price_rs: 770,
      usage: "Rinse cycle",
      certifications: ["ISO"],
      description: "Neutralizes residual alkali",
      technical: {
        type: "Hypochlorite bleach destainer",
        appearance: "Clear yellowish liquid",
        ph: "9.5-12.5",
        chlorine_content: "6.0-7.0%",
        dosage: "1-8 ml/kg of linen",
        temperature: "Depends on wash classification",
        benefits: [
          "Converts soils into colorless, soluble particles",
          "Brightens and whitens fabrics",
          "Removes stubborn stains",
          "Excellent destainer for white fabrics",
          "Easy to dose and provides good hygiene",
        ],
        fabric_compatibility: "Many whites and colorfast washables (NOT wool or silks)",
        sustainability: "Free from Phosphates and CMR materials, AISE compliant, low-toxicity ingredients, recyclable packaging",
        pot_life: "6 months",
        precautions: "Do not mix with acids",
        manufacturing: "ISO 22716 GMP, ISO 9001, ISO 45001, ISO 14001",
      },
    },
  ],
  wash_programs: {
    kitchen_uniforms: {
      products: ["LP1", "LP2", "LP4", "LP7"],
      description: "Heavy-soiled kitchen linens with grease and protein stains",
    },
    room_towels: {
      products: ["LP2", "LP3", "LP5"],
      description: "Standard towels with moderate soiling",
    },
    spa_towels: {
      products: ["LP2", "LP5", "LP6"],
      description: "Delicate spa towels requiring softness and fragrance",
    },
    bed_linen: {
      products: ["LP2", "LP3", "LP5"],
      description: "Standard bed linen with light to moderate soiling",
    },
    bathrobes: {
      products: ["LP2", "LP5", "LP6"],
      description: "Delicate bathrobes requiring softness",
    },
    fb_linen: {
      products: ["LP1", "LP2", "LP4", "LP7"],
      description: "F&B linen with heavy staining from food and beverages",
    },
    guest_laundry: {
      products: ["LP2", "LP3", "LP5"],
      description: "Guest personal laundry with varied soiling",
    },
    heavy_soiled: {
      products: ["LP1", "LP2", "LP4", "LP7"],
      description: "Heavily soiled items requiring intensive cleaning",
    },
    delicate_items: {
      products: ["LP2", "LP5", "LP6"],
      description: "Delicate fabrics requiring gentle care",
    },
  },
};

// Costing Analysis Data
// Based on TDS dosage recommendations (average values for standard loads)
export const costingData: CostingData[] = [
  {
    product_id: "LP1",
    product_name: "Pre-Wash Boost",
    price_per_liter: 1100, // Rs per liter (estimated from 1100 Rs price point)
    dosage_65kg: 7.5, // ml/kg (average of 3-12 range)
    dosage_20kg: 7.5,
  },
  {
    product_id: "LP2",
    product_name: "Main Wash Detergent",
    price_per_liter: 3580,
    dosage_65kg: 3, // ml/kg (average of 1-5 range)
    dosage_20kg: 3,
  },
  {
    product_id: "LP3",
    product_name: "Bleach / Oxy Peroxide",
    price_per_liter: 1645,
    dosage_65kg: 3.5, // ml/kg (average of 1-6 range)
    dosage_20kg: 3.5,
  },
  {
    product_id: "LP4",
    product_name: "Emulsifier",
    price_per_liter: 3340,
    dosage_65kg: 5, // ml/kg (average of 2-8 range)
    dosage_20kg: 5,
  },
  {
    product_id: "LP5",
    product_name: "Softener",
    price_per_liter: 1200,
    dosage_65kg: 2, // ml/kg (average of 1-3 range)
    dosage_20kg: 2,
  },
  {
    product_id: "LP6",
    product_name: "Destainer",
    price_per_liter: 1345,
    dosage_65kg: 1.75, // ml/kg (average of 0.5-3 range)
    dosage_20kg: 1.75,
  },
  {
    product_id: "LP7",
    product_name: "Neutralizer",
    price_per_liter: 770,
    dosage_65kg: 4.5, // ml/kg (average of 1-8 range)
    dosage_20kg: 4.5,
  },
];

// Calculate cost per wash for a standard wash program
export function calculateWashCost(
  capacity_kg: number,
  products: string[],
  dosageMultiplier: number = 1
): number {
  let totalCost = 0;

  products.forEach((productId) => {
    const costData = costingData.find((c) => c.product_id === productId);
    if (costData) {
      const dosage = capacity_kg === 65 ? costData.dosage_65kg : costData.dosage_20kg;
      const volumeNeeded = (dosage * capacity_kg * dosageMultiplier) / 1000; // Convert ml to liters
      const cost = (volumeNeeded * costData.price_per_liter) / 1000; // Assuming 1L = 1000ml
      totalCost += cost;
    }
  });

  return Math.round(totalCost * 100) / 100; // Round to 2 decimals
}

// Standard wash program costs
export function getWashProgramCosts() {
  return {
    kitchen_uniforms: {
      capacity_65kg: calculateWashCost(65, ["LP1", "LP2", "LP4", "LP7"]),
      capacity_20kg: calculateWashCost(20, ["LP1", "LP2", "LP4", "LP7"]),
    },
    room_towels: {
      capacity_65kg: calculateWashCost(65, ["LP2", "LP3", "LP5"]),
      capacity_20kg: calculateWashCost(20, ["LP2", "LP3", "LP5"]),
    },
    spa_towels: {
      capacity_65kg: calculateWashCost(65, ["LP2", "LP5", "LP6"]),
      capacity_20kg: calculateWashCost(20, ["LP2", "LP5", "LP6"]),
    },
    bed_linen: {
      capacity_65kg: calculateWashCost(65, ["LP2", "LP3", "LP5"]),
      capacity_20kg: calculateWashCost(20, ["LP2", "LP3", "LP5"]),
    },
    bathrobes: {
      capacity_65kg: calculateWashCost(65, ["LP2", "LP5", "LP6"]),
      capacity_20kg: calculateWashCost(20, ["LP2", "LP5", "LP6"]),
    },
    fb_linen: {
      capacity_65kg: calculateWashCost(65, ["LP1", "LP2", "LP4", "LP7"]),
      capacity_20kg: calculateWashCost(20, ["LP1", "LP2", "LP4", "LP7"]),
    },
    guest_laundry: {
      capacity_65kg: calculateWashCost(65, ["LP2", "LP3", "LP5"]),
      capacity_20kg: calculateWashCost(20, ["LP2", "LP3", "LP5"]),
    },
    heavy_soiled: {
      capacity_65kg: calculateWashCost(65, ["LP1", "LP2", "LP4", "LP7"], 1.3),
      capacity_20kg: calculateWashCost(20, ["LP1", "LP2", "LP4", "LP7"], 1.3),
    },
    delicate_items: {
      capacity_65kg: calculateWashCost(65, ["LP2", "LP5", "LP6"], 0.8),
      capacity_20kg: calculateWashCost(20, ["LP2", "LP5", "LP6"], 0.8),
    },
  };
}

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";

// ─── TYPES ───

export interface Machine {
  id: string;
  name: string;
  capacityKg: number;
  quantity: number;
  washesPerDay: number;
}

export interface ProductConfig {
  id: string;
  name: string;
  pricePerLiter: number; // Rs per liter
  dosageRange: string; // e.g. "3-12 ml/kg"
  defaultDosage: number; // ml/kg — default for new programs
  usage: string;
  description: string;
  certifications: string[];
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

export interface ProgramProduct {
  productId: string;
  dosageMlPerKg: number; // ml per kg of dry linen
}

export interface WashProgram {
  id: string;
  name: string;
  description: string;
  products: ProgramProduct[];
}

export interface ClientConfig {
  clientName: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  machines: Machine[];
  products: ProductConfig[];
  washPrograms: WashProgram[];
  workingDaysPerMonth: number;
  isConfigured: boolean;
}

// ─── DEFAULT PRODUCTS (LP1-LP7 corrected) ───

export const DEFAULT_PRODUCTS: ProductConfig[] = [
  {
    id: "LP1",
    name: "Pre-Wash Boost",
    pricePerLiter: 1100,
    dosageRange: "3-12 ml/kg",
    defaultDosage: 7.5,
    usage: "Pre-wash",
    description: "Powerful stain remover and alkaline builder",
    certifications: ["ISO"],
    technical: {
      type: "Concentrated fully built laundry alkali",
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
    pricePerLiter: 3580,
    dosageRange: "1-5 ml/kg",
    defaultDosage: 3,
    usage: "Main wash",
    description: "High-performance detergent for all linen types",
    certifications: ["AISE", "ISO"],
    technical: {
      type: "Concentrated laundry detergent",
      dosage: "1-5 ml/kg dry load",
      benefits: [
        "Blend of surfactants and builders",
        "Superior soil removal",
        "Whitener keeps colors bright and vivid",
        "Water-soluble, higher efficiency",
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
    pricePerLiter: 1645,
    dosageRange: "1-6 ml/kg",
    defaultDosage: 3.5,
    usage: "Wash cycle",
    description: "Effective whitening agent and stain remover",
    certifications: ["ISO"],
    technical: {
      type: "Peroxide based liquid stain remover and bleach",
      dosage: "1-6 ml/kg of linen",
      temperature: "Most effective at temperatures > 60°C",
      benefits: [
        "Fabrics go brighter",
        "All new whites",
        "Stain remover solution",
        "Remove sweat stains",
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
    pricePerLiter: 3340,
    dosageRange: "2-8 ml/kg",
    defaultDosage: 5,
    usage: "Pre-wash",
    description: "Highly concentrated solvent-based detergent-emulsifier",
    certifications: ["AISE", "ISO"],
    technical: {
      type: "Highly concentrated, solvent-based detergent-emulsifier",
      dosage: "2-8 ml per kg of dry weight",
      temperature: "Longest permitted time at 60°C",
      benefits: [
        "Disperses oil into small particles",
        "Advanced formula quickly penetrates soils",
        "Removes grease, fats and proteinaceous stains",
        "Safe on all types of fabrics",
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
    pricePerLiter: 1200,
    dosageRange: "1-3 ml/kg",
    defaultDosage: 2,
    usage: "Final rinse",
    description: "Luxurious fabric softener and freshener",
    certifications: ["AISE", "ISO"],
    technical: {
      type: "Fabric softener and freshener",
      dosage: "1-3 ml per 1 kg of dry fabric",
      benefits: [
        "Conditions to prevent stretching, fading and fuzz",
        "Long lasting freshness",
        "Softens fabrics",
        "Reduces more wrinkles than detergent alone",
      ],
      fabric_compatibility: "All types, also for hand washing",
      sustainability: "IFRA compliant fragrance, low-toxicity ingredients, recyclable packaging",
      pot_life: "2 years",
      manufacturing: "ISO 22716 GMP, ISO 9001, ISO 45001, ISO 14001",
    },
  },
  {
    id: "LP6",
    name: "Neutralizer / Sour",
    pricePerLiter: 1345,
    dosageRange: "0.5-3 ml/kg",
    defaultDosage: 1.75,
    usage: "Final rinse",
    description: "Concentrated acid-finishing agent to neutralize residual alkalinity",
    certifications: ["AISE", "ISO"],
    technical: {
      type: "Concentrated acid-finishing agent (Laundry Sour)",
      dosage: "0.5-3 ml/kg dry goods",
      benefits: [
        "Prevents yellowing of fabric by neutralizing residual alkalinity",
        "Sequesters iron traces in water",
        "Easily biodegradable acid with pH buffer",
        "Prevents fabric from becoming too acidic",
        "Conditions fabrics for drying and ironing",
      ],
      fabric_compatibility: "All fabrics, whites and coloureds",
      sustainability: "Biodegradable acid, low-toxicity ingredients, recyclable packaging",
      pot_life: "2 years",
      manufacturing: "ISO 22716 GMP, ISO 9001, ISO 45001, ISO 14001",
    },
  },
  {
    id: "LP7",
    name: "Chlorine Bleach",
    pricePerLiter: 770,
    dosageRange: "1-8 ml/kg",
    defaultDosage: 4.5,
    usage: "Wash cycle",
    description: "Hypochlorite bleach destainer for whites and colorfast washables",
    certifications: ["ISO"],
    technical: {
      type: "Hypochlorite bleach destainer",
      dosage: "1-8 ml/kg of linen",
      benefits: [
        "Converts soils into colorless, soluble particles",
        "Brightens and whitens fabrics",
        "Removes stubborn stains",
        "Excellent destainer for white fabrics",
        "Easy to dose and provides good hygiene",
      ],
      fabric_compatibility: "Many whites and colorfast washables (NOT wool or silks)",
      sustainability: "Free from Phosphates and CMR materials, AISE compliant",
      pot_life: "6 months",
      manufacturing: "ISO 22716 GMP, ISO 9001, ISO 45001, ISO 14001",
    },
  },
];

export const DEFAULT_MACHINES: Machine[] = [
  { id: "m1", name: "Machine 1 & 2", capacityKg: 65, quantity: 2, washesPerDay: 20 },
  { id: "m2", name: "Machine 3", capacityKg: 20, quantity: 1, washesPerDay: 10 },
];

export const DEFAULT_WASH_PROGRAMS: WashProgram[] = [
  {
    id: "wp1",
    name: "Kitchen Uniforms",
    description: "Heavy-soiled kitchen linens with grease and protein stains",
    products: [
      { productId: "LP1", dosageMlPerKg: 7.5 },
      { productId: "LP2", dosageMlPerKg: 3 },
      { productId: "LP4", dosageMlPerKg: 5 },
      { productId: "LP7", dosageMlPerKg: 4.5 },
    ],
  },
  {
    id: "wp2",
    name: "Room Towels",
    description: "Standard towels with moderate soiling",
    products: [
      { productId: "LP2", dosageMlPerKg: 3 },
      { productId: "LP3", dosageMlPerKg: 3.5 },
      { productId: "LP5", dosageMlPerKg: 2 },
    ],
  },
  {
    id: "wp3",
    name: "Spa Towels",
    description: "Delicate spa towels requiring softness and fragrance",
    products: [
      { productId: "LP2", dosageMlPerKg: 3 },
      { productId: "LP5", dosageMlPerKg: 2 },
      { productId: "LP6", dosageMlPerKg: 1.75 },
    ],
  },
  {
    id: "wp4",
    name: "Bed Linen",
    description: "Standard bed linen with light to moderate soiling",
    products: [
      { productId: "LP2", dosageMlPerKg: 3 },
      { productId: "LP3", dosageMlPerKg: 3.5 },
      { productId: "LP5", dosageMlPerKg: 2 },
    ],
  },
  {
    id: "wp5",
    name: "Bathrobes",
    description: "Delicate bathrobes requiring softness",
    products: [
      { productId: "LP2", dosageMlPerKg: 3 },
      { productId: "LP5", dosageMlPerKg: 2 },
      { productId: "LP6", dosageMlPerKg: 1.75 },
    ],
  },
  {
    id: "wp6",
    name: "F&B Linen",
    description: "F&B linen with heavy staining from food and beverages",
    products: [
      { productId: "LP1", dosageMlPerKg: 7.5 },
      { productId: "LP2", dosageMlPerKg: 3 },
      { productId: "LP4", dosageMlPerKg: 5 },
      { productId: "LP7", dosageMlPerKg: 4.5 },
    ],
  },
  {
    id: "wp7",
    name: "Guest Laundry",
    description: "Guest personal laundry with varied soiling",
    products: [
      { productId: "LP2", dosageMlPerKg: 3 },
      { productId: "LP3", dosageMlPerKg: 3.5 },
      { productId: "LP5", dosageMlPerKg: 2 },
    ],
  },
  {
    id: "wp8",
    name: "Heavy Soiled",
    description: "Heavily soiled items requiring intensive cleaning",
    products: [
      { productId: "LP1", dosageMlPerKg: 9.75 },
      { productId: "LP2", dosageMlPerKg: 3.9 },
      { productId: "LP4", dosageMlPerKg: 6.5 },
      { productId: "LP7", dosageMlPerKg: 5.85 },
    ],
  },
  {
    id: "wp9",
    name: "Delicate Items",
    description: "Delicate fabrics requiring gentle care",
    products: [
      { productId: "LP2", dosageMlPerKg: 2.4 },
      { productId: "LP5", dosageMlPerKg: 1.6 },
      { productId: "LP6", dosageMlPerKg: 1.4 },
    ],
  },
];

const STORAGE_KEY = "archemics_client_config";

function getDefaultConfig(): ClientConfig {
  return {
    clientName: "",
    contactName: "Guillaume Cassadin",
    contactPhone: "5428-9225",
    contactEmail: "guillaume.cassadin@archemics.mu",
    machines: DEFAULT_MACHINES,
    products: DEFAULT_PRODUCTS,
    washPrograms: DEFAULT_WASH_PROGRAMS,
    workingDaysPerMonth: 30,
    isConfigured: false,
  };
}

function loadConfig(): ClientConfig {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return { ...getDefaultConfig(), ...parsed };
    }
  } catch {
    // ignore
  }
  return getDefaultConfig();
}

// ─── CONTEXT ───

interface CatalogueContextType {
  config: ClientConfig;
  updateConfig: (partial: Partial<ClientConfig>) => void;
  resetConfig: () => void;
  // Computed helpers
  calculateProgramCost: (program: WashProgram, machineCapacityKg: number) => number;
  calculateProductCostPerWash: (productId: string, dosageMlPerKg: number, machineCapacityKg: number) => number;
  getTotalCapacity: () => number;
}

const CatalogueContext = createContext<CatalogueContextType | null>(null);

export function CatalogueProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<ClientConfig>(loadConfig);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  }, [config]);

  const updateConfig = useCallback((partial: Partial<ClientConfig>) => {
    setConfig((prev) => ({ ...prev, ...partial }));
  }, []);

  const resetConfig = useCallback(() => {
    setConfig(getDefaultConfig());
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const calculateProductCostPerWash = useCallback(
    (productId: string, dosageMlPerKg: number, machineCapacityKg: number): number => {
      const product = config.products.find((p) => p.id === productId);
      if (!product) return 0;
      const volumeLiters = (dosageMlPerKg * machineCapacityKg) / 1000;
      return (volumeLiters * product.pricePerLiter) / 1000;
    },
    [config.products]
  );

  const calculateProgramCost = useCallback(
    (program: WashProgram, machineCapacityKg: number): number => {
      return program.products.reduce((sum, pp) => {
        return sum + calculateProductCostPerWash(pp.productId, pp.dosageMlPerKg, machineCapacityKg);
      }, 0);
    },
    [calculateProductCostPerWash]
  );

  const getTotalCapacity = useCallback((): number => {
    return config.machines.reduce((sum, m) => sum + m.capacityKg * m.quantity, 0);
  }, [config.machines]);

  return (
    <CatalogueContext.Provider
      value={{
        config,
        updateConfig,
        resetConfig,
        calculateProgramCost,
        calculateProductCostPerWash,
        getTotalCapacity,
      }}
    >
      {children}
    </CatalogueContext.Provider>
  );
}

export function useCatalogue() {
  const ctx = useContext(CatalogueContext);
  if (!ctx) throw new Error("useCatalogue must be used within CatalogueProvider");
  return ctx;
}

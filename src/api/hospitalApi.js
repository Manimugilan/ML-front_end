// Generate mock provider data with quality, cost, and access metrics
const generateMockProviders = () => [
  {
    id: 1,
    name: "City Care Hospital",
    type: "hospitals",
    address: "Downtown Medical Center, Main St",
    city: "New York",
    state: "NY",
    zipCode: "10001",
    latitude: 40.7128,
    longitude: -74.0060,
    qualityRating: 4.6,
    starRating: 5,
    cmsCertified: true,
    travelTime: 12,
    zone: "URBAN",
    baseCost: 5400,
    annualCost: 64800,
    patientVolume: 2500,
    memberRatio: 0.08,
    complianceScore: 98,
    acceptingPatients: true,
    specialties: ["Cardiology", "Oncology", "Emergency Medicine"],
    bedCount: 250
  },
  {
    id: 2,
    name: "LifeLine Medical Center",
    type: "clinics",
    address: "Medical Plaza, Oak Ave",
    city: "Brooklyn",
    state: "NY",
    zipCode: "11201",
    latitude: 40.6782,
    longitude: -73.9442,
    qualityRating: 3.9,
    starRating: 4,
    cmsCertified: true,
    travelTime: 18,
    zone: "SUBURBAN",
    baseCost: 3200,
    annualCost: 38400,
    patientVolume: 1800,
    memberRatio: 0.06,
    complianceScore: 92,
    acceptingPatients: true,
    specialties: ["Primary Care", "Pediatrics", "Orthopedics"],
    bedCount: 0
  },
  {
    id: 3,
    name: "Riverside Specialists",
    type: "specialists",
    address: "Healthcare Building, River Rd",
    city: "Queens",
    state: "NY",
    zipCode: "11368",
    latitude: 40.7282,
    longitude: -73.8648,
    qualityRating: 4.2,
    starRating: 4,
    cmsCertified: true,
    travelTime: 25,
    zone: "SUBURBAN",
    baseCost: 4100,
    annualCost: 49200,
    patientVolume: 1200,
    memberRatio: 0.04,
    complianceScore: 95,
    acceptingPatients: true,
    specialties: ["Neurology", "Cardiology", "Endocrinology"],
    bedCount: 0
  },
  {
    id: 4,
    name: "County General Hospital",
    type: "hospitals",
    address: "Public Health Campus",
    city: "Bronx",
    state: "NY",
    zipCode: "10451",
    latitude: 40.8448,
    longitude: -73.8648,
    qualityRating: 3.5,
    starRating: 3,
    cmsCertified: true,
    travelTime: 32,
    zone: "RURAL",
    baseCost: 4800,
    annualCost: 57600,
    patientVolume: 1500,
    memberRatio: 0.05,
    complianceScore: 89,
    acceptingPatients: true,
    specialties: ["Emergency Medicine", "General Surgery", "Trauma"],
    bedCount: 180
  },
  {
    id: 5,
    name: "Wellness Clinic Network",
    type: "clinics",
    address: "Community Care Center",
    city: "Staten Island",
    state: "NY",
    zipCode: "10301",
    latitude: 40.6437,
    longitude: -74.0776,
    qualityRating: 3.8,
    starRating: 4,
    cmsCertified: false,
    travelTime: 28,
    zone: "SUBURBAN",
    baseCost: 2800,
    annualCost: 33600,
    patientVolume: 900,
    memberRatio: 0.03,
    complianceScore: 88,
    acceptingPatients: false,
    specialties: ["Family Medicine", "Internal Medicine"],
    bedCount: 0
  },
  {
    id: 6,
    name: "Advanced Medical Institute",
    type: "specialists",
    address: "Research & Medical Complex",
    city: "Manhattan",
    state: "NY",
    zipCode: "10016",
    latitude: 40.7456,
    longitude: -73.9822,
    qualityRating: 4.7,
    starRating: 5,
    cmsCertified: true,
    travelTime: 15,
    zone: "URBAN",
    baseCost: 5800,
    annualCost: 69600,
    patientVolume: 2000,
    memberRatio: 0.07,
    complianceScore: 99,
    acceptingPatients: true,
    specialties: ["Oncology", "Hematology", "Research Medicine"],
    bedCount: 120
  },
  {
    id: 7,
    name: "Emergency Care Plus",
    type: "urgent_care",
    address: "Quick Care Building",
    city: "Brooklyn",
    state: "NY",
    zipCode: "11202",
    latitude: 40.6891,
    longitude: -73.9456,
    qualityRating: 3.6,
    starRating: 3,
    cmsCertified: false,
    travelTime: 8,
    zone: "URBAN",
    baseCost: 1500,
    annualCost: 18000,
    patientVolume: 4000,
    memberRatio: 0.13,
    complianceScore: 85,
    acceptingPatients: true,
    specialties: ["Urgent Care", "Minor Surgery", "Diagnostic"],
    bedCount: 0
  },
  {
    id: 8,
    name: "Rural Health Cooperative",
    type: "primary_care",
    address: "Community Health Center",
    city: "Rockland County",
    state: "NY",
    zipCode: "10901",
    latitude: 41.1450,
    longitude: -74.0215,
    qualityRating: 3.3,
    starRating: 3,
    cmsCertified: true,
    travelTime: 35,
    zone: "RURAL",
    baseCost: 2500,
    annualCost: 30000,
    patientVolume: 600,
    memberRatio: 0.02,
    complianceScore: 87,
    acceptingPatients: true,
    specialties: ["Primary Care", "Preventive Care"],
    bedCount: 0
  }
];

export const fetchHospitals = async (filters = {}) => {
  // Mock response (replace with backend API later)
  const providers = generateMockProviders();
  
  // Apply filters if provided
  if (filters.type) {
    return providers.filter(p => p.type === filters.type);
  }
  if (filters.zone) {
    return providers.filter(p => p.zone === filters.zone);
  }
  if (filters.minQuality) {
    return providers.filter(p => p.qualityRating >= filters.minQuality);
  }
  
  return providers;
};

export const fetchProviderAnalytics = async () => {
  // Analytics data for network optimization
  return {
    totalProviders: 8,
    networkMetrics: {
      accessCompliance: 94.2,
      averageQualityScore: 3.95,
      networkCost: 361200,
      averageTravelTime: 21.6,
      memberRatio: 0.053
    },
    costBreakdown: {
      inpatient: 162540,
      outpatient: 126420,
      emergency: 54180,
      specialty: 18060
    },
    geographicCoverage: {
      urban: 3,
      suburban: 3,
      rural: 2
    },
    complianceDetails: {
      cmsCertified: 6,
      acceptingPatients: 7,
      excellentQuality: 2,
      goodQuality: 3,
      acceptableQuality: 3
    }
  };
};

export const fetchQualityMetrics = async () => {
  return {
    readmissionRate: 8.2,
    mortalityRate: 4.5,
    patientSatisfaction: 88.3,
    coreQualityMeasures: {
      timely_treatment: 95.2,
      appropriate_care: 92.8,
      infection_control: 98.1,
      patient_safety: 94.5
    }
  };
};

export const calculateCostSavings = async (optimizationScenarios = {}) => {
  // Calculate potential cost savings
  const scenarios = {
    current: {
      totalCost: 361200,
      complianceScore: 94.2,
      savings: 0,
      savingsPercent: 0
    },
    scenario1: {
      removedProviders: [5, 8],
      totalCost: 324300,
      complianceScore: 91.5,
      savings: 36900,
      savingsPercent: 10.2
    },
    scenario2: {
      removedProviders: [4, 5, 7],
      totalCost: 282600,
      complianceScore: 87.8,
      savings: 78600,
      savingsPercent: 21.8
    },
    scenario3: {
      removedProviders: [2],
      totalCost: 322800,
      complianceScore: 93.1,
      savings: 38400,
      savingsPercent: 10.6
    }
  };
  
  return scenarios;
};

export const fetchAccessAnalysis = async () => {
  return {
    geographicAreas: [
      { area: "Manhattan", coverage: 98, travelTime: 12, providers: 3 },
      { area: "Brooklyn", coverage: 96, travelTime: 16, providers: 2 },
      { area: "Queens", coverage: 92, travelTime: 24, providers: 1 },
      { area: "Bronx", coverage: 89, travelTime: 28, providers: 1 },
      { area: "Staten Island", coverage: 85, travelTime: 32, providers: 1 }
    ],
    accessByZone: {
      URBAN: { coverage: 97, avgTime: 14 },
      SUBURBAN: { coverage: 91, avgTime: 22 },
      RURAL: { coverage: 87, avgTime: 33.5 }
    }
  };
};


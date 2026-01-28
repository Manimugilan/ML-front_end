// Network Optimization Thresholds
export const NETWORK_TARGETS = {
  ACCESS_COMPLIANCE: 95, // 95%+ access compliance
  COST_REDUCTION_TARGET: 10, // 8-12% cost reduction (middle: 10%)
  QUALITY_THRESHOLD: 3.5, // Minimum quality star rating
  MAX_DRIVE_TIME: 30, // Maximum 30-minute drive time
  MIN_PROVIDERS_PER_MEMBER: 0.05 // Minimum provider-to-member ratio
};

// Geographic Access Zones
export const ACCESS_ZONES = {
  URBAN: { driveTime: 15, description: "Urban Area" },
  SUBURBAN: { driveTime: 20, description: "Suburban Area" },
  RURAL: { driveTime: 30, description: "Rural Area" }
};

// Provider Quality Categories
export const QUALITY_LEVELS = {
  EXCELLENT: { min: 4.5, label: "Excellent" },
  GOOD: { min: 3.5, max: 4.5, label: "Good" },
  ACCEPTABLE: { min: 2.5, max: 3.5, label: "Acceptable" },
  NEEDS_IMPROVEMENT: { min: 0, max: 2.5, label: "Needs Improvement" }
};

// Cost Categories
export const COST_CATEGORIES = {
  INPATIENT: { label: "Inpatient Services", percentage: 0.45 },
  OUTPATIENT: { label: "Outpatient Services", percentage: 0.35 },
  EMERGENCY: { label: "Emergency Services", percentage: 0.15 },
  SPECIALTY: { label: "Specialty Services", percentage: 0.05 }
};

// Network Type Options
export const PROVIDER_TYPES = [
  { id: "hospitals", label: "Hospitals" },
  { id: "clinics", label: "Clinics" },
  { id: "specialists", label: "Specialists" },
  { id: "primary_care", label: "Primary Care" },
  { id: "urgent_care", label: "Urgent Care" }
];

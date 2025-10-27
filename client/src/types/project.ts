export type ProjectStatus = 
  | 'draft'
  | 'in_review'
  | 'submitted'
  | 'approved'
  | 'revisions_requested';

export type ProjectType = 'individual' | 'cluster';

export type SchemeType = 
  | 'mse_cdp'
  | 'sfurti'
  | 'pmegp'
  | 'nabard'
  | 'sidbi'
  | 'standard';

export interface Project {
  id: string;
  name: string;
  scheme: SchemeType;
  type: ProjectType;
  status: ProjectStatus;
  ownerId: string;
  ownerName: string;
  createdAt: string;
  updatedAt: string;
  completionPercentage: number;
  estimatedCost?: number;
  sector?: string;
  location?: string;
}

export interface ProjectSection {
  id: string;
  name: string;
  content: Record<string, any>;
  completed: boolean;
  lastUpdated: string;
}

export interface FinancialItem {
  id: string;
  category: string;
  description: string;
  amount: number;
  unit?: string;
  quantity?: number;
}

export interface FinancialInputs {
  capex: FinancialItem[];
  opex: FinancialItem[];
  assumptions: {
    interestRate: number;
    loanTerm: number;
    depreciationMethod: 'straight_line' | 'declining_balance';
    inflationRate: number;
    growthRate: number;
  };
  financing: {
    equity: number;
    loan: number;
    subsidy: number;
  };
}

export interface FinancialKPI {
  irr: number;
  npv: number;
  dscr: number;
  roi: number;
  breakEvenMonths: number;
  paybackPeriod: number;
}

export interface ValidationIssue {
  id: string;
  severity: 'error' | 'warning' | 'info';
  message: string;
  location: string;
  section?: string;
}

export interface Member {
  id: string;
  name: string;
  enterprise: string;
  udyamNumber?: string;
  address: string;
  contactPerson: string;
  phone: string;
  email: string;
}

export interface Template {
  id: string;
  name: string;
  scheme: SchemeType;
  section: string;
  language: 'en' | 'te';
  version: string;
  content: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface Document {
  id: string;
  type: string;
  description: string;
  url?: string;
  status: 'pending' | 'uploaded' | 'verified' | 'rejected';
  uploadedAt?: string;
  required: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'system' | 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestions?: string[];
}

export interface SchemeMatch {
  scheme: SchemeType;
  score: number;
  eligible: boolean;
  reasons: string[];
  subsidyAmount?: number;
  loanLimit?: number;
}

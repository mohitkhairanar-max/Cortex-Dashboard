export type StatusTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

export interface Model {
  id: string;
  name: string;
  task: string;
  version: string;
  owner: string;
  status: 'Healthy' | 'Watch' | 'Critical';
  accuracy: number;
  latency: number;
  requests: number;
  cost: number;
  updatedAt: string;
}

export interface Dataset {
  id: string;
  name: string;
  type: string;
  rows: number;
  quality: number;
  owner: string;
  updatedAt: string;
  status: 'Ready' | 'Validating' | 'Issues';
}

export interface Prediction {
  id: string;
  model: string;
  outcome: string;
  confidence: number;
  latency: number;
  reviewed: boolean;
  createdAt: string;
}

export interface Experiment {
  id: string;
  name: string;
  model: string;
  owner: string;
  score: number;
  runs: number;
  status: 'Running' | 'Completed' | 'Failed';
  startedAt: string;
}

export interface Alert {
  id: string;
  title: string;
  model: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Open' | 'Investigating' | 'Resolved';
  createdAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  team: string;
  status: 'Active' | 'Invited';
  lastActive: string;
}

export interface Integration {
  id: string;
  name: string;
  category: string;
  description: string;
  status: 'Connected' | 'Available' | 'Attention';
}

export interface Report {
  id: string;
  name: string;
  cadence: string;
  owner: string;
  status: 'Ready' | 'Scheduled' | 'Draft';
  updatedAt: string;
}

import type { LucideIcon } from 'lucide-react';

export type NavItem = {
  name: string;
  href: string;
  icon: LucideIcon;
  current: boolean;
};

export type DemoMetric = {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  detail: string;
};

export type DemoRecord = {
  id: string;
  name: string;
  customer: string;
  status: 'approved' | 'in_review' | 'queued' | 'blocked';
  owner: string;
  value: number;
  priority: 'high' | 'medium' | 'low';
  confidence: number;
  cycleTime: string;
  nextStep: string;
  notes: string;
  createdAt: string;
};

export type ActivityEvent = {
  id: string;
  type: 'contract_created' | 'contract_approved' | 'contract_rejected' | 'comment_added' | 'status_updated';
  timestamp: string;
  user: string;
  contractId: string;
  contractTitle: string;
  details: string;
};

export type ContractStatus = 'Pending Review' | 'In Progress' | 'Approved' | 'Rejected' | 'Draft';

export type Contract = {
  id: string;
  title: string;
  status: ContractStatus;
  owner: string;
  nextStep: string;
  createdAt: string;
};
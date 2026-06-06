import type { ActivityEvent, DemoMetric, DemoRecord, NavItem, Contract } from './types'
import { Home, ScanText, FileText, LayoutDashboard, Settings, Users, ArrowUpRight, CheckCircle, Clock } from 'lucide-react';

export const metrics: DemoMetric[] = [
  { id: 'pipeline', label: 'Pipeline Value', value: '$486K', change: '+18.4%', trend: 'up', detail: 'Expansion-ready value this quarter' },
  { id: 'approval', label: 'Approval Rate', value: '91%', change: '+7.2%', trend: 'up', detail: 'Decisions completed without escalation' },
  { id: 'cycle', label: 'Cycle Time', value: '2.1d', change: '-31%', trend: 'down', detail: 'Median time from intake to decision' },
  { id: 'risk', label: 'Risk Removed', value: '36', change: '+11', trend: 'up', detail: 'Exceptions closed before handoff' },
]

export const records: DemoRecord[] = [
  { id: 'rec_001', name: 'Enterprise approval desk', customer: 'Northstar Ventures', status: 'approved', owner: 'Avery Shah', value: 82000, priority: 'high', confidence: 96, cycleTime: '1.8d', nextStep: 'Send executive proof pack', notes: 'Legal, finance, and success evidence reconciled for buyer review.', createdAt: '2026-05-01' },
  { id: 'rec_002', name: 'Renewal risk triage', customer: 'Atlas Commerce', status: 'in_review', owner: 'Mina Patel', value: 64000, priority: 'high', confidence: 88, cycleTime: '2.4d', nextStep: 'Resolve discount exception', notes: 'Pricing mismatch detected between signed order and CRM renewal record.', createdAt: '2026-05-03' },
  { id: 'rec_003', name: 'Campaign proof package', customer: 'Signal Labs', status: 'queued', owner: 'Jordan Lee', value: 41000, priority: 'medium', confidence: 81, cycleTime: '3.0d', nextStep: 'Attach final KPI export', notes: 'Client-ready report needs final attribution and narrative summary.', createdAt: '2026-05-04' },
  { id: 'rec_004', name: 'Revenue leakage review', customer: 'BrightPath Health', status: 'blocked', owner: 'Priya Raman', value: 53000, priority: 'high', confidence: 72, cycleTime: '4.6d', nextStep: 'Escalate missing approval', notes: 'Two approval artifacts missing from procurement thread.', createdAt: '2026-05-06' },
  { id: 'rec_005', name: 'Expansion qualification', customer: 'LedgerWorks', status: 'approved', owner: 'Noah Kim', value: 78000, priority: 'high', confidence: 94, cycleTime: '1.5d', nextStep: 'Book paid roadmap session', notes: 'Usage threshold and buyer intent both crossed expansion trigger.', createdAt: '2026-05-08' },
  { id: 'rec_006', name: 'Implementation handoff', customer: 'Cobalt Supply', status: 'in_review', owner: 'Elena Moore', value: 36000, priority: 'medium', confidence: 86, cycleTime: '2.7d', nextStep: 'Confirm success criteria', notes: 'Delivery team needs acceptance criteria before sprint planning.', createdAt: '2026-05-09' },
  { id: 'rec_007', name: 'Compliance evidence vault', customer: 'Riverline Bank', status: 'queued', owner: 'Marcus Chen', value: 97000, priority: 'high', confidence: 79, cycleTime: '3.3d', nextStep: 'Normalize audit fields', notes: 'Audit evidence imported but field names are inconsistent.', createdAt: '2026-05-10' },
  { id: 'rec_008', name: 'Strategic partnership framework', customer: 'Zenith Innovations', status: 'approved', owner: 'Sophie Liu', value: 120000, priority: 'high', confidence: 98, cycleTime: '1.2d', nextStep: 'Finalize co-marketing assets', notes: 'Legal and business terms agreed; awaiting final marketing sign-off.', createdAt: '2026-05-11' },
  { id: 'rec_009', name: 'Vendor onboarding review', customer: 'Vortex Dynamics', status: 'in_review', owner: 'David Green', value: 25000, priority: 'low', confidence: 75, cycleTime: '3.5d', nextStep: 'Gather IT security approval', notes: 'Initial security questionnaire flagged minor discrepancies.', createdAt: '2026-05-12' },
  { id: 'rec_010', name: 'Software license true-up', customer: 'Fusion Tech', status: 'blocked', owner: 'Jessica Wu', value: 58000, priority: 'medium', confidence: 65, cycleTime: '5.1d', nextStep: 'Reconcile usage reports', notes: 'Discrepancy in reported vs. actual software usage identified.', createdAt: '2026-05-13' },
]

export const activities: ActivityEvent[] = [
  { id: 'act_001', type: 'contract_created', timestamp: '2026-05-13T10:00:00Z', user: 'Admin', contractId: 'con_001', contractTitle: 'Acme Corp MSA', details: 'New Master Service Agreement initiated.' },
  { id: 'act_002', type: 'status_updated', timestamp: '2026-05-13T10:30:00Z', user: 'Legal Team', contractId: 'con_001', contractTitle: 'Acme Corp MSA', details: 'Status updated from Draft to Pending Review.' },
  { id: 'act_003', type: 'comment_added', timestamp: '2026-05-13T11:00:00Z', user: 'Finance Reviewer', contractId: 'con_001', contractTitle: 'Acme Corp MSA', details: 'Check payment terms for clause 3.1.2.' },
  { id: 'act_004', type: 'contract_created', timestamp: '2026-05-13T11:15:00Z', user: 'Sales Rep', contractId: 'con_002', contractTitle: 'Global Innovations NDA', details: 'Non-disclosure agreement for new prospect.' },
  { id: 'act_005', type: 'status_updated', timestamp: '2026-05-13T11:45:00Z', user: 'Legal Team', contractId: 'con_002', contractTitle: 'Global Innovations NDA', details: 'Status updated from Draft to Approved.' },
  { id: 'act_006', type: 'contract_approved', timestamp: '2026-05-13T12:00:00Z', user: 'Legal Team', contractId: 'con_002', contractTitle: 'Global Innovations NDA', details: 'NDA approved. Ready for execution.' },
  { id: 'act_007', type: 'contract_created', timestamp: '2026-05-13T13:00:00Z', user: 'Admin', contractId: 'con_003', contractTitle: 'Zenith Partnership Agreement', details: 'Drafting new partnership terms.' },
  { id: 'act_008', type: 'status_updated', timestamp: '2026-05-13T13:45:00Z', user: 'Legal Team', contractId: 'con_003', contractTitle: 'Zenith Partnership Agreement', details: 'Status updated from Draft to In Progress.' },
];

export const navItems: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, current: true },
  { name: 'Contract Intake', href: '/contract-intake', icon: ScanText, current: false },
  { name: 'Review Dashboard', href: '/review-dashboard', icon: FileText, current: false },
  { name: 'Analytics', href: '/dashboard/analytics', icon: ArrowUpRight, current: false },
  { name: 'Users', href: '/dashboard/users', icon: Users, current: false },
  { name: 'Settings', href: '/settings', icon: Settings, current: false },
];

export const initialContracts: Contract[] = [
  { id: 'con_001', title: 'Acme Corp Master Service Agreement', status: 'In Progress', owner: 'Alice Johnson', nextStep: 'Legal Review', createdAt: '2023-10-26T10:00:00Z' },
  { id: 'con_002', title: 'Global Innovations NDA', status: 'Approved', owner: 'Bob Williams', nextStep: 'Execute Document', createdAt: '2023-10-25T14:30:00Z' },
  { id: 'con_003', title: 'Zenith Partnership Agreement', status: 'Pending Review', owner: 'Charlie Brown', nextStep: 'Finance Approval', createdAt: '2023-10-24T09:15:00Z' },
  { id: 'con_004', title: 'BrightPath Health BAA', status: 'Rejected', owner: 'Diana Miller', nextStep: 'Revise and Resubmit', createdAt: '2023-10-23T11:00:00Z' },
  { id: 'con_005', title: 'LedgerWorks Software License', status: 'Draft', owner: 'Eve Davis', nextStep: 'Drafting in Progress', createdAt: '2023-10-22T16:45:00Z' },
];
// Shared TypeScript interfaces for MalCL website

// ── Results ──────────────────────────────────────────────────────────────────
export interface Method {
  id: string;
  label: string;
  shortLabel: string;
  color: string;
  meanAccuracy: number;
  taskAccuracies: number[];
  forgettingRate: number;
  description: string;
}

export interface ResultsData {
  paperTarget: number;
  tasks: number;
  classes: number;
  methods: Method[];
}

// ── Architecture ──────────────────────────────────────────────────────────────
export interface ArchitectureComponent {
  id: string;
  label: string;
  icon: string;
  color: string;
  position: { col: number; row: number };
  purpose: string;
  inputs: string[];
  outputs: string[];
  trainingObjective: string;
  details: string;
}

export interface ArchitectureConnection {
  from: string;
  to: string;
  label?: string;
}

export interface ArchitectureData {
  components: ArchitectureComponent[];
  connections: ArchitectureConnection[];
}

// ── Timeline ──────────────────────────────────────────────────────────────────
export interface TimelinePhase {
  id: string;
  phase: string;
  label: string;
  dateRange: string;
  status: 'complete' | 'in-progress';
  color: string;
  deliverables: string[];
  findings?: string;
}

export interface TimelineData {
  phases: TimelinePhase[];
}

// ── Team ──────────────────────────────────────────────────────────────────────
export interface TeamMember {
  name: string;
  role: string;
  contributions: string[];
}

export interface Mentor {
  name: string;
  title: string;
  institution: string;
}

export interface TeamData {
  members: TeamMember[];
  mentor: Mentor;
  institution: string;
  course: string;
  year: string;
}

// ── Challenges ────────────────────────────────────────────────────────────────
export type ChallengeCategory = 'hardware' | 'training' | 'infrastructure' | 'research';

export interface Challenge {
  id: string;
  challenge: string;
  cause: string;
  solution: string;
  impact: string;
  category: ChallengeCategory;
}

export interface ChallengesData {
  challenges: Challenge[];
}

// ── Comparison ────────────────────────────────────────────────────────────────
export type Advantage = 'paper' | 'ours' | 'neutral';

export interface ComparisonRow {
  attribute: string;
  paper: string;
  ours: string;
  advantage: Advantage;
}

export interface ComparisonData {
  rows: ComparisonRow[];
}

// ── Technical ─────────────────────────────────────────────────────────────────
export interface TechnicalItem {
  key: string;
  value: string;
  note?: string;
}

export interface TechnicalSection {
  title: string;
  items: TechnicalItem[];
}

export interface TechnicalData {
  sections: TechnicalSection[];
}

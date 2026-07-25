export type NavSectionId =
  | 'home'
  | 'architecture'
  | 'tech-decisions'
  | 'failure-analysis'
  | 'observability'
  | 'rollback'
  | 'api-overview'
  | 'deployment'
  | 'about';

export interface NavItem {
  id: string;
  sectionId: NavSectionId;
  title: string;
  subTitle?: string;
  badge?: string;
  iconName?: string;
}

export interface NavCategory {
  title: string;
  items: NavItem[];
}

export interface SearchResult {
  id: string;
  sectionId: NavSectionId;
  title: string;
  category: string;
  excerpt: string;
  matchScore?: number;
}

export interface ADRRecord {
  id: string;
  title: string;
  status: 'ACCEPTED' | 'PROPOSED' | 'SUPERSEDED' | 'REJECTED';
  date: string;
  context: string;
  decision: string;
  consequences: {
    positive: string[];
    negative: string[];
  };
  alternativesEvaluated: {
    name: string;
    reasonRejected: string;
  }[];
}

export interface FailureScenario {
  id: string;
  title: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  triggerCondition: string;
  impact: string;
  automatedMitigation: string;
  manualRunbookStep: string;
  mttrTarget: string;
}

export interface ApiEndpoint {
  method: 'GET' | 'POST' | 'DELETE' | 'PUT';
  path: string;
  summary: string;
  description: string;
  rateLimit: string;
  headers: { name: string; required: boolean; description: string }[];
  requestBody?: string;
  responseSuccess: string;
  responseError: string;
}

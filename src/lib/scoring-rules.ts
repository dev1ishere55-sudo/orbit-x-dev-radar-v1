export const SCORING_VERSION = '1.1.0' as const;
export const FACTOR_POINTS = {
  assistance_intent: [0, 10, 20, 30],
  project_freshness: [0, 5, 10, 15, 20],
  developer_identity: [0, 5, 10, 15],
  telegram_contact: [0, 5, 10],
  x_contact: [0, 5, 10],
  service_relevance: [0, 5, 10],
  recent_activity: [0, 1, 3, 5],
} as const;
export type FactorKey = keyof typeof FACTOR_POINTS;
export type Priority = 'HOT' | 'WARM' | 'WATCH' | 'LOW';
export const FACTOR_MAX: Record<FactorKey, number> = {
  assistance_intent: 30, project_freshness: 20, developer_identity: 15,
  telegram_contact: 10, x_contact: 10, service_relevance: 10, recent_activity: 5,
};
export function priorityFor(score: number): Priority {
  if (score >= 80) return 'HOT';
  if (score >= 60) return 'WARM';
  if (score >= 40) return 'WATCH';
  return 'LOW';
}

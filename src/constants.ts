export const PLATFORM = {
  LINKEDIN: 'linkedin.com',
  INDEED: 'indeed.com',
  ZIPRECRUITER: 'ziprecruiter.com',
  GLASSDOOR: 'glassdoor.com'
} as const;

export const AI = {
  // Endpoint for GPT‑3.5
  COVER_LETTER: 'https://api.openai.com/v1/chat/completions',
  // Semantic search model (example)
  MATCHING: 'text-embedding-ada-002'
} as const;

export const STORAGE_KEYS = {
  PROFILE: 'jobhunter_profile',
  SETTINGS: 'jobhunter_settings',
  APPLICATIONS: 'jobhunter_applications',
  BLACKLIST: 'jobhunter_blacklist'
} as const;

export const NOTIFICATIONS = {
  SUMMARY_DAILY: 'daily-summary',
  NEW_MATCH: 'new-match',
  RESPONSE: 'response',
  INTERVIEW: 'interview'
} as const;

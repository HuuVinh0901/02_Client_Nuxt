export interface ActivityLog {
  id: number;
  log_name: string;
  description: string;
  subject_id: number | null;
  subject_type: string | null;
  causer_id: number;
  causer_name: string;
  properties: Record<string, any> | any[];
  created_at: string;
}

export interface ActivityLogResponse {
  data: ActivityLog[];
  links: {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    from: number;
    last_page: number;
    links: { url: string | null; label: string; active: boolean }[];
    path: string;
    per_page: number;
    to: number;
    total: number;
  };
}

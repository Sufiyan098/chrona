export interface Memory {
  id: string;
  user_id: string;
  project_id?: string | null;
  memory_type: string;
  title: string;
  description?: string;
  source_name?: string;
  source_url?: string;
  metadata: any;
  importance: number;
  created_at: string;
}

export interface Project {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  category?: string;
  status: string;
  created_at: string;
}
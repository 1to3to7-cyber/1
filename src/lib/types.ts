export interface Profile {
  id: string;
  username: string;
  full_name: string;
  avatar_url: string | null;
  role: 'admin' | 'user';
  created_at: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  project_link: string | null;
  cover_images: string[];
  category: string;
  visibility: 'public' | 'private';
  hidden_password: string | null;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export interface FileItem {
  id: string;
  title: string;
  description: string;
  file_url: string;
  file_type: string;
  size: number;
  downloads: number;
  visibility: 'public' | 'private';
  user_id: string;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface Comment {
  id: string;
  project_id: string;
  name: string;
  email: string;
  content: string;
  is_approved: boolean;
  created_at: string;
}

export interface Visitor {
  id: string;
  ip: string;
  device: string;
  browser: string;
  location: string;
  path: string;
  timestamp: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  details: string;
  user_id: string;
  created_at: string;
}

export interface AIConnection {
  id: string;
  service_name: string;
  api_link_or_key: string;
  password_encrypted: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  imageUrl?: string;
  features: string[];
  specifications: Record<string, string>;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string; // HTML or Markdown content
  author: string;
  publishedAt: string;
  tags: string[];
  imageUrl?: string;
}

export interface ContactSubmission {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  message: string;
}

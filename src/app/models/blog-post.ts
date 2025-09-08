export interface BlogPost {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  date: Date;
  author: string;
  category: string;
  tags: string[];
  featuredImage: string;
  readingTime: number;
  views?: number;
  likes?: number;
  isLiked?: boolean;
  status: 'draft' | 'published' | 'archived';
}


export interface TableOfContentsItem {
  id: string;
  title: string;
  level: number;
}

export interface Blog {
  id: string;
  title: string;
  category: string[];
  description: string;
  date: string;
  coverImage: string;
  content: string;
  likes: number; // New field
  author?: {
    name: string;
    title: string;
    avatar?: string;
  };
}

export interface Comment {
  id: string;
  blogId: string;
  user: string;
  avatar?: string;
  text: string;
  date: string;
}

export interface CreateBlogInput {
  title: string;
  category: string[];
  description: string;
  coverImage: string;
  content: string;
}

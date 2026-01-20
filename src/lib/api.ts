import type { Blog, CreateBlogInput } from "@/types/blog";

const API_BASE_URL = "http://localhost:3001";

export const blogApi = {
  getAll: async (): Promise<Blog[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/blogs`);
      if (!response.ok) {
        throw new Error(`Failed to fetch blogs: ${response.status} ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      if (error instanceof TypeError && error.message.includes("fetch")) {
        throw new Error("Unable to connect to server. Please make sure JSON Server is running on http://localhost:3001. Run 'npm run server' in a separate terminal.");
      }
      throw error;
    }
  },

  getById: async (id: string): Promise<Blog> => {
    try {
      const response = await fetch(`${API_BASE_URL}/blogs/${id}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch blog: ${response.status} ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      if (error instanceof TypeError && error.message.includes("fetch")) {
        throw new Error("Unable to connect to server. Please make sure JSON Server is running on http://localhost:3001. Run 'npm run server' in a separate terminal.");
      }
      throw error;
    }
  },

  create: async (blog: CreateBlogInput): Promise<Blog> => {
    try {
      const response = await fetch(`${API_BASE_URL}/blogs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...blog,
          date: new Date().toISOString(),
          likes: 0,
        }),
      });
      if (!response.ok) {
        throw new Error(`Failed to create blog: ${response.status} ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      if (error instanceof TypeError && error.message.includes("fetch")) {
        throw new Error("Unable to connect to server. Please make sure JSON Server is running on http://localhost:3001. Run 'npm run server' in a separate terminal.");
      }
      throw error;
    }
  },

  updateLikes: async (id: string, likes: number): Promise<Blog> => {
    const response = await fetch(`${API_BASE_URL}/blogs/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ likes }),
    });
    if (!response.ok) throw new Error("Failed to update likes");
    return response.json();
  },

  getComments: async (blogId: string): Promise<any[]> => {
    const response = await fetch(`${API_BASE_URL}/comments?blogId=${blogId}&_sort=date&_order=desc`);
    if (!response.ok) throw new Error("Failed to fetch comments");
    return response.json();
  },

  addComment: async (comment: { blogId: string; text: string; user: string; avatar?: string }): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...comment,
        date: new Date().toISOString(),
      }),
    });
    if (!response.ok) throw new Error("Failed to add comment");
    return response.json();
  },
};


import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { blogApi } from "@/lib/api";
import type { Blog, CreateBlogInput, Comment } from "@/types/blog";

export const useBlogs = () => {
  return useQuery<Blog[]>({
    queryKey: ["blogs"],
    queryFn: blogApi.getAll,
  });
};

export const useBlog = (id: string) => {
  return useQuery<Blog>({
    queryKey: ["blogs", id],
    queryFn: () => blogApi.getById(id),
    enabled: !!id,
  });
};

export const useCreateBlog = () => {
  const queryClient = useQueryClient();

  return useMutation<Blog, Error, CreateBlogInput>({
    mutationFn: blogApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
  });
};

export const useLikeBlog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, likes }: { id: string; likes: number }) => blogApi.updateLikes(id, likes),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      queryClient.invalidateQueries({ queryKey: ["blogs", data.id] });
    },
  });
};

export const useComments = (blogId: string) => {
  return useQuery<Comment[]>({
    queryKey: ["comments", blogId],
    queryFn: () => blogApi.getComments(blogId),
    enabled: !!blogId,
  });
};

export const useAddComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: blogApi.addComment,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["comments", variables.blogId] });
    },
  });
};

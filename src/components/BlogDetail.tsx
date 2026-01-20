import { useState, useEffect } from "react";
import type { Blog } from "@/types/blog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, BookOpen, ThumbsUp, Bookmark, Share2 } from "lucide-react";
import { useLikeBlog } from "@/hooks/useBlogs";
import { CommentsSection } from "./CommentsSection";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface BlogDetailProps {
  blog: Blog | null;
}

const categoryColors: Record<string, string> = {
  FINANCE: "bg-teal-100 text-teal-800 border-teal-200",
  TECH: "bg-blue-100 text-blue-800 border-blue-200",
  CAREER: "bg-amber-100 text-amber-800 border-amber-200",
  EDUCATION: "bg-violet-100 text-violet-800 border-violet-200",
  REGULATIONS: "bg-slate-100 text-slate-800 border-slate-200",
  LIFESTYLE: "bg-rose-100 text-rose-800 border-rose-200",
};

// Default author data for blogs without author info
const getDefaultAuthor = (category: string[]): { name: string; title: string; avatar?: string } => {
  const authors = [
    { name: "Arjun Mehta", title: "Senior Financial Analyst", avatar: "https://i.pravatar.cc/150?img=12" },
    { name: "Priya Sharma", title: "CA Mentor & Educator", avatar: "https://i.pravatar.cc/150?img=47" },
    { name: "Rahul Kumar", title: "Tax Consultant", avatar: "https://i.pravatar.cc/150?img=33" },
    { name: "Ananya Patel", title: "Audit Specialist", avatar: "https://i.pravatar.cc/150?img=68" },
    { name: "Vikram Singh", title: "Finance Expert", avatar: "https://i.pravatar.cc/150?img=51" },
  ];

  // Use category to determine author
  if (category.includes("FINANCE")) return authors[0];
  if (category.includes("EDUCATION") || category.includes("CAREER")) return authors[1];
  if (category.includes("REGULATIONS")) return authors[2];
  return authors[Math.floor(Math.random() * authors.length)];
};

export function BlogDetail({ blog }: BlogDetailProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const { mutate: likeBlog } = useLikeBlog();
  const [localLikes, setLocalLikes] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);

  useEffect(() => {
    if (blog) {
      // Check favorites
      const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
      setIsFavorite(favorites.includes(blog.id));

      // Reset likes state when blog changes
      setLocalLikes(blog.likes || 0);
      setHasLiked(false); // Reset hasLiked for new blog (simple session-based like tracking for demo)
    }
  }, [blog]);

  const toggleFavorite = () => {
    if (!blog) return;
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    let newFavorites;
    if (isFavorite) {
      newFavorites = favorites.filter((id: string) => id !== blog.id);
    } else {
      newFavorites = [...favorites, blog.id];
    }
    localStorage.setItem("favorites", JSON.stringify(newFavorites));
    setIsFavorite(!isFavorite);
  };

  const handleLike = () => {
    if (!blog || hasLiked) return;

    const newLikes = localLikes + 1;
    setLocalLikes(newLikes);
    setHasLiked(true);
    likeBlog({ id: blog.id, likes: newLikes });
  };

  if (!blog) {
    return (
      <Card className="bg-white border border-slate-200 animate-fade-in h-full">
        <CardContent className="h-full flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
          <div className="mb-6">
            <div className="inline-block p-6 bg-slate-50 rounded-full">
              <BookOpen className="h-16 w-16 text-slate-300" />
            </div>
          </div>
          <h3 className="text-2xl font-semibold text-slate-800 mb-2">Select a Blog</h3>
          <p className="text-slate-500 max-w-sm mx-auto">
            Choose an article from the list to explore insights, tips, and trends.
          </p>
        </CardContent>
      </Card>
    );
  }

  const formattedDate = new Date(blog.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const getCategoryColor = (cat: string) => {
    return categoryColors[cat] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  const author = blog.author || getDefaultAuthor(blog.category);
  const estimatedReadTime = Math.ceil(blog.content.split(/\s+/).length / 200);

  return (
    <Card className="lg:h-full bg-white border border-slate-200 shadow-sm animate-slide-in-right overflow-hidden flex flex-col">
      {/* Subtle accent bar */}
      <div className="h-1 bg-gradient-to-r from-blue-500 to-indigo-500"></div>

      <CardHeader className="bg-white pb-6 pt-8 px-8 border-b border-slate-100 relative">
        {/* Action Buttons */}
        <div className="absolute top-6 right-6 flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            className={`rounded-full hover:bg-slate-100 transition-colors ${isFavorite ? "text-yellow-500" : "text-slate-400"}`}
            onClick={toggleFavorite}
            title={isFavorite ? "Remove from favorites" : "Save for later"}
          >
            <Bookmark className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full hover:bg-slate-100 text-slate-400 hover:text-blue-600 transition-colors"
            title="Share"
          >
            <Share2 className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex flex-wrap gap-2 mb-4 pr-16">
          {blog.category.map((cat) => (
            <Badge
              key={cat}
              variant="outline"
              className={`${getCategoryColor(cat)} border font-medium text-xs px-2.5 py-0.5`}
            >
              {cat}
            </Badge>
          ))}
        </div>

        <CardTitle className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-4">
          {blog.title}
        </CardTitle>

        <div className="flex items-center gap-4 text-sm text-slate-500 border-l-2 border-slate-200 pl-4 py-1">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{formattedDate}</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            <span>{estimatedReadTime} min read</span>
          </div>
        </div>
      </CardHeader>

      <div className="overflow-y-auto flex-grow">
        <CardContent className="space-y-8 p-8">
          {blog.coverImage && (
            <div className="relative overflow-hidden rounded-2xl border border-slate-100 shadow-sm group">
              <img
                src={blog.coverImage}
                alt={blog.title}
                className="w-full h-64 md:h-80 object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          )}

          <div className="space-y-6">
            <div className="p-6 bg-slate-50/80 rounded-xl border border-slate-100">
              <p className="text-lg md:text-xl font-medium text-slate-800 leading-relaxed italic">
                "{blog.description}"
              </p>
            </div>

            <div className="prose prose-slate prose-lg max-w-none text-slate-600 leading-8">
              <p className="whitespace-pre-wrap">
                {blog.content}
              </p>
            </div>
          </div>

          <div className="h-px bg-slate-200 my-8"></div>

          {/* Author & Interactions */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-14 w-14 border-2 border-white shadow-sm">
                <AvatarImage src={author.avatar} />
                <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm text-slate-500 font-medium">Written by</p>
                <p className="text-lg font-bold text-slate-800">{author.name}</p>
                <p className="text-sm text-slate-600">{author.title}</p>
              </div>
            </div>

            <Button
              onClick={handleLike}
              disabled={hasLiked}
              className={`rounded-full px-6 py-6 transition-all ${hasLiked
                ? "bg-rose-100 text-rose-600 hover:bg-rose-200 border-rose-200"
                : "bg-slate-50 text-slate-700 hover:bg-white border-slate-200 shadow-sm hover:shadow"
                } border`}
              variant="outline"
            >
              <ThumbsUp className={`h-5 w-5 mr-2 ${hasLiked ? "fill-current" : ""}`} />
              <span className="font-semibold text-lg">{localLikes}</span>
              <span className="ml-1 font-normal opacity-80">Likes</span>
            </Button>
          </div>

          {/* Comments Section */}
          <div className="pt-8 mt-4">
            <CommentsSection blogId={blog.id} />
          </div>

        </CardContent>
      </div>
    </Card>
  );
}

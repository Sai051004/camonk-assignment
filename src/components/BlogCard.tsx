import type { Blog } from "@/types/blog";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp } from "lucide-react";

interface BlogCardProps {
  blog: Blog;
  onClick: () => void;
  index?: number;
}

// Category icons mapping
// Category icons mapping removed as we use simple text badges for cleaner look

export function BlogCard({ blog, onClick, index = 0 }: BlogCardProps) {
  const formattedDate = new Date(blog.date);
  const now = new Date();
  const daysDiff = Math.floor((now.getTime() - formattedDate.getTime()) / (1000 * 60 * 60 * 24));

  let timeAgo = "";
  if (daysDiff === 0) {
    const hoursDiff = Math.floor((now.getTime() - formattedDate.getTime()) / (1000 * 60 * 60));
    timeAgo = hoursDiff < 1 ? "Just now" : `${hoursDiff} hour${hoursDiff > 1 ? "s" : ""} ago`;
  } else if (daysDiff === 1) {
    timeAgo = "1 day ago";
  } else if (daysDiff < 7) {
    timeAgo = `${daysDiff} days ago`;
  } else if (daysDiff < 30) {
    const weeks = Math.floor(daysDiff / 7);
    timeAgo = `${weeks} week${weeks > 1 ? "s" : ""} ago`;
  } else {
    const months = Math.floor(daysDiff / 30);
    timeAgo = `${months} month${months > 1 ? "s" : ""} ago`;
  }

  const isFeatured = index === 0;



  return (
    <Card
      className="cursor-pointer bg-white border border-slate-100/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group overflow-hidden relative rounded-xl"
      onClick={onClick}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Featured Badge floating */}
      {isFeatured && (
        <div className="absolute top-0 right-0 p-3">
          <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors shadow-none">
            Featured
          </Badge>
        </div>
      )}

      <CardHeader className="pb-3 pt-6 px-6">
        <div className="text-xs font-medium text-slate-400 mb-3 flex items-center justify-between">
          <span className="flex gap-2">
            {blog.category.slice(0, 2).map((cat) => (
              <span key={cat} className="bg-slate-50 text-slate-600 px-2 py-1 rounded-md border border-slate-100 text-[10px] tracking-wider font-semibold uppercase">
                {cat}
              </span>
            ))}
          </span>
          <span>{timeAgo}</span>
        </div>
        <CardTitle className="text-xl font-bold mb-2 text-slate-800 group-hover:text-primary transition-colors leading-tight line-clamp-2">
          {blog.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-6 pb-6">
        <CardDescription className="line-clamp-3 text-slate-500 leading-relaxed text-sm font-normal">
          {blog.description}
        </CardDescription>

        {/* Subtle footer in card */}
        <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
          <span className="text-xs font-medium text-primary flex items-center">
            Read Article <TrendingUp className="h-3 w-3 ml-1" />
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

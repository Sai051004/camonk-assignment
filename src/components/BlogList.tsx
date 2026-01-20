import { useState, useMemo } from "react";
import { useBlogs } from "@/hooks/useBlogs";
import { BlogCard } from "./BlogCard";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, Loader2, Filter, X } from "lucide-react";
import type { Blog } from "@/types/blog";

interface BlogListProps {
  onSelectBlog: (blog: Blog) => void;
}

type SortOption = "newest" | "oldest";

export function BlogList({ onSelectBlog }: BlogListProps) {
  const { data: blogs, isLoading, error } = useBlogs();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  // Extract unique categories
  const categories = useMemo(() => {
    if (!blogs) return [];
    const allCategories = blogs.flatMap((blog) => blog.category);
    return Array.from(new Set(allCategories)).sort();
  }, [blogs]);

  // Filter and sort blogs
  const filteredBlogs = useMemo(() => {
    if (!blogs) return [];

    let result = [...blogs];

    // Filter by category
    if (selectedCategory) {
      result = result.filter((blog) => blog.category.includes(selectedCategory));
    }

    // Sort by date
    result.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortBy === "newest" ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [blogs, selectedCategory, sortBy]);

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="overflow-hidden bg-white/90 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex gap-2">
                  <div className="h-6 w-20 shimmer rounded-full"></div>
                  <div className="h-6 w-16 shimmer rounded-full"></div>
                </div>
                <div className="h-6 w-3/4 shimmer rounded"></div>
                <div className="h-4 w-1/2 shimmer rounded"></div>
                <div className="space-y-2">
                  <div className="h-3 w-full shimmer rounded"></div>
                  <div className="h-3 w-5/6 shimmer rounded"></div>
                  <div className="h-3 w-4/6 shimmer rounded"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        <div className="flex justify-center items-center py-4">
          <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
          <span className="ml-2 text-gray-600">Loading amazing content...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200 animate-fade-in">
        <CardContent className="p-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-red-100 rounded-full">
              <AlertCircle className="h-8 w-8 text-red-500" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-red-800 mb-2">Oops! Something went wrong</h3>
          <p className="text-red-600 mb-4">
            {error instanceof Error ? error.message : "Unknown error"}
          </p>
          <p className="text-sm text-gray-600">
            Make sure the JSON Server is running on port 3001
          </p>
        </CardContent>
      </Card>
    );
  }

  if (!blogs || blogs.length === 0) {
    return (
      <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 animate-fade-in">
        <CardContent className="p-12 text-center">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">No blogs yet!</h3>
          <p className="text-gray-600 mb-6">Start your blogging journey by creating your first amazing post.</p>
          <div className="inline-block px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-sm font-semibold animate-pulse">
            Get Started →
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filters and Sort Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-slate-200 shadow-sm">

        {/* Categories */}
        <div className="flex flex-wrap gap-2 items-center">
          <div className="flex items-center text-slate-500 mr-2">
            <Filter className="h-4 w-4 mr-1" />
            <span className="text-sm font-medium">Filter:</span>
          </div>

          <Button
            variant={selectedCategory === null ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(null)}
            className={`rounded-full ${selectedCategory === null ? 'bg-slate-800 text-white' : 'text-slate-600'}`}
          >
            All
          </Button>

          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full ${selectedCategory === category ? 'bg-blue-600 text-white hover:bg-blue-700' : 'text-slate-600 hover:text-blue-600'}`}
            >
              {category}
            </Button>
          ))}

          {selectedCategory && (
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 rounded-full text-slate-400 hover:text-slate-600"
              onClick={() => setSelectedCategory(null)}
              title="Clear filter"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500 font-medium whitespace-nowrap">Sort by:</span>
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button
              onClick={() => setSortBy("newest")}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${sortBy === "newest"
                ? "bg-white text-slate-800 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
                }`}
            >
              Newest
            </button>
            <button
              onClick={() => setSortBy("oldest")}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${sortBy === "oldest"
                ? "bg-white text-slate-800 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
                }`}
            >
              Oldest
            </button>
          </div>
        </div>
      </div>

      {/* Blog List */}
      <div className="space-y-4">
        {filteredBlogs.length > 0 ? (
          filteredBlogs.map((blog, index) => (
            <div
              key={blog.id}
              className="animate-slide-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <BlogCard blog={blog} onClick={() => onSelectBlog(blog)} index={index} />
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-white/50 rounded-xl border border-slate-100 border-dashed">
            <p className="text-slate-500">No blogs found in this category.</p>
            <Button
              variant="link"
              onClick={() => setSelectedCategory(null)}
              className="mt-2 text-blue-600"
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from "react";
import { BlogList } from "../components/BlogList";
import { BlogDetail } from "../components/BlogDetail";
import { CreateBlogForm } from "../components/CreateBlogForm";
import type { Blog } from "../types/blog";

interface HomePageProps {
  showCreateForm: boolean;
  onCloseCreateForm: () => void;
}

export function HomePage({ showCreateForm, onCloseCreateForm }: HomePageProps) {
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  const handleSelectBlog = (blog: Blog) => {
    setSelectedBlog(blog);
    onCloseCreateForm();
  };

  const handleCreateSuccess = () => {
    onCloseCreateForm();
    setSelectedBlog(null);
  };

  return (
    <main className="container mx-auto px-4 py-12 relative z-10 flex-grow">
      {/* Hero Section */}
      <div className="text-center mb-16 animate-fade-in pt-8">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground tracking-tight text-gradient-primary pb-2">
          CA Monk Blog
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light">
          Stay updated with the latest trends in finance, accounting, and career growth
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Panel - Blog List or Create Form */}
        <div className="space-y-6 animate-slide-in-left">
          {showCreateForm ? (
            <CreateBlogForm onSuccess={handleCreateSuccess} />
          ) : (
            <>
              <h2 className="text-2xl font-semibold text-slate-800 mb-2">Latest Articles</h2>
              <BlogList onSelectBlog={handleSelectBlog} />
            </>
          )}
        </div>

        {/* Right Panel - Blog Detail */}
        <div className="lg:sticky lg:top-24 lg:h-fit animate-slide-in-right">
          <BlogDetail blog={selectedBlog} />
        </div>
      </div>
    </main>
  );
}

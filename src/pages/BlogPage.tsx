import { useParams, Link } from "react-router-dom";
import { useBlog } from "@/hooks/useBlogs";
import { BlogDetail } from "@/components/BlogDetail";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";

export function BlogPage() {
    const { id } = useParams<{ id: string }>();
    // Use the hook but handle undefined id safely
    const { data: blog, isLoading } = useBlog(id || "");

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            </div>
        );
    }

    if (!blog) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <h2 className="text-2xl font-bold text-slate-800 mb-4">Blog not found</h2>
                <Link to="/">
                    <Button>Return Home</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 py-8">
            <div className="container mx-auto px-4">
                <Link to="/" className="inline-block mb-6">
                    <Button variant="ghost" className="hover:bg-white/50 text-slate-600">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back to Home
                    </Button>
                </Link>

                {/* Reuse BlogDetail component but ensure it takes full width */}
                <div className="max-w-4xl mx-auto">
                    <BlogDetail blog={blog} />
                </div>
            </div>
        </div>
    );
}

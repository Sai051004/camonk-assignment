import { useState, useEffect } from "react";
import { useBlogs } from "@/hooks/useBlogs";
import { BlogCard } from "@/components/BlogCard";
import { Card, CardContent } from "@/components/ui/card";
import { Bookmark, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import type { Blog } from "@/types/blog";

export function SavedBlogs() {
    const { data: blogs, isLoading } = useBlogs();
    const [savedBlogIds, setSavedBlogIds] = useState<string[]>([]);
    const [savedBlogs, setSavedBlogs] = useState<Blog[]>([]);

    useEffect(() => {
        // Load favorites from local storage
        const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
        setSavedBlogIds(favorites);
    }, []);

    useEffect(() => {
        if (blogs && savedBlogIds.length > 0) {
            const filtered = blogs.filter(blog => savedBlogIds.includes(blog.id));
            setSavedBlogs(filtered);
        } else {
            setSavedBlogs([]);
        }
    }, [blogs, savedBlogIds]);

    // Handle clicking a blog card - this part is tricky because we don't have a direct "view" action in BlogCard props
    // BlogCard usually takes an onClick, which in Home selects it. 
    // For now, we can perhaps just navigate or reusing the same "select" pattern might require the parent to handle it.
    // Actually, typically in a multi-page app, clicking a card should go to /blog/:id. 
    // The current app uses a split-view on Home. 
    // If we really want to reuse BlogCard effectively here without a detailed view on this page, 
    // we might want to link it back to home with the ID selected, or implementing a standalone blog page.
    // Given the current architecture (Home has the detail view), maybe we should just show the cards.
    // But wait, the user wants "Saved Blogs". If they click it, where do they go?
    // If I reuse BlogCard, I need an onClick.
    // Let's assume for now we probably want to navigate to the Home page with that blog open? 
    // Or maybe a dedicated Blog page? 
    // The current `App.tsx` only has `/` and `/about`. And `/` handles the blog detail.
    // Maybe I should add a simple Detail view here? Or better, just link to a new `/blog/:id` route?
    // But `/blog/:id` doesn't exist yet. The Home page does the split view.
    // Let's stick to the simplest MVP: Show the list. If they click, we could maybe show a modal or just navigate to home?
    // Let's make it navigate to `/?blogId=...` and update Home to respect that?
    // Or just simpler: Add a `BlogDetail` on this page too? 
    // Let's try adding a simple "View" button or just making the card click go to Home.
    // Actually, to be consistent with the user's "Review later" request, they probably want to read it.
    // I will make the card click navigate to `/` but the state won't persist.
    // Ideally, I should refactor to `/blogs/:id`. 
    // For this task, I will keep it simple. I'll pass a dummy onClick or one that navigates to `/`.
    // Wait, if I navigate to `/`, the user loses context. 
    // Creating a dedicated `/blogs/:id` page is the most robust way, but implies a larger refactor.
    // User asked for "Saved Blogs" list.
    // I will render the `BlogList` style grid. When clicked, I'll direct them to a new `/blog/:id` page 
    // which I will create by wrapping `BlogDetail` in a page component. This seems like the "Advanced" step.

    // Let's create a `BlogPage.tsx` for `/blog/:id` as well? 
    // It wasn't explicitly asked but it makes "Saved Blogs" usable. 
    // Or I can just render `BlogDetail` in a modal?
    // Actually, I'll just use the `BlogPage` approach. It's cleaner.

    // Wait, I shouldn't overengineer.
    // Let's just render the list. If they Click, I'll use a `useNavigate` to go to `/blog/:id`.
    // I'll need to Add that route too.

    return (
        <div className="container mx-auto px-4 py-8 min-h-screen animate-fade-in">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
                    <Bookmark className="h-8 w-8 text-blue-600 fill-blue-600" />
                    Saved Blogs
                </h1>
                <p className="text-slate-600 mt-2">
                    Your personal collection of articles to read later.
                </p>
            </div>

            {isLoading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                </div>
            ) : savedBlogs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {savedBlogs.map((blog, index) => (
                        <div key={blog.id} className="relative group">
                            {/* We wrap with Link to a detail page we'll create */}
                            <Link to={`/blog/${blog.id}`}>
                                <BlogCard
                                    blog={blog}
                                    onClick={() => { }} // No-op, the Link handles nav
                                    index={index}
                                />
                            </Link>
                        </div>
                    ))}
                </div>
            ) : (
                <Card className="bg-slate-50 border-dashed border-2 border-slate-200">
                    <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="bg-white p-4 rounded-full mb-4 shadow-sm">
                            <Bookmark className="h-8 w-8 text-slate-300" />
                        </div>
                        <h3 className="text-xl font-semibold text-slate-800 mb-2">No saved blogs yet</h3>
                        <p className="text-slate-500 mb-6 max-w-sm">
                            When you find an interesting article, click the bookmark icon to save it here for later.
                        </p>
                        <Link to="/">
                            <Button>Browse Articles</Button>
                        </Link>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}

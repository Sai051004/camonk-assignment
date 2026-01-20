import { useState } from "react";
import { useComments, useAddComment } from "@/hooks/useBlogs";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageCircle, Send, User } from "lucide-react";

// Fallback date formatter since we might not have date-fns
const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return date.toLocaleDateString();
};

interface CommentsSectionProps {
    blogId: string;
}

export function CommentsSection({ blogId }: CommentsSectionProps) {
    const { data: comments, isLoading } = useComments(blogId);
    const { mutate: addComment, isPending } = useAddComment();
    const [newComment, setNewComment] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        // Simulate a user for now
        const mockUser = {
            blogId,
            text: newComment,
            user: "Guest User",
            avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
        };

        addComment(mockUser, {
            onSuccess: () => {
                setNewComment("");
            },
        });
    };

    return (
        <div className="space-y-6">
            <h3 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-blue-600" />
                Comments <span className="text-slate-400 text-sm font-normal">({comments?.length || 0})</span>
            </h3>

            {/* Comment Form */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <form onSubmit={handleSubmit} className="flex gap-4">
                    <Avatar className="h-10 w-10 border border-slate-200">
                        <AvatarFallback><User className="h-5 w-5 text-slate-400" /></AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-3">
                        <textarea
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Share your thoughts..."
                            className="w-full min-h-[80px] p-3 text-sm text-slate-700 placeholder:text-slate-400 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
                        />
                        <div className="flex justify-end">
                            <Button
                                type="submit"
                                disabled={!newComment.trim() || isPending}
                                className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 h-auto text-sm"
                            >
                                {isPending ? "Posting..." : (
                                    <>Post Comment <Send className="ml-2 h-3 w-3" /></>
                                )}
                            </Button>
                        </div>
                    </div>
                </form>
            </div>

            {/* Comments List */}
            <div className="space-y-4">
                {isLoading ? (
                    <div className="space-y-4">
                        {[1, 2].map((i) => (
                            <div key={i} className="flex gap-4 animate-pulse">
                                <div className="h-10 w-10 bg-slate-200 rounded-full"></div>
                                <div className="flex-1 space-y-2">
                                    <div className="h-4 w-1/4 bg-slate-200 rounded"></div>
                                    <div className="h-10 bg-slate-200 rounded"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : comments?.length === 0 ? (
                    <div className="text-center py-8 text-slate-500">
                        No comments yet. Be the first to start the conversation!
                    </div>
                ) : (
                    comments?.map((comment) => (
                        <div key={comment.id} className="flex gap-4 group">
                            <Avatar className="h-10 w-10 border border-slate-200">
                                <AvatarImage src={comment.avatar} />
                                <AvatarFallback>{comment.user.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm group-hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="font-semibold text-slate-800 text-sm">{comment.user}</span>
                                        <span className="text-xs text-slate-400">{formatDate(comment.date)}</span>
                                    </div>
                                    <p className="text-slate-600 text-sm leading-relaxed">{comment.text}</p>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

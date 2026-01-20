import { useState } from "react";
import { useCreateBlog } from "@/hooks/useBlogs";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { X, Plus as PlusIcon, FileText } from "lucide-react";

const CATEGORY_OPTIONS = [
  "FINANCE",
  "TECH",
  "CAREER",
  "EDUCATION",
  "REGULATIONS",
  "LIFESTYLE",
];

const categoryColors: Record<string, string> = {
  FINANCE: "bg-teal-100 text-teal-800 border-teal-200",
  TECH: "bg-blue-100 text-blue-800 border-blue-200",
  CAREER: "bg-amber-100 text-amber-800 border-amber-200",
  EDUCATION: "bg-violet-100 text-violet-800 border-violet-200",
  REGULATIONS: "bg-slate-100 text-slate-800 border-slate-200",
  LIFESTYLE: "bg-rose-100 text-rose-800 border-rose-200",
};

export function CreateBlogForm({ onSuccess }: { onSuccess?: () => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [newCategory, setNewCategory] = useState("");

  const createBlog = useCreateBlog();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !description || !content || selectedCategories.length === 0) {
      return;
    }

    try {
      await createBlog.mutateAsync({
        title,
        description,
        content,
        coverImage: coverImage || "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
        category: selectedCategories,
      });

      // Reset form
      setTitle("");
      setDescription("");
      setContent("");
      setCoverImage("");
      setSelectedCategories([]);
      setNewCategory("");

      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error("Failed to create blog:", error);
    }
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const addCustomCategory = () => {
    if (newCategory.trim() && !selectedCategories.includes(newCategory.trim().toUpperCase())) {
      setSelectedCategories((prev) => [...prev, newCategory.trim().toUpperCase()]);
      setNewCategory("");
    }
  };

  const removeCategory = (category: string) => {
    setSelectedCategories((prev) => prev.filter((c) => c !== category));
  };

  const getCategoryColor = (cat: string) => {
    return categoryColors[cat] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  return (
    <Card className="bg-white border border-slate-200 shadow-sm animate-slide-in-up overflow-hidden">
      {/* Subtle accent bar */}
      <div className="h-1 bg-slate-200"></div>

      <CardHeader className="bg-slate-50/50 border-b border-slate-100">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-slate-800 rounded-lg">
            <FileText className="h-5 w-5 text-white" />
          </div>
          <CardTitle className="text-2xl font-semibold text-slate-800">
            Create New Blog
          </CardTitle>
        </div>
      </CardHeader>
      
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-base font-medium text-slate-700">
              Title *
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter blog title..."
              required
              className="border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-base font-medium text-slate-700">
              Description *
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write a compelling description..."
              rows={3}
              required
              className="border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content" className="text-base font-medium text-slate-700">
              Content *
            </Label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your blog content here..."
              rows={8}
              required
              className="border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="coverImage" className="text-base font-medium text-slate-700">
              Cover Image URL
            </Label>
            <Input
              id="coverImage"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-200"
            />
          </div>

          <div className="space-y-3">
            <Label className="text-base font-medium text-slate-700">Categories *</Label>
            <div className="flex flex-wrap gap-2 p-4 bg-slate-50 rounded-lg border border-slate-200">
              {CATEGORY_OPTIONS.map((cat) => (
                <Badge
                  key={cat}
                  variant="outline"
                  className={`${getCategoryColor(cat)} border font-medium text-xs cursor-pointer hover:shadow-sm transition-shadow ${
                    selectedCategories.includes(cat) ? 'ring-2 ring-blue-400 ring-offset-1' : ''
                  }`}
                  onClick={() => toggleCategory(cat)}
                >
                  {cat}
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                placeholder="Add custom category"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCustomCategory();
                  }
                }}
                className="border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-200"
              />
              <Button 
                type="button" 
                onClick={addCustomCategory}
                variant="outline"
                className="border border-slate-300 hover:border-blue-400 hover:bg-blue-50 transition-all duration-200"
              >
                <PlusIcon className="h-4 w-4 mr-1" />
                Add
              </Button>
            </div>
            {selectedCategories.length > 0 && (
              <div className="flex flex-wrap gap-2 p-3 bg-white rounded-lg border border-slate-200">
                <span className="text-sm font-medium text-slate-600 w-full mb-1">Selected:</span>
                {selectedCategories.map((cat) => (
                  <Badge 
                    key={cat} 
                    variant="outline"
                    className={`${getCategoryColor(cat)} border font-medium text-xs flex items-center gap-1`}
                  >
                    {cat}
                    <button
                      type="button"
                      onClick={() => removeCategory(cat)}
                      className="ml-1 hover:bg-slate-200 rounded-full p-0.5 transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <Button 
            type="submit" 
            disabled={createBlog.isPending} 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white border-0 shadow-sm hover:shadow transition-all duration-200 text-base font-medium py-6"
          >
            {createBlog.isPending ? (
              <span className="flex items-center justify-center">
                <span className="animate-spin mr-2">⏳</span>
                Creating...
              </span>
            ) : (
              <span className="flex items-center justify-center">
                <FileText className="h-5 w-5 mr-2" />
                Create Blog
              </span>
            )}
          </Button>

          {createBlog.isError && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600 font-medium">
                ⚠️ Error: {createBlog.error instanceof Error ? createBlog.error.message : "Failed to create blog"}
              </p>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}

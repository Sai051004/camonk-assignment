import { useState } from "react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { GraduationCap, User, Menu, X } from "lucide-react";

interface NavbarProps {
  onShowCreateForm?: () => void;
  showCreateForm?: boolean;
  onShowBlogList?: () => void;
}

export function Navbar({ onShowCreateForm, showCreateForm, onShowBlogList }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass border-b border-slate-200/50 transition-all duration-300">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-800 rounded-lg">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-slate-800">CA MONK</span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link to="/" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200">
              Home
            </Link>
            <Link to="/about" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200">
              About Us
            </Link>
            <Link to="/saved" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200">
              Saved Blogs
            </Link>

          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {!showCreateForm ? (
              <Button
                onClick={onShowCreateForm}
                className="bg-blue-600 hover:bg-blue-700 text-white border-0 shadow-sm hover:shadow transition-all duration-200"
              >
                Create Blog
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={onShowBlogList}
                className="border border-slate-300 hover:border-blue-400 hover:bg-blue-50 transition-all duration-200"
              >
                View Blogs
              </Button>
            )}
            <Button className="bg-slate-800 hover:bg-slate-900 text-white border-0 shadow-sm hover:shadow transition-all duration-200">
              <User className="h-4 w-4 mr-2" />
              Profile
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-slate-700" />
            ) : (
              <Menu className="h-6 w-6 text-slate-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-slate-200 pt-4 animate-slide-in-up">
            <nav className="flex flex-col gap-4 mb-4">
              <Link to="/" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200">
                Home
              </Link>
              <Link to="/about" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200">
                About Us
              </Link>
              <Link to="/saved" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200">
                Saved Blogs
              </Link>

            </nav>
            <div className="flex flex-col gap-2">
              {!showCreateForm ? (
                <Button
                  onClick={() => {
                    onShowCreateForm?.();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white border-0"
                >
                  Create Blog
                </Button>
              ) : (
                <Button
                  variant="outline"
                  onClick={() => {
                    onShowBlogList?.();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full border border-slate-300 hover:border-blue-400 hover:bg-blue-50"
                >
                  View Blogs
                </Button>
              )}
              <Button className="w-full bg-slate-800 hover:bg-slate-900 text-white border-0">
                <User className="h-4 w-4 mr-2" />
                Profile
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

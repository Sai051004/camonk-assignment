import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { AboutUs } from "./pages/AboutUs";
import { SavedBlogs } from "./pages/SavedBlogs";
import { BlogPage } from "./pages/BlogPage";

function App() {
  const [showCreateForm, setShowCreateForm] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background flex flex-col font-sans text-foreground selection:bg-primary/20">

        {/* Navbar */}
        <Navbar
          onShowCreateForm={() => setShowCreateForm(true)}
          showCreateForm={showCreateForm}
          onShowBlogList={() => setShowCreateForm(false)}
        />

        {/* Main Content */}
        <Routes>
          <Route path="/" element={
            <HomePage
              showCreateForm={showCreateForm}
              onCloseCreateForm={() => setShowCreateForm(false)}
            />
          } />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/saved" element={<SavedBlogs />} />
          <Route path="/blog/:id" element={<BlogPage />} />
        </Routes>

        {/* Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;

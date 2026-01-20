# CA Monk Blog Application 🚀

> A professional, modern, and responsive blog application developed as a frontend assignment for CA Monk.

This project showcases a production-ready React application featuring advanced state management, a polished UI with "glassmorphism" aesthetics, and a robust component architecture. It is built to seamlessly bridge the gap between content consumption and user interaction.

---

## 📖 Table of Contents

- [Project Overview](#-project-overview)
- [✨ Key Features](#-key-features)
- [🛠️ Tech Stack & Architecture](#-tech-stack--architecture)
- [⚙️ Installation & Setup](#-installation--setup)
- [� Project Structure](#-project-structure)
- [🔌 API Documentation](#-api-documentation)
- [🎨 Design Decisions](#-design-decisions)
- [✅ Assignment Compliance](#-assignment-compliance)

---

## 🔭 Project Overview

The **CA Monk Blog App** is designed to be a "Finance/Professional" themed platform. It goes beyond simple CRUD operations by implementing a personalized user experience with local bookmarks, social interactions (likes/comments), and a refined visual identity.

The application uses **JSON Server** to mock a RESTful API, providing realistic data persistence for blogs, likes, and comments, while using **LocalStorage** for client-side persistence of "Saved Blogs".

### 📸 Project Previews

![Dashboard Preview](./public/preview-dashboard.png)
*Figure 1: Dashboard with Glassmorphism Navbar and Blog Lists*

![Detail Page Preview](./public/preview-detail.png)
*Figure 2: Blog Detail View with Likes and Comments*

---

## ✨ Key Features

### 1. 📝 Blog Management
-   **Browse Articles**: View a paginated-style list of articles.
-   **Filtering**: Instantly filter blogs by categories (e.g., Finance, Tech, Career).
-   **Sorting**: Sort articles by "Newest" or "Oldest" to find relevant content.
-   **Read Mode**: A dedicated, typography-optimized reading view for individual articles.
-   **Create Post**: A complete form with validation to publish new content, including category selection and cover image URL.

### 2. ❤️ User Interaction & Engagement
-   **Like System**: Users can like articles. The UI updates instantly (optimistic update) while the request is sent to the server.
-   **Comments**: A fully functional comment section per blog post. Users can add comments which are saved to the backend.
-   **Saved Blogs**: users can "bookmark" articles for later reading. This list is persisted in the browser's LocalStorage, ensuring favorites remain even after a refresh.

### 3. 🎨 UI/UX Excellence
-   **Glassmorphism Navbar**: A sticky, translucent header that blurs the content behind it for a modern feel.
-   **Responsive Design**: Mobile-first approach. The layout adapts gracefully from mobile drawers to desktop grids.
-   **Micro-interactions**: Smooth hover effects on cards, buttons, and badges.
-   **Loading States**: Skeleton screens provide visual feedback while data loads, preventing layout shift.
-   **Error Handling**: Friendly error messages and boundary states when API calls fail.

---

## 🛠️ Tech Stack & Architecture

This project is built using a modern React ecosystem focused on performance and developer experience.

| Category | Technology | Reason for Choice |
| :--- | :--- | :--- |
| **Framework** | **React 18** + **Vite** | Fast build times, component-based architecture. |
| **Language** | **TypeScript** | Type safety, better autocomplete, and fewer runtime errors. |
| **Styling** | **Tailwind CSS** | Utility-first styling for rapid UI development and consistency. |
| **Components** | **shadcn/ui** | Accessible, unstyled components (Radix UI) styled with Tailwind. |
| **State** | **TanStack Query** | Powerful data fetching, caching, and server-state management. |
| **Routing** | **React Router v6** | Client-side routing for a seamless Single Page Application (SPA). |
| **Backend** | **JSON Server** | Full fake REST API with zero coding for the backend. |
| **Assets** | **Lucide React** | Consistent, clean SVG icons. |

### Architecture Pattern
-   **Components**: Kept small and focused. `ui/` contains generic primitives, whilst feature components (e.g., `BlogCard`) contains business logic.
-   **Hooks**: Custom hooks (`useBlogs`, `useCreateBlog`) encapsulate data fetching logic, keeping components clean.
-   **Services**: `api.ts` acts as a centralized service layer for all HTTP requests.

---

## ⚙️ Installation & Setup

Follow these steps to get the project running on your local machine.

### Prerequisites
-   Node.js (v18+)
-   npm or yarn

### Steps

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/YOUR_USERNAME/camonk-interview.git
    cd camonk-interview
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Start the Backend Server**
    The application relies on a local JSON server running on port `3001`.
    ```bash
    npm run server
    ```
    *You should see "JSON Server is running" in the terminal.*

4.  **Start the Frontend**
    Open a new terminal window/tab and run:
    ```bash
    npm run dev
    ```

5.  **Launch**
    Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📂 Project Structure

```text
src/
├── components/          # React Components
│   ├── ui/              # shadcn/ui generic components (Button, Card...)
│   ├── BlogCard.tsx     # Display card for blog summary
│   ├── BlogDetail.tsx   # Full article view component
│   ├── BlogList.tsx     # Smart component for filtering/listing blogs
│   ├── CommentsSection.tsx # Comment handling UI
│   ├── CreateBlogForm.tsx  # Form for creating new posts
│   ├── Navbar.tsx       # Main navigation
│   └── Footer.tsx       # Site footer
├── hooks/               # Custom React Query Hooks
│   └── useBlogs.ts      # Logic for fetching, creating, and liking blogs
├── lib/                 # Utilities
│   ├── api.ts           # Centralized API definitions
│   └── utils.ts         # Class merging helper
├── pages/               # Page-level Components (Routes)
│   ├── HomePage.tsx     # Main dashboard
│   ├── BlogPage.tsx     # Individual blog wrapper
│   ├── SavedBlogs.tsx   # Favorites page
│   └── AboutUs.tsx      # Static content page
├── types/               # TypeScript Definitions
│   └── blog.ts          # Interfaces for Blog, Comment, etc.
└── App.tsx              # App entry point & Routing
```

---

## 🔌 API Documentation

The mock backend (`db.json`) serves the following resources.

### Blogs (`/blogs`)
*   **GET** `/blogs`: Retrieve all blogs.
*   **GET** `/blogs/:id`: Retrieve a specific blog.
*   **POST** `/blogs`: Create a new blog.
    *   *Payload*: `{ title, description, category[], content, coverImage, date }`
*   **PATCH** `/blogs/:id`: Update blog (used for Likes).

### Comments (`/comments`)
*   **GET** `/comments`: Get all comments.
*   **GET** `/comments?blogId=:id`: Get comments for a specific blog.
*   **POST** `/comments`: Add a new comment.

---

## 🎨 Design Decisions

1.  **Professional Palette**: We moved away from generic colors to a specific "Navy & Slate" palette to reflect a serious, finance-oriented platform.
2.  **Card Layout**: Blog cards use a clean layout with badges for categories, ensuring information is scannable.
3.  **Optimistic UI**: When a user Likes a post, the UI updates *immediately* while the server request happens in the background, making the app feel incredibly fast.

---

## ✅ Assignment Compliance Checklist

-   [x] **TanStack Query**: Used `useQuery` for fetching and `useMutation` for mutations.
-   [x] **Tailwind CSS**: 100% of the styling is utility-first Tailwind.
-   [x] **shadcn/ui**: Integrated `Card`, `Button`, `Input`, `Textarea`, `Badge`, `Avatar`.
-   [x] **Responsiveness**: Verified on Mobile, Tablet, and Desktop breakpoints.
-   [x] **Functionality**: Create, Read, List, Filter, Sort are all functional.

---

**Built with ❤️ for CA Monk.**

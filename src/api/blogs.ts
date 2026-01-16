import type { Blog, CreateBlogInput } from "../types/blog";

const API_BASE = "http://localhost:3001";

export const fetchBlogs = async (): Promise<Blog[]> => {
    const res = await fetch(`${API_BASE}/blogs`);
    if (!res.ok) throw new Error("Failed to fetch blogs");
    return res.json();
};

export const fetchBlogById = async (id: string): Promise<Blog> => {
    const res = await fetch(`${API_BASE}/blogs/${id}`);
    if (!res.ok) throw new Error("Failed to fetch blog");
    return res.json();
};

export const createBlog = async (blog: CreateBlogInput): Promise<Blog> => {
    // Fetch existing blogs to get the next sequential ID
    const existingBlogs = await fetchBlogs();
    const maxId = existingBlogs.reduce((max, b) => {
        const numId = parseInt(b.id, 10);
        return !isNaN(numId) && numId > max ? numId : max;
    }, 0);
    const nextId = String(maxId + 1);

    const res = await fetch(`${API_BASE}/blogs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            id: nextId,
            title: blog.title,
            category: blog.category,
            description: blog.description,
            date: new Date().toISOString(),
            coverImage: blog.coverImage,
            content: blog.content,
        }),
    });
    if (!res.ok) throw new Error("Failed to create blog");
    return res.json();
};

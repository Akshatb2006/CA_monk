import { memo } from "react";
import { useBlogs } from "../hooks/useBlogs";
import BlogCard from "./BlogCard";

const BlogListSkeleton = memo(() => (
    <div className="animate-pulse">
        {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="p-4 border-b">
                <div className="flex gap-2 mb-2">
                    <div className="h-3 w-16 bg-gray-200 rounded" />
                    <div className="h-3 w-12 bg-gray-200 rounded" />
                </div>
                <div className="h-5 w-3/4 bg-gray-200 rounded mb-2" />
                <div className="h-4 w-full bg-gray-200 rounded mb-1" />
                <div className="h-4 w-2/3 bg-gray-200 rounded mb-2" />
                <div className="h-3 w-20 bg-gray-200 rounded" />
            </div>
        ))}
    </div>
));
BlogListSkeleton.displayName = "BlogListSkeleton";

const BlogList = memo(() => {
    const { data: blogs, isLoading, error } = useBlogs();

    if (isLoading) return <BlogListSkeleton />;
    if (error) return <div className="text-center text-red-500 p-4">Failed to load blogs</div>;
    if (!blogs?.length) return <div className="text-center text-gray-500 p-4">No blogs found</div>;

    return (
        <div>
            <h2 className="font-semibold text-base px-4 py-3 border-b bg-gray-50 text-gray-800">Latest Articles</h2>
            <div className="overflow-y-auto max-h-[calc(100vh-280px)]">
                {blogs.map((blog) => (
                    <BlogCard key={blog.id} blog={blog} />
                ))}
            </div>
        </div>
    );
});

BlogList.displayName = "BlogList";
export default BlogList;

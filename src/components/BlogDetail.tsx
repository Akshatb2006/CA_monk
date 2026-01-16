import { memo, useMemo } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store";
import { useBlog } from "../hooks/useBlogs";
import { Share2, ThumbsUp, MessageSquare } from "lucide-react";
import { Button } from "./ui/button";

const BlogDetailSkeleton = memo(() => (
    <div className="p-6 animate-pulse">
        <div className="w-full h-64 bg-gray-200 rounded-lg mb-6" />
        <div className="flex gap-2 mb-4">
            <div className="h-6 w-20 bg-gray-200 rounded-full" />
            <div className="h-6 w-16 bg-gray-200 rounded-full" />
        </div>
        <div className="h-8 w-3/4 bg-gray-200 rounded mb-4" />
        <div className="flex gap-4 mb-6">
            <div className="h-4 w-24 bg-gray-200 rounded" />
            <div className="h-4 w-16 bg-gray-200 rounded" />
            <div className="h-4 w-20 bg-gray-200 rounded" />
        </div>
        <div className="space-y-3">
            <div className="h-4 w-full bg-gray-200 rounded" />
            <div className="h-4 w-full bg-gray-200 rounded" />
            <div className="h-4 w-2/3 bg-gray-200 rounded" />
        </div>
    </div>
));
BlogDetailSkeleton.displayName = "BlogDetailSkeleton";

const BlogDetail = memo(() => {
    const selectedBlogId = useSelector((state: RootState) => state.ui.selectedBlogId);
    const { data: blog, isLoading, error } = useBlog(selectedBlogId);

    const formattedDate = useMemo(() => {
        if (!blog) return "";
        return new Date(blog.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });
    }, [blog]);

    const readTime = useMemo(() => {
        if (!blog) return 0;
        return Math.max(1, Math.ceil(blog.content.split(" ").length / 200));
    }, [blog]);

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: blog?.title,
                text: blog?.description,
                url: window.location.href,
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            alert("Link copied to clipboard!");
        }
    };

    if (!selectedBlogId) {
        return (
            <div className="flex items-center justify-center h-full text-gray-400 p-6">
                Select a blog to read
            </div>
        );
    }

    if (isLoading) return <BlogDetailSkeleton />;
    if (error || !blog) return <div className="text-center text-red-500 p-4">Failed to load blog</div>;

    return (
        <article className="p-5 overflow-y-auto max-h-[calc(100vh-200px)]">
            {/* Cover Image */}
            <img
                src={blog.coverImage}
                alt={blog.title}
                className="w-full h-64 object-cover rounded-lg mb-4"
            />

            {/* Category & Read Time */}
            <div className="flex items-center gap-3 text-xs mb-2">
                <span className="text-indigo-600 font-semibold uppercase">
                    {blog.category.join(" · ")}
                </span>
                <span className="text-gray-400">·</span>
                <span className="text-gray-500">{readTime} min read</span>
            </div>

            {/* Title */}
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 leading-tight">
                {blog.title} in {new Date(blog.date).getFullYear()}
            </h1>

            {/* Share Button */}
            <Button
                onClick={handleShare}
                className="bg-indigo-600 hover:bg-indigo-700 text-white mb-4 text-xs h-8 px-3"
            >
                <Share2 className="h-3.5 w-3.5" />
                Share Article
            </Button>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-5 text-xs text-gray-500 mb-5 pb-5 border-b">
                <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] text-gray-400 uppercase tracking-wide">Category</span>
                    <span className="font-medium text-gray-700">{blog.category.join(" & ")}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] text-gray-400 uppercase tracking-wide">Read Time</span>
                    <span className="font-medium text-gray-700">{readTime} Mins</span>
                </div>
                <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] text-gray-400 uppercase tracking-wide">Date</span>
                    <span className="font-medium text-gray-700">{formattedDate}</span>
                </div>
            </div>

            {/* Content */}
            <div className="prose prose-gray max-w-none">
                {blog.content.split("\n\n").map((paragraph, i) => (
                    <p key={i} className="mb-4 text-gray-600 leading-relaxed">
                        {paragraph}
                    </p>
                ))}
            </div>

            {/* Author Footer */}
            <div className="mt-8 pt-6 border-t flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                        <span className="text-indigo-600 font-semibold text-sm">AM</span>
                    </div>
                    <div>
                        <p className="font-medium text-gray-900">Written by Arjun Mehta</p>
                        <p className="text-sm text-gray-500">Senior Financial Analyst</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <button className="text-gray-400 hover:text-indigo-600 transition-colors">
                        <ThumbsUp className="h-5 w-5" />
                    </button>
                    <button className="text-gray-400 hover:text-indigo-600 transition-colors">
                        <MessageSquare className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </article>
    );
});

BlogDetail.displayName = "BlogDetail";
export default BlogDetail;


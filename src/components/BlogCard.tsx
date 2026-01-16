import { memo, useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { Blog } from "../types/blog";
import type { RootState } from "../store";
import { setSelectedBlog } from "../store/uiSlice";
import { cn } from "../lib/utils";
import { Badge } from "./ui/badge";
import { ArrowUpRight } from "lucide-react";

interface BlogCardProps {
    blog: Blog;
}

// Generate consistent tag based on blog content
const getTagForBlog = (blog: Blog): { label: string; variant: "default" | "secondary" | "outline" } | null => {
    const title = blog.title.toLowerCase();
    const categories = blog.category.map(c => c.toLowerCase());

    if (title.includes("fintech") || title.includes("future")) {
        return { label: "Featured", variant: "default" };
    }
    if (title.includes("ca finals") || title.includes("career") || categories.includes("education")) {
        return { label: "Study Tips", variant: "secondary" };
    }
    if (title.includes("tax") || categories.includes("regulations")) {
        return { label: "Taxation", variant: "outline" };
    }
    if (title.includes("audit") || title.includes("skills")) {
        return { label: "Development", variant: "secondary" };
    }
    return null;
};

const BlogCard = memo(({ blog }: BlogCardProps) => {
    const dispatch = useDispatch();
    const selectedBlogId = useSelector((state: RootState) => state.ui.selectedBlogId);
    const isSelected = selectedBlogId === blog.id;

    const handleClick = useCallback(() => dispatch(setSelectedBlog(blog.id)), [dispatch, blog.id]);

    const tag = useMemo(() => getTagForBlog(blog), [blog]);

    // Calculate days ago
    const daysAgo = useMemo(() => {
        const diff = Date.now() - new Date(blog.date).getTime();
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        if (days === 0) return "Today";
        if (days === 1) return "1 day ago";
        if (days < 7) return `${days} days ago`;
        if (days < 14) return "1 week ago";
        return `${Math.floor(days / 7)} weeks ago`;
    }, [blog.date]);

    return (
        <div
            className={cn(
                "px-4 py-3 border-b cursor-pointer transition-all hover:bg-gray-50",
                isSelected && "bg-indigo-50 border-l-4 border-l-indigo-600"
            )}
            onClick={handleClick}
        >
            {/* Category & Time */}
            <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1">
                    <ArrowUpRight className="h-3 w-3 text-indigo-600" />
                    <span className="text-[11px] font-semibold text-indigo-600 uppercase tracking-wide">
                        {blog.category[0]}
                    </span>
                </div>
                <span className="text-[11px] text-gray-400">{daysAgo}</span>
            </div>

            {/* Title */}
            <h3 className="font-semibold text-sm text-gray-900 mb-1 leading-snug">{blog.title}</h3>

            {/* Description */}
            <p className="text-xs text-gray-500 line-clamp-2 mb-2 leading-relaxed">{blog.description}</p>

            {/* Tag Badge */}
            {tag && (
                <Badge variant={tag.variant} className="text-[10px] px-2 py-0.5">
                    {tag.label}
                </Badge>
            )}
        </div>
    );
});

BlogCard.displayName = "BlogCard";
export default BlogCard;

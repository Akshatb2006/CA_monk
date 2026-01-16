import { memo, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { closeCreateModal } from "../store/uiSlice";
import { useCreateBlog } from "../hooks/useBlogs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";

const CreateBlogForm = memo(() => {
    const dispatch = useDispatch();
    const isOpen = useSelector((state: RootState) => state.ui.isCreateModalOpen);
    const { mutate: createBlog, isPending } = useCreateBlog();

    const [form, setForm] = useState({
        title: "",
        category: "",
        description: "",
        coverImage: "",
        content: "",
    });

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }, []);

    const handleClose = useCallback(() => dispatch(closeCreateModal()), [dispatch]);

    const handleSubmit = useCallback(
        (e: React.FormEvent) => {
            e.preventDefault();
            createBlog(
                {
                    title: form.title,
                    category: form.category.split(",").map((c) => c.trim().toUpperCase()),
                    description: form.description,
                    coverImage: form.coverImage || "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
                    content: form.content,
                },
                {
                    onSuccess: () => {
                        handleClose();
                        setForm({ title: "", category: "", description: "", coverImage: "", content: "" });
                    },
                }
            );
        },
        [createBlog, form, handleClose]
    );

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
            <DialogContent className="max-h-[90vh] overflow-y-auto bg-white">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold text-gray-900">Create New Blog</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="title" className="text-gray-700">Title</Label>
                        <Input
                            id="title"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            required
                            placeholder="Blog title"
                            className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="category" className="text-gray-700">Categories (comma-separated)</Label>
                        <Input
                            id="category"
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            required
                            placeholder="e.g. FINANCE, TECH"
                            className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="description" className="text-gray-700">Description</Label>
                        <Textarea
                            id="description"
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            required
                            placeholder="Brief summary"
                            rows={2}
                            className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="coverImage" className="text-gray-700">Cover Image URL (optional)</Label>
                        <Input
                            id="coverImage"
                            name="coverImage"
                            value={form.coverImage}
                            onChange={handleChange}
                            placeholder="https://..."
                            className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="content" className="text-gray-700">Content</Label>
                        <Textarea
                            id="content"
                            name="content"
                            value={form.content}
                            onChange={handleChange}
                            required
                            placeholder="Full blog content..."
                            rows={6}
                            className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                        />
                    </div>
                    <div className="flex justify-end gap-3 pt-4">
                        <Button type="button" variant="outline" onClick={handleClose}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isPending}>
                            {isPending ? "Creating..." : "Create Blog"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
});

CreateBlogForm.displayName = "CreateBlogForm";
export default CreateBlogForm;

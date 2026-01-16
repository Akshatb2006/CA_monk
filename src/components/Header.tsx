import { memo, useCallback } from "react";
import { useDispatch } from "react-redux";
import { Plus } from "lucide-react";
import { Button } from "./ui/button";
import { openCreateModal } from "../store/uiSlice";

const Header = memo(() => {
    const dispatch = useDispatch();
    const handleOpenModal = useCallback(() => dispatch(openCreateModal()), [dispatch]);

    return (
        <header className="border-b bg-white">
            {/* Top Navigation */}
            <div className="flex items-center justify-between px-6 py-2 border-b">
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">CA</span>
                        </div>
                        <span className="font-semibold text-gray-700">CA MONK</span>
                    </div>
                    <nav className="hidden md:flex items-center gap-6 ml-8 text-sm">
                        <a href="#" className="text-gray-500 hover:text-indigo-600">Tools</a>
                        <a href="#" className="text-gray-500 hover:text-indigo-600">Practice</a>
                        <a href="#" className="text-gray-500 hover:text-indigo-600">Events</a>
                        <a href="#" className="text-gray-500 hover:text-indigo-600">Job Board</a>
                        <a href="#" className="text-gray-500 hover:text-indigo-600">Posts</a>
                    </nav>
                </div>
                <Button onClick={handleOpenModal} className="bg-indigo-600 hover:bg-indigo-700 text-white">
                    <Plus className="h-4 w-4" />
                    Create Blog
                </Button>
            </div>

            {/* Hero Section */}
            <div className="text-center py-6 bg-gradient-to-b from-indigo-50 to-white">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">CA Monk Blog</h1>
                <p className="text-gray-500 text-sm max-w-md mx-auto">
                    Stay updated with the latest trends in finance, accounting, and career growth.
                </p>
            </div>
        </header>
    );
});

Header.displayName = "Header";
export default Header;

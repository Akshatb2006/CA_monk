import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "./store";
import { setSelectedBlog } from "./store/uiSlice";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BlogList from "./components/BlogList";
import BlogDetail from "./components/BlogDetail";
import CreateBlogForm from "./components/CreateBlogForm";
import { ArrowLeft } from "lucide-react";
import { useCallback } from "react";

function App() {
  const dispatch = useDispatch();
  const selectedBlogId = useSelector((state: RootState) => state.ui.selectedBlogId);

  const handleBack = useCallback(() => {
    dispatch(setSelectedBlog(null));
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="flex max-w-6xl mx-auto bg-white shadow-sm border rounded-lg overflow-hidden">
        {/* Left Panel - Blog List (hidden on mobile when blog is selected) */}
        <aside className={`w-full md:w-[320px] border-r bg-white ${selectedBlogId ? 'hidden md:block' : 'block'}`}>
          <BlogList />
        </aside>
        {/* Right Panel - Blog Detail (shown on mobile only when blog is selected) */}
        <section className={`w-full md:flex-1 bg-white ${selectedBlogId ? 'block' : 'hidden md:block'}`}>
          {/* Mobile Back Button */}
          {selectedBlogId && (
            <button
              onClick={handleBack}
              className="md:hidden flex items-center gap-2 px-4 py-3 text-violet-600 font-medium border-b w-full hover:bg-violet-50 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Articles
            </button>
          )}
          <BlogDetail />
        </section>
      </main>
      <CreateBlogForm />
      <Footer />
    </div>
  );
}

export default App;

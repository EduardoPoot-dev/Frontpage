import PostsFilters from "./PostsFilters";
import BlogsCategoryList from "./CategoryBlogsList";

export default function HomeAside() {

    return (
        <aside className='hidden md:block w-70 p-4 bg-gray-100 h-screen border-r border-gray-300'>
            <PostsFilters />

            <div className='p-2'>
                <h2 className='uppercase text-sm font-semibold text-gray-500'>Categories</h2>

                <BlogsCategoryList />
            </div>
        </aside>
    )
}

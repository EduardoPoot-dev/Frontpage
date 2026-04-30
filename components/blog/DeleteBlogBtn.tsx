'use client'

import { deleteBlog } from "@/actions/delete-blog.action"
import { toast } from "sonner"

export default function DeleteBlogBtn({ blogId }: { blogId: string }) {

    const confirmDeleteBlog = () => confirm('Confirm delete blog')

    const handleDeleteBlog = async () => {
        if(confirmDeleteBlog()) {
            const result = await deleteBlog(blogId)
            toast.success(result.success)
        }
    }
    return (
        <button
            onClick={handleDeleteBlog}
            className='w-fit px-4 py-2 block mt-6 bg-red-700 text-white rounded text-sm'
        >Delete</button>
    )
}

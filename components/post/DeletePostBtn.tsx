'use client'

import { deletePost } from "@/actions/delete-post.action"
import {  TrashIcon } from "@heroicons/react/24/outline"
import { toast } from "sonner"


export default function DeletePost({postId, blogId}: {postId: string, blogId: string}) {
    const confirmDeleteBlog = () => confirm(`Confirm delete post ID: ${postId} `)

    const handleDeletePost = async () => {
        if(confirmDeleteBlog()) {
            const result = await deletePost({postId, blogId})
            toast.success(result.success)
        }
    }

    return (
        <button 
            onClick={handleDeletePost}
            className="flex gap-2 w-fit rounded px-4 py-1 bg-black text-white text-sm"
        >
            <TrashIcon width={15} />
            Eliminar
        </button>
    )
}

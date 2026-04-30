'use client'

import { updatePost } from "@/actions/update-post.action"
import { useActionState, useEffect } from "react"
import { toast } from "sonner"

interface Props {
    postId: string
    children: React.ReactNode
}

export default function UpdatePostForm({children, postId} : Props) {

    const updatePostByPostId = updatePost.bind(null, postId)

    const [ state, dispatch ] = useActionState(updatePostByPostId, {
        errors: [],
        success: ''
    })

    useEffect(() => {
        if(state.errors) {
            state.errors.forEach(error => {
                toast.error(error)
            })
        }
        if(state.success) {
            toast.success(state.success)
        }
    }, [state])
    
    return (
        <form className='' action={dispatch}>
            {children}

            <button className="px-4 py-2 mt-5 rounded bg-blue-800 text-white hover:bg-blue-900 w-fit" id="whoobe-ibemp">
                Save changes
            </button>
        </form>
    )
}

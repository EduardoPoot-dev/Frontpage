'use client'

import { savePost } from "@/actions/save-post.action"
import { useActionState, useEffect } from "react"
import { toast } from "sonner"

interface Props {
    postId: string
}

export default function DeleteSavedPostBtn({ postId }: Props) {
    // const savePostById = savePost.bind(null, postId)

    // const [ state, dispatch ] = useActionState(savePostById, {
    //     success: '',
    //     errors: []
    // })

    // useEffect(() => {
    //     if(state.success) {
    //         toast.success(state.success)
    //     }
    // }, [state])

    return (
        <form action={() => {}}>
            <button 
                type="submit"
                className="w-fit px-4 py-2 bg-blue-900 text-white rounded text-sm"
            >
                Delete from saved post
            </button>
        </form>
    )
}

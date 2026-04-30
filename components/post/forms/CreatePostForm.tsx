'use client'

import { createPost } from "@/actions/create-post.action";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";

export default function CreatePostForm({ children }: { children: React.ReactNode }) {
  const [ state, dispatch ] = useActionState(createPost, {
    errors: [],
    success: ''
  })

  useEffect(() => {
    if(state.errors) {
      state.errors.map(error => {
        toast.error(error)
      })
    }
    if(state.success) {
      toast.success(state.success)
    }
  }, [state])

  return (
    <form action={dispatch}>
      {children}

      <button className="px-4 py-2 mt-5 rounded bg-blue-800 text-white hover:bg-blue-900 w-fit" id="whoobe-ibemp">
        Create post
      </button>
    </form>
  )
}

//<PostForm />

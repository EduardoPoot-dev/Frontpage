'use client';

import { useActionState, useEffect } from 'react'
import BlogForm from './BlogForm'
import { createBlog } from '@/actions/create-blog.acton';
import { toast } from 'sonner';

export default function CreateBlogForm() {
  const [state, dispatch] = useActionState(createBlog, {
    errors: [], 
    success: ''
  })

  useEffect(() => {
    if(state.errors) {
      state.errors.map(message => {
        toast.success(message)
      })
    }
    if(state.success) {
      toast.success(state.success)
    }
  }, [state])

  return (
    <form className='' action={dispatch}>
      <BlogForm />

      <button 
        type='submit'
        className="px-4 py-2 rounded bg-blue-800 text-white hover:bg-blue-900 w-fit" id="whoobe-ibemp"
      >Create blog</button>
    </form>
  )
}

'use client'

import { useActionState, useEffect } from 'react'
import BlogForm from './BlogForm'
import { updateBlog } from '@/actions/update-blog.action'
import { toast } from 'sonner'
 
interface Props {
    id: string
    name: string
    categoryId: number
    color: string
}

export default function EditBlogForm({id, name, categoryId, color} : Props) {
    const updateBlogById = updateBlog.bind(null, id)

    const [ state, dispatch ] = useActionState(updateBlogById, {
        success: '',
        errors: []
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
        <BlogForm name={name} categoryId={categoryId} color={color} />

        <button  className="px-4 py-2 rounded bg-blue-800 text-white hover:bg-blue-900 w-fit" id="whoobe-ibemp">
            Save changes
        </button>

      </form>
  )
}

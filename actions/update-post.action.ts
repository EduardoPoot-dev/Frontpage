'use server'

import { prisma } from "@/lib/prisma"
import { validateUser } from "./auth.action"
import { postFormSchema } from "@/src/schemas"

export const updatePost = async (
    postId: string, prevState: unknown, formData: FormData, 
) => {
    const post = await prisma.post.findUnique({
        where: {id: postId},
        include: {blog: true}
    })
    const user = await validateUser()
    if(user?.id !== post?.blog.userId ) {
        return {
            errors: ['Unauthorized'],
            success: ''
        }
    }
    if(!post) {
         return {
            errors: ['Post not found'],
            success: ''
        }
    }

    const data = {
        name: formData.get('name'),
        blogId: formData.get('blogId'),
        content: formData.get('content'),
    }

    const result = postFormSchema.safeParse(data)

    if(!result.data) {
        return {
            errors: result.error.issues.map(err => err.message),
            success: ''
        }
    }
    
    await prisma.post.update({
        where: { id: postId},
        data: result.data
    })
    

    return {
        errors: [],
        success: 'Post updated correctly'
    }
}